import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  isAllowedProductImageUrl,
  sanitizeDownloadFilename,
} from '../server/imageDownload.ts';
import { extractAllProductImageUrls } from '../server/kalodata.ts';
import { TRANSLATIONS } from '../src/i18n.ts';
import {
  buildProductGalleryImages,
  ProductImageGallery,
} from '../src/components/ProductImageGallery.tsx';
import { VideoStudioView } from '../src/components/VideoStudioView.tsx';
import type { ProductItem } from '../src/types.ts';

function makeGalleryProduct(overrides?: Partial<ProductItem>): ProductItem {
  return {
    id: '1729485736201928374',
    thaiTitle: 'เซรั่มวิตามินซี หน้าใส ลดจุดด่างดำ 30ml',
    clearTitle: { my: 'Vitamin C Serum 30ml', en: 'Vitamin C Serum 30ml' },
    whatItIs: { my: 'ဗီတာမင်စီ ဆီရမ်', en: 'Brightening Vitamin C serum' },
    whySilentWorks: { my: 'အသားအရေပြောင်းလဲမှု မြင်သာ', en: 'Clear texture demo' },
    category: 'beauty',
    categoryLabel: { my: 'အလှကုန်', en: 'Beauty' },
    shopName: 'GlowLab Thailand',
    priceThb: 299,
    commissionRate: 15,
    commissionThb: 45,
    imageUrl: 'https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/cover-1.jpg',
    imageUrls: [
      'https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/cover-1.jpg',
      'https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/gallery-2.jpg',
      'https://p19-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/gallery-3.webp',
    ],
    visualTags: ['Texture'],
    ...overrides,
  };
}

test('extractAllProductImageUrls collects primary, gallery arrays, SKU url_list, and description <img> URLs while deduplicating and rejecting unsafe schemes', () => {
  const urls = extractAllProductImageUrls(
    {
      master_image_url: 'https://p16-oec-va.ibyteimg.com/tos-maliva/primary.jpg',
      images: [
        'https://p16-oec-va.ibyteimg.com/tos-maliva/primary.jpg', // duplicate
        'https://p16-oec-va.ibyteimg.com/tos-maliva/angle-2.jpg',
        { url_list: ['https://p19-oec-sg.ibyteimg.com/tos-alisg/angle-3.webp'] },
        'javascript:alert(1)',
        'data:image/png;base64,AAAA',
      ],
      skus: [
        { sku_id: 's1', image: { url_list: ['https://p16-oec-va.ibyteimg.com/tos-maliva/sku-red.jpg'] } },
      ],
      product_description:
        '<p>High quality</p><img src="https://p16-oec-va.ibyteimg.com/tos-maliva/desc-detail.png" /><img src="javascript:alert(2)" />',
    },
    'https://p16-oec-va.ibyteimg.com/tos-maliva/primary.jpg'
  );

  assert.deepEqual(urls, [
    'https://p16-oec-va.ibyteimg.com/tos-maliva/primary.jpg',
    'https://p16-oec-va.ibyteimg.com/tos-maliva/angle-2.jpg',
    'https://p19-oec-sg.ibyteimg.com/tos-alisg/angle-3.webp',
    'https://p16-oec-va.ibyteimg.com/tos-maliva/sku-red.jpg',
    'https://p16-oec-va.ibyteimg.com/tos-maliva/desc-detail.png',
  ]);
});

test('isAllowedProductImageUrl enforces strict HTTPS + allowlisted TikTok/Kalodata CDN domains and blocks local/IP/arbitrary URLs', () => {
  // Allowed CDN hosts
  assert.equal(
    isAllowedProductImageUrl('https://p16-oec-va.ibyteimg.com/tos-maliva/img.jpg'),
    true
  );
  assert.equal(
    isAllowedProductImageUrl('https://cdn.kalodata.com/product/12345.webp'),
    true
  );
  assert.equal(
    isAllowedProductImageUrl('https://p16-sign-sg.tiktokcdn.com/obj/img.png'),
    true
  );

  // Blocked protocols, local/private targets, credentials, non-standard ports, and untrusted hosts
  assert.equal(
    isAllowedProductImageUrl('http://p16-oec-va.ibyteimg.com/tos-maliva/img.jpg'),
    false
  );
  assert.equal(isAllowedProductImageUrl('https://localhost/img.jpg'), false);
  assert.equal(isAllowedProductImageUrl('https://127.0.0.1/img.jpg'), false);
  assert.equal(isAllowedProductImageUrl('https://169.254.169.254/latest/meta-data/'), false);
  assert.equal(isAllowedProductImageUrl('https://[::1]/img.jpg'), false);
  assert.equal(isAllowedProductImageUrl('https://evil.example.com/img.jpg'), false);
  assert.equal(
    isAllowedProductImageUrl('https://ibyteimg.com.evil.com/img.jpg'),
    false
  );
  assert.equal(
    isAllowedProductImageUrl('https://user:pass@p16-oec-va.ibyteimg.com/img.jpg'),
    false
  );
  assert.equal(
    isAllowedProductImageUrl('https://p16-oec-va.ibyteimg.com:8443/img.jpg'),
    false
  );
  assert.equal(isAllowedProductImageUrl('javascript:alert(1)'), false);
});

test('sanitizeDownloadFilename strips header injection / traversal characters and assigns safe image extensions', () => {
  assert.equal(
    sanitizeDownloadFilename('../../evil"\r\nX-Injected: 1', 'image/webp'),
    'evil-X-Injected-1.webp'
  );
  assert.equal(
    sanitizeDownloadFilename('siamvisual-12345-1', 'image/png; charset=utf-8'),
    'siamvisual-12345-1.png'
  );
  assert.equal(sanitizeDownloadFilename('', 'image/jpeg'), 'product-image.jpg');
});

test('ProductImageGallery and VideoStudioView render full-bleed top gallery with all thumbnails, Fullscreen, Save Image, and Save All in Burmese & English', () => {
  const product = makeGalleryProduct();
  const gallery = buildProductGalleryImages(product);
  assert.equal(gallery.urls.length, 3);
  assert.equal(gallery.isFallbackOnly, false);

  const myHtml = renderToStaticMarkup(
    React.createElement(ProductImageGallery, {
      product,
      isSaved: false,
      backLabel: TRANSLATIONS.my.studio.backToResults,
      hasFetchedDetails: false,
      t: TRANSLATIONS.my,
      onBack: () => {},
      onToggleSave: () => {},
    })
  );

  assert.ok(myHtml.includes('1 / 3'));
  assert.ok(myHtml.includes(TRANSLATIONS.my.studio.gallery.fullscreenBtn));
  assert.ok(myHtml.includes('cover-1.jpg'));
  assert.ok(myHtml.includes(TRANSLATIONS.my.studio.backToResults));

  // English mode renders full-bleed studio with zero Burmese script leakage
  const enStudioHtml = renderToStaticMarkup(
    React.createElement(VideoStudioView, {
      product,
      isSaved: true,
      ideaPlans: {},
      generatingIdeaIndex: null,
      planErrorByIdea: {},
      isEnrichingProduct: false,
      isAnalyzingProduct: false,
      enrichError: null,
      analysisError: null,
      cameFromHistory: false,
      language: 'en',
      kalodataStatus: { connected: false, keySource: 'none', maskedKey: null, balance: null },
      kalodataLimits: { maxSpendCredits: null, minBalanceReserve: null, trackedSpentCredits: 0 },
      t: TRANSLATIONS.en,
      onBack: () => {},
      onToggleSave: () => {},
      onGenerateIdeaPlan: () => {},
      onFetchDeepInsights: async () => {},
      onAnalyzeProduct: async () => {},
      onOpenScoreDetails: () => {},
    })
  );

  assert.ok(enStudioHtml.includes('1 / 3'));
  assert.ok(enStudioHtml.includes(TRANSLATIONS.en.studio.gallery.fullscreenBtn));
  assert.ok(enStudioHtml.includes(TRANSLATIONS.en.studio.backToResults));
  assert.ok(!/[\u1000-\u109F]/.test(enStudioHtml), 'English Studio render must not leak Burmese text');
});
