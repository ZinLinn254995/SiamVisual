import assert from 'node:assert/strict';
import test from 'node:test';
import { inspectQueryLink } from '../src/lib/productLinkInspector.ts';
import { parseProductLinkInput } from '../server/kalodata.ts';
import {
  clearShortLinkResolverCacheForTests,
  extractProductIdFromHtml,
  extractProductIdFromTikTokUrl,
  isAllowedTikTokHostname,
  resolveTikTokShortLinkProductId,
  validateTikTokFetchUrl,
} from '../server/tiktokLinkResolver.ts';

test('TikTok short link inspection handles vt/vm/t links, share text, and rejects video IDs', () => {
  const cases = [
    'https://vt.tiktok.com/ZS9Pbdv6TfLcg-TvJcg/',
    'https://vm.tiktok.com/ZM9AbCdEf/',
    'https://www.tiktok.com/t/ZT8AbCdEf/',
    'กระเป๋าสะพายทรงสี่เหลี่ยมสไตล์เกาหลี https://vt.tiktok.com/ZS9Pbdv6TfLcg-TvJcg/',
    'vt.tiktok.com/ZS9Pbdv6TfLcg-TvJcg/',
  ];

  for (const input of cases) {
    assert.deepEqual(inspectQueryLink(input), {
      isLinkOrId: true,
      productId: null,
      isShortLink: true,
    });
    assert.deepEqual(parseProductLinkInput(input), {
      isLinkOrId: true,
      productId: null,
      isShortLink: true,
    });
  }

  // Full product link embedded in share text extracts exact product ID (not user_id)
  const shareTextWithFullUrl =
    'กระเป๋าสะพายทรงสี่เหลี่ยม https://www.tiktok.com/view/product/1732824442872301494?user_id=7641829209836618753&share_iid=7709425135912290049';
  assert.deepEqual(inspectQueryLink(shareTextWithFullUrl), {
    isLinkOrId: true,
    productId: '1732824442872301494',
    isShortLink: false,
  });
  assert.deepEqual(parseProductLinkInput(shareTextWithFullUrl), {
    isLinkOrId: true,
    productId: '1732824442872301494',
    isShortLink: false,
  });

  // Regular TikTok video URL must NOT be mistaken for a product ID
  const videoUrl = 'https://www.tiktok.com/@creator/video/7412345678901234567?user_id=7641829209836618753';
  assert.deepEqual(inspectQueryLink(videoUrl), {
    isLinkOrId: true,
    productId: null,
    isShortLink: false,
  });
  assert.deepEqual(parseProductLinkInput(videoUrl), {
    isLinkOrId: true,
    productId: null,
    isShortLink: false,
  });
});

test('SSRF defenses allow only official TikTok domains and block local/private/third-party targets', () => {
  assert.equal(isAllowedTikTokHostname('vt.tiktok.com'), true);
  assert.equal(isAllowedTikTokHostname('vm.tiktok.com'), true);
  assert.equal(isAllowedTikTokHostname('www.tiktok.com'), true);
  assert.equal(isAllowedTikTokHostname('shop.tiktok.com'), true);
  assert.equal(isAllowedTikTokHostname('oec-api.tiktokv.com'), true);

  // Blocked hostnames
  assert.equal(isAllowedTikTokHostname('localhost'), false);
  assert.equal(isAllowedTikTokHostname('127.0.0.1'), false);
  assert.equal(isAllowedTikTokHostname('169.254.169.254'), false);
  assert.equal(isAllowedTikTokHostname('[::1]'), false);
  assert.equal(isAllowedTikTokHostname('vt.tiktok.com.evil.com'), false);
  assert.equal(isAllowedTikTokHostname('faketiktok.com'), false);
  assert.equal(isAllowedTikTokHostname('evil.example'), false);

  // Blocked URLs (schemes, credentials, non-standard ports, private IPs)
  assert.equal(validateTikTokFetchUrl('http://127.0.0.1:3000/api/health'), null);
  assert.equal(validateTikTokFetchUrl('http://169.254.169.254/latest/meta-data/'), null);
  assert.equal(validateTikTokFetchUrl('file:///etc/passwd'), null);
  assert.equal(validateTikTokFetchUrl('https://user:pass@vt.tiktok.com/abc'), null);
  assert.equal(validateTikTokFetchUrl('https://vt.tiktok.com:8443/abc'), null);
  assert.equal(validateTikTokFetchUrl('https://vt.tiktok.com.attacker.com/abc'), null);

  // Valid TikTok URL upgrades http -> https
  const upgraded = validateTikTokFetchUrl('http://vt.tiktok.com/ZS9Pbdv6TfLcg-TvJcg/');
  assert.equal(upgraded?.toString(), 'https://vt.tiktok.com/ZS9Pbdv6TfLcg-TvJcg/');
});

test('extractProductIdFromTikTokUrl extracts product IDs accurately and ignores user/video IDs', () => {
  assert.equal(
    extractProductIdFromTikTokUrl(
      'https://www.tiktok.com/view/product/1732824442872301494?user_id=7641829209836618753'
    ),
    '1732824442872301494'
  );
  assert.equal(
    extractProductIdFromTikTokUrl(
      'https://shop.tiktok.com/shop/th/pdp/korean-bag/1732824442872301494'
    ),
    '1732824442872301494'
  );
  assert.equal(
    extractProductIdFromTikTokUrl(
      'https://oec-api.tiktokv.com/share?ec_search_share_params=%7B%22product_id%22%3A%221732824442872301494%22%7D'
    ),
    '1732824442872301494'
  );
  assert.equal(
    extractProductIdFromTikTokUrl(
      'https://www.tiktok.com/@creator/video/7412345678901234567?user_id=7641829209836618753'
    ),
    null
  );
});

test('extractProductIdFromHtml extracts canonical and embedded JSON product IDs', () => {
  assert.equal(
    extractProductIdFromHtml(
      '<html><head><link rel="canonical" href="https://shop.tiktok.com/view/product/1732824442872301494?region=TH"></head></html>'
    ),
    '1732824442872301494'
  );
  assert.equal(
    extractProductIdFromHtml('<script>window.__DATA__={"product_id":"1732824442872301494"};</script>'),
    '1732824442872301494'
  );
  assert.equal(extractProductIdFromHtml('<html><body>No product here</body></html>'), null);
});

test('resolveTikTokShortLinkProductId resolves single-hop 301 redirect and caches result', async () => {
  clearShortLinkResolverCacheForTests();
  let fetchCalls = 0;

  const mockFetch: typeof fetch = async (input) => {
    fetchCalls += 1;
    assert.equal(String(input), 'https://vt.tiktok.com/ZS9Pbdv6TfLcg-TvJcg/');
    return new Response(null, {
      status: 301,
      headers: {
        location:
          'https://www.tiktok.com/view/product/1732824442872301494?user_id=7641829209836618753&share_region=TH',
      },
    });
  };

  const first = await resolveTikTokShortLinkProductId(
    'กระเป๋าสะพายทรงสี่เหลี่ยม https://vt.tiktok.com/ZS9Pbdv6TfLcg-TvJcg/',
    { fetchImpl: mockFetch }
  );
  assert.equal(first.reason, 'resolved');
  assert.equal(first.productId, '1732824442872301494');
  assert.equal(fetchCalls, 1);

  // Second call should hit cache without calling fetch again
  const second = await resolveTikTokShortLinkProductId(
    'https://vt.tiktok.com/ZS9Pbdv6TfLcg-TvJcg/',
    { fetchImpl: mockFetch }
  );
  assert.equal(second.reason, 'resolved');
  assert.equal(second.productId, '1732824442872301494');
  assert.equal(fetchCalls, 1);
});

test('resolveTikTokShortLinkProductId follows multi-hop TikTok redirects and supports HTML canonical fallback', async () => {
  clearShortLinkResolverCacheForTests();
  let hop = 0;

  const mockFetch: typeof fetch = async () => {
    hop += 1;
    if (hop === 1) {
      return new Response(null, {
        status: 302,
        headers: { location: 'https://m.tiktok.com/share/landing?code=abc' },
      });
    }
    return new Response(
      '<html><head><meta property="og:url" content="https://shop.tiktok.com/view/product/1731299385569545105?region=TH"></head></html>',
      {
        status: 200,
        headers: { 'content-type': 'text/html; charset=utf-8' },
      }
    );
  };

  const result = await resolveTikTokShortLinkProductId('https://vm.tiktok.com/ZM9TestHtml/', {
    fetchImpl: mockFetch,
  });
  assert.equal(result.reason, 'resolved');
  assert.equal(result.productId, '1731299385569545105');
  assert.equal(hop, 2);
});

test('resolveTikTokShortLinkProductId rejects non-product TikTok videos and SSRF redirect hops', async () => {
  clearShortLinkResolverCacheForTests();

  // Video short link must return not_a_product_link
  const videoFetch: typeof fetch = async () =>
    new Response(null, {
      status: 301,
      headers: {
        location: 'https://www.tiktok.com/@creator/video/7412345678901234567?user_id=7641829209836618753',
      },
    });

  const videoRes = await resolveTikTokShortLinkProductId('https://vt.tiktok.com/ZSVideoOnly/', {
    fetchImpl: async (input) => {
      if (String(input).includes('ZSVideoOnly')) {
        return videoFetch(input);
      }
      return new Response('<html><body>Video page</body></html>', {
        status: 200,
        headers: { 'content-type': 'text/html' },
      });
    },
  });
  assert.equal(videoRes.productId, null);
  assert.equal(videoRes.reason, 'not_a_product_link');

  // SSRF redirect to metadata IP must be blocked immediately before fetching the target
  let fetchedUrls: string[] = [];
  const ssrfRedirectRes = await resolveTikTokShortLinkProductId('https://vt.tiktok.com/ZSSsrfHop/', {
    fetchImpl: async (input) => {
      fetchedUrls.push(String(input));
      return new Response(null, {
        status: 302,
        headers: { location: 'http://169.254.169.254/latest/meta-data/' },
      });
    },
  });
  assert.equal(ssrfRedirectRes.productId, null);
  assert.equal(ssrfRedirectRes.reason, 'blocked_host');
  assert.deepEqual(fetchedUrls, ['https://vt.tiktok.com/ZSSsrfHop/']);

  // Direct non-TikTok host must be blocked with 0 fetch calls
  let directCalls = 0;
  const blockedDirect = await resolveTikTokShortLinkProductId('http://127.0.0.1:3000/api/health', {
    fetchImpl: async () => {
      directCalls += 1;
      return new Response('nope');
    },
  });
  assert.equal(blockedDirect.productId, null);
  assert.equal(blockedDirect.reason, 'blocked_host');
  assert.equal(directCalls, 0);
});

test('ignores TikTok video item_id, store IDs, Kalodata shop/video IDs, and extracts exact product ID from nested/hyphenated URLs', () => {
  // Video item_id present alongside real /view/product/ ID must NOT hijack the product ID
  const urlWithVideoItemId =
    'https://www.tiktok.com/view/product/1732824442872301494?item_id=7412345678901234567&user_id=7641829209836618753';
  assert.equal(extractProductIdFromTikTokUrl(urlWithVideoItemId), '1732824442872301494');
  assert.deepEqual(inspectQueryLink(urlWithVideoItemId), {
    isLinkOrId: true,
    productId: '1732824442872301494',
    isShortLink: false,
  });
  assert.deepEqual(parseProductLinkInput(urlWithVideoItemId), {
    isLinkOrId: true,
    productId: '1732824442872301494',
    isShortLink: false,
  });

  // Short link carrying ?item_id=videoId must still resolve as a short link (never treat video item_id as productId)
  const shortLinkWithItemId =
    'https://vt.tiktok.com/ZS9Pbdv6TfLcg-TvJcg/?item_id=7412345678901234567&share_iid=7709425135912290049';
  assert.deepEqual(inspectQueryLink(shortLinkWithItemId), {
    isLinkOrId: true,
    productId: null,
    isShortLink: true,
  });

  // Hyphenated regional PDP slug and regional shop-th subdomain
  const hyphenatedPdp =
    'https://shop-th.tiktok.com/shop/th/pdp/korean-crossbody-bag-1732824442872301494?item_id=7412345678901234567';
  assert.equal(extractProductIdFromTikTokUrl(hyphenatedPdp), '1732824442872301494');
  assert.equal(inspectQueryLink(hyphenatedPdp).productId, '1732824442872301494');

  // Nested URL-encoded redirect_url & og_info og_url
  const nestedRedirectUrl =
    'https://www.tiktok.com/link/v2?redirect_url=https%3A%2F%2Fwww.tiktok.com%2Fview%2Fproduct%2F1732824442872301494%3Fregion%3DTH';
  assert.equal(extractProductIdFromTikTokUrl(nestedRedirectUrl), '1732824442872301494');
  assert.equal(inspectQueryLink(nestedRedirectUrl).productId, '1732824442872301494');

  const ogInfoUrl =
    'https://oec-api.tiktokv.com/share?og_info=%7B%22og_url%22%3A%22https%3A%2F%2Fshop.tiktok.com%2Fview%2Fproduct%2F1732824442872301494%22%7D';
  assert.equal(extractProductIdFromTikTokUrl(ogInfoUrl), '1732824442872301494');

  // Non-product links with 19-digit IDs (TikTok store, Kalodata shop/video) must NEVER be mistaken for a Product ID
  const nonProductLinks = [
    'https://www.tiktok.com/shop/store/7495123456789012345?user_id=7641829209836618753',
    'https://www.kalodata.com/shop/detail?id=7495123456789012345',
    'https://www.kalodata.com/video/detail?id=7412345678901234567',
    'https://www.kalodata.com/creator/detail?id=7641829209836618753',
  ];
  for (const link of nonProductLinks) {
    assert.equal(inspectQueryLink(link).productId, null, `Must not extract productId from ${link}`);
    assert.equal(parseProductLinkInput(link).productId, null, `Server must not extract productId from ${link}`);
  }

  // Kalodata product detail URL MUST still extract exact product ID
  assert.equal(
    inspectQueryLink('https://www.kalodata.com/product/detail?id=1732824442872301494').productId,
    '1732824442872301494'
  );
});

test('extractProductIdFromHtml ignores recommended/related products and non-product canonical pages', () => {
  // Recommended products appear BEFORE main product_base in hydration JSON
  const htmlWithRecommendationsFirst = `
    <html><body><script>
      window.__DATA__ = {
        "recommend_list": [{"product_id": "9999999999999999991"}, {"product_id": "9999999999999999992"}],
        "product_base": {"product_id": "1732824442872301494", "title": "Real Product"}
      };
    </script></body></html>
  `;
  assert.equal(extractProductIdFromHtml(htmlWithRecommendationsFirst), '1732824442872301494');

  // AppLink deep link meta tag overrides any recommended product IDs in body
  const htmlWithAppLink = `
    <html>
      <head>
        <meta name="al:android:url" content="snssdk1233://ec/pdp?product_id=1732824442872301494&amp;enter_from=share" />
      </head>
      <body><script>{"recommend_list":[{"product_id":"8888888888888888888"}]}</script></body>
    </html>
  `;
  assert.equal(extractProductIdFromHtml(htmlWithAppLink), '1732824442872301494');

  // Unicode-escaped regional PDP URL inside script
  const htmlWithEscapedRegionalPdp = `
    <html><body><script>
      {"canonicalUrl":"https:\\u002F\\u002Fshop-th.tiktok.com\\u002Fshop\\u002Fth\\u002Fpdp\\u002Fthai-item\\u002F1732824442872301494"}
    </script></body></html>
  `;
  assert.equal(extractProductIdFromHtml(htmlWithEscapedRegionalPdp), '1732824442872301494');

  // Generic TikTok homepage or video canonical page with trending/recommended product_ids must return null
  const genericHomepageHtml = `
    <html>
      <head><link rel="canonical" href="https://www.tiktok.com/" /></head>
      <body><script>{"product_id":"9999999999999999999"}</script></body>
    </html>
  `;
  assert.equal(extractProductIdFromHtml(genericHomepageHtml), null);

  const videoPageWithBasketHtml = `
    <html>
      <head><meta property="og:url" content="https://www.tiktok.com/@creator/video/7412345678901234567" /></head>
      <body><script>{"product_id":"9999999999999999999"}</script></body>
    </html>
  `;
  assert.equal(extractProductIdFromHtml(videoPageWithBasketHtml), null);
});

test('resolveTikTokShortLinkProductId follows HTML meta-refresh redirects safely within TikTok domains', async () => {
  clearShortLinkResolverCacheForTests();
  let calls = 0;

  const mockFetch: typeof fetch = async (input) => {
    calls += 1;
    if (String(input).includes('ZSMetaRefresh')) {
      return new Response(
        '<html><head><meta http-equiv="refresh" content="0;url=https://shop.tiktok.com/view/product/1732824442872301494?region=TH"></head></html>',
        { status: 200, headers: { 'content-type': 'text/html' } }
      );
    }
    return new Response('unexpected', { status: 404 });
  };

  const res = await resolveTikTokShortLinkProductId('https://vt.tiktok.com/ZSMetaRefresh/', {
    fetchImpl: mockFetch,
  });
  assert.equal(res.reason, 'resolved');
  assert.equal(res.productId, '1732824442872301494');
  assert.equal(calls, 1);
});

test('guards against mismatched productUrl and mismatched Kalodata detail product_id responses', async () => {
  const { getTikTokShopProductUrl } = await import('../src/lib/tiktokLink.ts');
  const {
    clearKalodataCachesForTests,
    clearSessionKalodataKey,
    fetchSingleKalodataProductById,
    parseRawProductRow,
    setSessionKalodataKey,
  } = await import('../server/kalodata.ts');

  // 1) getTikTokShopProductUrl replaces mismatched or generic TikTok productUrl with canonical PDP for product.id
  assert.equal(
    getTikTokShopProductUrl({
      id: '1732824442872301494',
      productUrl: 'https://www.tiktok.com/view/product/9999999999999999999?region=TH',
    }),
    'https://www.tiktok.com/view/product/1732824442872301494?region=TH&local=th'
  );
  assert.equal(
    getTikTokShopProductUrl({
      id: '1732824442872301494',
      productUrl: 'https://www.tiktok.com/@creator/video/7412345678901234567',
    }),
    'https://www.tiktok.com/view/product/1732824442872301494?region=TH&local=th'
  );
  assert.equal(
    getTikTokShopProductUrl({
      id: '1732824442872301494',
      productUrl: 'https://shop.tiktok.com/view/product/1732824442872301494?region=TH',
    }),
    'https://shop.tiktok.com/view/product/1732824442872301494?region=TH'
  );

  // 2) parseRawProductRow normalizes mismatched TikTok product_url to canonical PDP for the row's product_id
  const parsed = parseRawProductRow(
    {
      product_id: '1732824442872301494',
      product_name: 'Korean Bag TH',
      product_url: 'https://www.tiktok.com/view/product/8888888888888888888',
    },
    '1732824442872301494',
    'detail'
  );
  assert.equal(
    parsed?.productUrl,
    'https://www.tiktok.com/view/product/1732824442872301494?region=TH&local=th'
  );

  // 3) fetchSingleKalodataProductById rejects an upstream response whose product_id does not match requested ID
  const originalFetch = globalThis.fetch;
  const originalKey = process.env.KALODATA_API_KEY;
  try {
    delete process.env.KALODATA_API_KEY;
    clearKalodataCachesForTests();
    clearSessionKalodataKey();
    setSessionKalodataKey('test-only-dummy-key-1234567890');

    globalThis.fetch = (async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.endsWith('/credit/balance')) {
        return new Response(
          JSON.stringify({ success: true, data: { totalRemain: 10, mainRemain: 10 } }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
      if (url.endsWith('/tiktok/product/detail')) {
        return new Response(
          JSON.stringify({
            success: true,
            data: {
              product_id: '9999999999999999999',
              product_name: 'Unrelated Product Returned By Upstream',
              unit_price: 250,
            },
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
      throw new Error(`Unexpected fetch URL: ${url}`);
    }) as typeof fetch;

    const result = await fetchSingleKalodataProductById({
      productId: '1732824442872301494',
      forceRefresh: true,
    });
    assert.equal(result.products.length, 0);
  } finally {
    globalThis.fetch = originalFetch;
    clearSessionKalodataKey();
    clearKalodataCachesForTests();
    if (originalKey !== undefined) {
      process.env.KALODATA_API_KEY = originalKey;
    } else {
      delete process.env.KALODATA_API_KEY;
    }
  }
});
