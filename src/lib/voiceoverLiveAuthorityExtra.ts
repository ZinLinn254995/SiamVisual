import type { VoiceoverScriptStyle } from './voiceoverStyleLibrary';

export type LiveAuthorityExtraStyleId =
  | 'vo_la_live_pin_basket_callout'
  | 'vo_la_live_flash_countdown_host'
  | 'vo_la_everyone_asking_link_reply'
  | 'vo_la_dm_flooded_answer_script'
  | 'vo_la_trending_fyp_everyone_owns'
  | 'vo_la_sold_out_twice_comeback'
  | 'vo_la_real_buyer_photo_proof'
  | 'vo_la_cod_easy_checkout_guide'
  | 'vo_la_fast_shipping_parcel_joy'
  | 'vo_la_live_tryon_real_lighting'
  | 'vo_la_closeup_zoom_trust_check'
  | 'vo_la_live_host_warm_sister'
  | 'vo_la_live_host_fast_auction'
  | 'vo_la_live_qa_rapid_answers'
  | 'vo_la_shop_rating_trust_badge'
  | 'vo_la_packaging_care_unbox_proof'
  | 'vo_la_authentic_official_quality'
  | 'vo_la_group_buy_friend_split'
  | 'vo_la_top_pick_my_showcase'
  | 'vo_la_viewer_requested_test'
  | 'vo_la_back_by_popular_demand'
  | 'vo_la_dont_wait_size_gone'
  | 'vo_la_checkout_step_by_step'
  | 'vo_la_live_demo_sound_visual'
  | 'vo_la_comparison_chart_winner'
  | 'vo_la_repeat_customer_shoutout'
  | 'vo_la_viral_comment_myth_check'
  | 'vo_la_new_arrival_first_look'
  | 'vo_la_price_drop_alert_news'
  | 'vo_la_save_for_later_cart_nudge'
  | 'vo_la_creator_personal_favorite'
  | 'vo_la_zero_regret_buyer_club'
  | 'vo_la_live_studio_calm_authority'
  | 'vo_la_two_second_hook_basket_loop'
  | 'vo_la_social_proof_story_blend'
  | 'vo_la_honest_stock_update_note'
  | 'vo_la_gift_for_viewers_recap'
  | 'vo_la_authority_specialist_verdict'
  | 'vo_la_all_star_conversion_closer'
  | 'vo_la_grand_500_flagship_master';

export const LIVE_AUTHORITY_EXTRA_STYLES: VoiceoverScriptStyle[] = [
  // Category 10 Expansion: Live-Style & Social Proof (11 - 50 -> global #461 - #500)
  {
    id: 'vo_la_live_pin_basket_callout',
    number: 461,
    name: 'Live Room Basket Pin Callout',
    descMy: '"ဘယ်ဘက်အောက်က ခြင်းလေးထဲ Pin ထိုးပေးထားပြီနော်!" Live အခန်းလို တိုက်ရိုက်ညွှန်းဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['general_product', 'clothing_apparel', 'skincare_makeup', 'home_kitchen'],
    aiDirectionHint:
      'Sound just like an engaging TikTok Live host spotlighting the pinned item—greeting viewers warmly, calling out the #1 standout perk, and pointing clearly to the bottom-left yellow basket.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Fenrir',
      temperature: 1.1,
      paceMy: 'Live Host လို ဖော်ရွေသွက်လက်ပြီး ခြင်းတောင်းတိုက်ရိုက်ညွှန်းဟန်',
      styleInstructionSeed:
        'Speak in charismatic, welcoming TikTok-Live Myanmar with crisp cheerful momentum and warm direct eye-contact energy.',
    },
  },
  {
    id: 'vo_la_live_flash_countdown_host',
    number: 462,
    name: 'Live Flash Countdown Host',
    descMy: 'Live ထဲမှာ အမြန်လုဝယ်ကြတဲ့ Flash Vibe နဲ့ စွမ်းအင်အပြည့် တွန်းအားပေးဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['clothing_apparel', 'footwear_sneakers', 'tech_gadget', 'general_product'],
    aiDirectionHint:
      'Bring exciting live-commerce flash momentum—clear, thrilling pace urging viewers to check options in the yellow basket right away before popular picks run low.',
    ttsPreset: {
      voiceName: 'Fenrir',
      altVoiceName: 'Puck',
      temperature: 1.2,
      paceMy: 'Live Flash Sale လို အရှိန်မြင့်မြင့် သွက်လက်တက်ကြွ',
      styleInstructionSeed:
        'Speak in energetic, fast-paced live-seller Myanmar with sparkling urgency and upbeat friendly enthusiasm.',
    },
  },
  {
    id: 'vo_la_everyone_asking_link_reply',
    number: 463,
    name: '"Link Please!" Viral Reply',
    descMy: '"Link လေးပေးပါဦးလို့ မေးကြလွန်းလို့ ခြင်းချိတ်ပေးလိုက်ပြီနော်" Reply ဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['clothing_apparel', 'skincare_makeup', 'bags_accessories', 'home_kitchen'],
    aiDirectionHint:
      'Open naturally by saying so many viewers asked where this item came from in previous clips, so here is the exact yellow-basket link and why everyone loves it.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'Follower တွေမေးထားတာကို ပျော်ရွှင်ရင်းနှီးစွာ ပြန်ဖြေဟန်',
      styleInstructionSeed:
        'Speak in warm, spontaneous creator-reply Myanmar like happily dropping the link everyone kept asking for.',
    },
  },
  {
    id: 'vo_la_dm_flooded_answer_script',
    number: 464,
    name: 'Inbox Flooded Answer Script',
    descMy: 'CB/Comment ထဲ အမေးများဆုံးပစ္စည်းကို တစ်ခါတည်း ဗီဒီယိုနဲ့ရှင်းပြပေးဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['skincare_makeup', 'clothing_apparel', 'fragrance_jewelry', 'tech_gadget'],
    aiDirectionHint:
      'Frame as answering nonstop messages about this exact item—give the real practical details quickly and leave the basket cleanly linked below.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Achird',
      temperature: 1.0,
      paceMy: 'အမေးများတဲ့ပစ္စည်းကို စိတ်ရှည်ဖော်ရွေစွာ ရှင်းပြဟန်',
      styleInstructionSeed:
        'Speak in friendly, approachable conversational Myanmar with genuine warmth like updating curious followers.',
    },
  },
  {
    id: 'vo_la_trending_fyp_everyone_owns',
    number: 465,
    name: 'Everyone on FYP Has This Proof',
    descMy: 'FYP ဖွင့်လိုက်တိုင်း မြင်နေရတဲ့ ခေတ်အစားဆုံးပစ္စည်း ဘာကြောင့်လူကြိုက်များလဲ ပြောဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['general_product', 'skincare_makeup', 'home_kitchen', 'clothing_apparel'],
    aiDirectionHint:
      'Tap into organic TikTok social proof—explain clearly why this viral FYP item actually earns its popularity once you hold and use it yourself.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Puck',
      temperature: 1.1,
      paceMy: 'FYP Trend အကြောင်း သွက်လက်ခေတ်မီစွာ ပြောပြဟန်',
      styleInstructionSeed:
        'Speak in trendy, lively TikTok-native Myanmar validating why a viral product truly lives up to the buzz.',
    },
  },
  {
    id: 'vo_la_sold_out_twice_comeback',
    number: 466,
    name: 'Sold Out Twice Comeback Alert',
    descMy: 'ခဏခဏ Stock ပြတ်တတ်တဲ့ လူကြိုက်အများဆုံးပစ္စည်း ပြန်ရနေတုန်း သတိပေးဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['clothing_apparel', 'footwear_sneakers', 'skincare_makeup', 'bags_accessories'],
    aiDirectionHint:
      'Alert viewers calmly yet excitedly that this fast-moving favorite tends to sell out quickly whenever it restocks, so checking the yellow basket early is smart.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'Stock ပြန်ဝင်ကြောင်း အမြန်သတင်းပေးသလို တက်ကြွသွက်လက်',
      styleInstructionSeed:
        'Speak in bright, helpful urgent-friend Myanmar sharing a timely restock heads-up before colors disappear.',
    },
  },
  {
    id: 'vo_la_real_buyer_photo_proof',
    number: 467,
    name: 'Real Buyer Review Highlight',
    descMy: 'တကယ်ဝယ်သုံးပြီးသူတွေရဲ့ Review ကောင်းတွေကို ညွှန်းပြီး ယုံကြည်မှုတည်ဆောက်ဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['general_product', 'home_kitchen', 'clothing_apparel', 'skincare_makeup'],
    aiDirectionHint:
      'Encourage skeptical viewers to read real buyer reviews inside the yellow basket themselves—letting genuine community feedback build massive organic trust (no fake numbers).',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Gacrux',
      temperature: 0.9,
      paceMy: 'ဝယ်သူ Review တွေကို ကိုယ်တိုင်ဝင်ဖတ်ကြည့်ဖို့ ယုံကြည်မှုအပြည့် ပြောဟန်',
      styleInstructionSeed:
        'Speak in candid, transparent, trustworthy Myanmar inviting shoppers to verify real customer reviews in the basket.',
    },
  },
  {
    id: 'vo_la_cod_easy_checkout_guide',
    number: 468,
    name: 'Easy Basket & COD Reassurance',
    descMy: 'ခြင်းတောင်းထဲကနေ လွယ်လွယ်ကူကူမှာယူနိုင်ကြောင်း အွန်လိုင်းစဝယ်သူတွေအတွက် ရှင်းပြဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['general_product', 'home_kitchen', 'clothing_apparel', 'food_beverage'],
    aiDirectionHint:
      'Make ordering feel effortless and stress-free—gently remind viewers they can tap the yellow basket, check options/shipping details, and order smoothly in seconds.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Sulafat',
      temperature: 0.9,
      paceMy: 'ဝယ်ယူရလွယ်ကူကြောင်း ဖော်ရွေစိတ်အေးစေတဲ့ လမ်းညွှန်လေသံ',
      styleInstructionSeed:
        'Speak in warm, patient, helpful conversational Myanmar making checkout feel simple and reassuring.',
    },
  },
  {
    id: 'vo_la_fast_shipping_parcel_joy',
    number: 469,
    name: 'Quick Parcel Arrival Delight',
    descMy: 'မှာလိုက်တာ မြန်မြန်ရောက်ပြီး ပါဆယ်ဖောက်ရတာ စိတ်ချမ်းသာပုံ မျှဝေဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['general_product', 'clothing_apparel', 'bags_accessories', 'tech_gadget'],
    aiDirectionHint:
      'Highlight the smooth online-shopping satisfaction of neat delivery, clean product condition on arrival, and looking exactly like the preview.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Aoede',
      temperature: 1.0,
      paceMy: 'ပါဆယ်ရောက်လာလို့ ပျော်ရွှင်ကျေနပ်နေတဲ့ လတ်ဆတ်လေသံ',
      styleInstructionSeed:
        'Speak in cheerful, pleased shopper Myanmar highlighting reliable condition right out of the parcel.',
    },
  },
  {
    id: 'vo_la_live_tryon_real_lighting',
    number: 470,
    name: 'No-Filter Real Lighting Proof',
    descMy: 'Filter မသုံးဘဲ သဘာဝအလင်းအတိုင်း တကယ့်ပစ္စည်းအစစ်အတိုင်း ပြသပြောဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['clothing_apparel', 'skincare_makeup', 'fragrance_jewelry', 'bags_accessories'],
    aiDirectionHint:
      'Build instant credibility by calling out real daylight / zero-filter camera honesty—what you see right here on screen is exactly what arrives at your door.',
    ttsPreset: {
      voiceName: 'Gacrux',
      altVoiceName: 'Kore',
      temperature: 0.8,
      paceMy: 'Filter မပါ အစစ်အတိုင်းပြသလို ပွင့်လင်းယုံကြည်စိတ်ချရ',
      styleInstructionSeed:
        'Speak in honest, grounded, no-filter conversational Myanmar conveying pure authenticity and buyer trust.',
    },
  },
  {
    id: 'vo_la_closeup_zoom_trust_check',
    number: 471,
    name: 'Zero-Hide Close-Up Zoom Proof',
    descMy: 'ကင်မရာအနီးကပ် Zoom ဆွဲပြပြီး အသားအရည်အသွေး စစ်ပြတဲ့ Trust Demo ဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'tech_gadget', 'footwear_sneakers'],
    aiDirectionHint:
      'Narrate alongside close-up macro shots—pointing out texture, edges, finish, and solid build so viewers see zero shortcuts and feel completely safe buying.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Charon',
      temperature: 0.9,
      paceMy: 'အနီးကပ်အသေးစိတ် ညွှန်ပြသလို ပြတ်သားယုံကြည်စရာ',
      styleInstructionSeed:
        'Speak in crisp, transparent demonstrator Myanmar guiding the viewer\'s eyes across close-up quality proof.',
    },
  },
  {
    id: 'vo_la_live_host_warm_sister',
    number: 472,
    name: 'Warm Sisterly Live Host Vibe',
    descMy: 'ညီမလေး/မမ တစ်ယောက်လို နွေးနွေးထွေးထွေး ရင်းနှီးစွာ ရောင်းချပေးတဲ့ Live ဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['clothing_apparel', 'skincare_makeup', 'home_kitchen', 'food_beverage'],
    aiDirectionHint:
      'Channel the beloved warm-sisterly Myanmar Live host tone—affectionate, respectful, genuinely looking out for what fits each viewer best without pushiness.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'မမ/ညီမလေးလို နွေးထွေးဖော်ရွေပြီး ယုံကြည်ချင်စရာ Live ဟန်',
      styleInstructionSeed:
        'Speak in warm, sisterly, hospitable Myanmar with sincere smiling warmth like welcoming regulars into a cozy live room.',
    },
  },
  {
    id: 'vo_la_live_host_fast_auction',
    number: 473,
    name: 'Fast-Talking Live Host Rush',
    descMy: 'အရောင်းသွက် Live Host လို မြန်မြန်သွက်သွက် အချက်ကျကျ ရောင်းထွက်စေတဲ့ ဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['general_product', 'clothing_apparel', 'footwear_sneakers', 'home_kitchen'],
    aiDirectionHint:
      'Deliver punchy, high-tempo live-commerce rhythm—zero dead air, rapid clear benefits, crisp option callouts, and an electric basket CTA.',
    ttsPreset: {
      voiceName: 'Fenrir',
      altVoiceName: 'Puck',
      temperature: 1.2,
      paceMy: 'အရောင်းသွက် Live Host လို မြန်ဆန်ပြတ်သား စွမ်းအင်အပြည့်',
      styleInstructionSeed:
        'Speak in rapid, charismatic, high-momentum live-commerce Myanmar with crisp enunciation and thrilling energy.',
    },
  },
  {
    id: 'vo_la_live_qa_rapid_answers',
    number: 474,
    name: 'Live Q&A Rapid 3-Question Fix',
    descMy: 'Live ထဲ အမေးများဆုံး မေးခွန်း ၃ ခုကို ၁၅ စက္ကန့်အတွင်း တန်းဖြေပေးဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['clothing_apparel', 'skincare_makeup', 'tech_gadget', 'home_kitchen'],
    aiDirectionHint:
      'Rapidly answer the top 3 real buyer questions in natural spoken flow (no bullet lists)—sizing/compatibility, durability/feel, and how to grab it in the basket.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Zephyr',
      temperature: 0.9,
      paceMy: 'မေးခွန်း ၃ ခုကို သွက်သွက်ရှင်းရှင်း တန်းဖြေပေးဟန်',
      styleInstructionSeed:
        'Speak in crisp, rhythmic Q&A-host Myanmar delivering three clear, reassuring answers with zero wasted words.',
    },
  },
  {
    id: 'vo_la_shop_rating_trust_badge',
    number: 475,
    name: 'Trusted Shop & Safe Buy Proof',
    descMy: 'ဆိုင်အစစ်အမှန်/ယုံကြည်ရတဲ့ဆိုင်က ချိတ်ပေးထားကြောင်း စိတ်ချမှုပေးဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['skincare_makeup', 'tech_gadget', 'wellness_fitness', 'fragrance_jewelry'],
    aiDirectionHint:
      'Reassure cautious shoppers concerned about fakes or poor sellers—highlight checking the trusted shop link in the yellow basket for peace of mind.',
    ttsPreset: {
      voiceName: 'Gacrux',
      altVoiceName: 'Charon',
      temperature: 0.8,
      paceMy: 'ယုံကြည်စိတ်ချရတဲ့ဆိုင် ညွှန်းပေးသလို တည်ကြည်အေးဆေး',
      styleInstructionSeed:
        'Speak in calm, authoritative, reassuring Myanmar prioritizing authenticity and safe online shopping.',
    },
  },
  {
    id: 'vo_la_packaging_care_unbox_proof',
    number: 476,
    name: 'Safe Packing & Neat Box Proof',
    descMy: 'Bubble Wrap/ဘူးသေသေသပ်သပ် ထုပ်ပိုးပေးထားလို့ မကျိုးမပဲ့ စိတ်ချရပုံ ပြောဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['skincare_makeup', 'fragrance_jewelry', 'home_kitchen', 'tech_gadget'],
    aiDirectionHint:
      'Highlight careful protective packaging and neat presentation right out of the shipping box—great for fragile beauty bottles, tech, or giftable items.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Aoede',
      temperature: 0.9,
      paceMy: 'ထုပ်ပိုးမှုသေသပ်ကြောင်း စိတ်ကျေနပ်စွာ ဖော်ပြဟန်',
      styleInstructionSeed:
        'Speak in appreciative, reassuring reviewer Myanmar admiring neat safe packaging and clean condition.',
    },
  },
  {
    id: 'vo_la_authentic_official_quality',
    number: 477,
    name: 'Quality Check & Genuine Feel',
    descMy: 'လက်ထဲကိုင်ကြည့်တာနဲ့ အပေါစားမဟုတ်ဘဲ တကယ်အရည်အသွေးကောင်းမှန်း သိသာပုံ ဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['bags_accessories', 'tech_gadget', 'footwear_sneakers', 'fragrance_jewelry'],
    aiDirectionHint:
      'Focus on tangible quality cues—solid weight, crisp finish, smooth operation—that immediately distinguish a genuinely well-made product from flimsy knockoffs.',
    ttsPreset: {
      voiceName: 'Despina',
      altVoiceName: 'Gacrux',
      temperature: 0.8,
      paceMy: 'အရည်အသွေးစစ်မှန်ကောင်းမွန်မှုကို ခန့်ညားတည်ငြိမ် ပြောဟန်',
      styleInstructionSeed:
        'Speak in poised, discerning specialist Myanmar conveying solid quality and genuine craftsmanship.',
    },
  },
  {
    id: 'vo_la_group_buy_friend_split',
    number: 478,
    name: 'Tag a Friend & Grab Together',
    descMy: 'သူငယ်ချင်းကို Tag ပြီး အတူတူမှာကြဖို့ Share ချင်စိတ်ဖြစ်စေတဲ့ Social ဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['food_beverage', 'clothing_apparel', 'skincare_makeup', 'bags_accessories'],
    aiDirectionHint:
      'Encourage viewers to send this video to their bestie, sister, or office buddy so they can pick colors/flavors and order together.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'သူငယ်ချင်းကို Share ချင်အောင် ပျော်ရွှင်သွက်လက် ပြောဟန်',
      styleInstructionSeed:
        'Speak in bubbly, social, playful Myanmar inviting viewers to share the find with their favorite shopping buddy.',
    },
  },
  {
    id: 'vo_la_top_pick_my_showcase',
    number: 479,
    name: 'Top #1 Pick in My Showcase',
    descMy: '"ကိုယ့် Showcase ထဲမှာ အကြိုက်ဆုံးနဲ့ အညွှန်းချင်ဆုံး နံပါတ် ၁ ပစ္စည်း!" Authority ဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['general_product', 'clothing_apparel', 'skincare_makeup', 'home_kitchen'],
    aiDirectionHint:
      'Stand behind this item with personal creator reputation—explaining calmly and sincerely why out of everything you test, this one stays pinned at the top of your showcase.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Zephyr',
      temperature: 0.9,
      paceMy: 'Creator ကိုယ်တိုင် အာမခံရွေးချယ်ထားကြောင်း ယုံကြည်မှုအပြည့်',
      styleInstructionSeed:
        'Speak in assured, sincere creator-authority Myanmar backing your personal #1 showcase recommendation.',
    },
  },
  {
    id: 'vo_la_viewer_requested_test',
    number: 480,
    name: 'Follower-Requested Real Test',
    descMy: '"ဒါလေးစမ်းပြပေးပါဦးလို့ တောင်းဆိုထားလို့ တကယ်စမ်းပြပေးလိုက်ပြီ!" Test ဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['skincare_makeup', 'tech_gadget', 'home_kitchen', 'clothing_apparel'],
    aiDirectionHint:
      'Open by honoring a viewer request to put this product through a real test, share the honest result right away, and point to the basket if they want one too.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Kore',
      temperature: 1.0,
      paceMy: 'တောင်းဆိုချက်အတိုင်း လက်တွေ့စမ်းပြသလို ဖော်ရွေရှင်းလင်း',
      styleInstructionSeed:
        'Speak in engaging, community-focused reviewer Myanmar delivering a real hands-on test requested by followers.',
    },
  },
  {
    id: 'vo_la_back_by_popular_demand',
    number: 481,
    name: 'Back by Popular Demand Feature',
    descMy: 'လူကြိုက်များလွန်းလို့ ထပ်တင်ပေးရတဲ့ Bestseller ပြန်လည်မိတ်ဆက်ဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['clothing_apparel', 'food_beverage', 'skincare_makeup', 'home_kitchen'],
    aiDirectionHint:
      'Bring back a crowd-favorite product with celebratory confidence—reminding returning viewers why it keeps winning hearts and welcoming first-time buyers.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Fenrir',
      temperature: 1.1,
      paceMy: 'လူကြိုက်များ Bestseller ပြန်လာကြောင်း တက်ကြွနွေးထွေး',
      styleInstructionSeed:
        'Speak in upbeat, celebratory host Myanmar spotlighting a beloved bestseller returning by popular demand.',
    },
  },
  {
    id: 'vo_la_dont_wait_size_gone',
    number: 482,
    name: 'Popular Shade/Size Moving Fast',
    descMy: 'လူကြိုက်အများဆုံး အရောင်/Size လေးတွေ မကုန်ခင် အမြန်ဝင်ကြည့်ဖို့ သတိပေးဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['clothing_apparel', 'footwear_sneakers', 'skincare_makeup', 'bags_accessories'],
    aiDirectionHint:
      'Give a friendly realistic nudge that signature neutral colors or popular sizes always go first, so tapping the basket now to check availability is the smart move.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Fenrir',
      temperature: 1.1,
      paceMy: 'အရောင်လှလှ/Size ကောင်းကောင်း မကုန်ခင် အမြန်သတိပေးဟန်',
      styleInstructionSeed:
        'Speak in brisk, helpful bestie-alert Myanmar gently nudging viewers to check their preferred shade or size now.',
    },
  },
  {
    id: 'vo_la_checkout_step_by_step',
    number: 483,
    name: 'Simple Basket Click Walkthrough',
    descMy: 'ဘယ်ဘက်အောက်က ခြင်းဝါလေးနှိပ်၊ အရောင်ရွေးပြီး တန်းမှာရုံပဲ ရှင်းရှင်းပြောဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['general_product', 'home_kitchen', 'clothing_apparel', 'food_beverage'],
    aiDirectionHint:
      'Combine one crystal-clear product benefit with an ultra-simple spoken walkthrough of tapping the bottom-left yellow basket so even first-time TikTok Shop buyers convert smoothly.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Kore',
      temperature: 0.9,
      paceMy: 'အဆင့်လိုက် နားလည်လွယ်အောင် ကြည်လင်ဖော်ရွေ ရှင်းပြဟန်',
      styleInstructionSeed:
        'Speak in clear, friendly, step-by-step guide Myanmar making clicking the basket feel completely effortless.',
    },
  },
  {
    id: 'vo_la_live_demo_sound_visual',
    number: 484,
    name: 'Live Sensory Show-and-Tell',
    descMy: 'အခုတိုက်ရိုက် ကိုင်ပြ/ဖွင့်ပြ/စမ်းပြနေသလို အသံနဲ့မြင်ကွင်း အပြည့်အစုံ ဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['tech_gadget', 'home_kitchen', 'food_beverage', 'skincare_makeup'],
    aiDirectionHint:
      'Narrate in vivid present tense as if demonstrating live in front of the viewer—calling attention to what happens right before their eyes and ears.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Puck',
      temperature: 1.1,
      paceMy: 'တိုက်ရိုက် Live Demo ပြသနေသလို လတ်ဆတ်တက်ကြွ',
      styleInstructionSeed:
        'Speak in immediate, lively present-tense demonstrator Myanmar reacting naturally as you showcase the product live.',
    },
  },
  {
    id: 'vo_la_comparison_chart_winner',
    number: 485,
    name: 'Side-by-Side Live Test Winner',
    descMy: 'နှစ်ခုယှဉ်စမ်းပြလိုက်တာနဲ့ ဒီတစ်ခုက သိသိသာသာသာနေကြောင်း Proof ပြဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['tech_gadget', 'home_kitchen', 'skincare_makeup', 'footwear_sneakers'],
    aiDirectionHint:
      'Frame as a fair side-by-side comparison test where this product wins clearly on comfort, speed, finish, or value—without trashing named trademarked brands.',
    ttsPreset: {
      voiceName: 'Charon',
      altVoiceName: 'Kore',
      temperature: 0.9,
      paceMy: 'ယှဉ်ပြစစ်ဆေးပြီး အနိုင်ရသူကို ပြတ်သားယုံကြည်စွာ ကြေညာဟန်',
      styleInstructionSeed:
        'Speak in objective, articulate comparison-tester Myanmar delivering a clear convincing winner verdict.',
    },
  },
  {
    id: 'vo_la_repeat_customer_shoutout',
    number: 486,
    name: 'Repeat Shopper Loyalty Proof',
    descMy: 'တစ်ခါဝယ်ပြီး ကြိုက်လွန်းလို့ ထပ်ခါထပ်ခါ ပြန်လာဝယ်ကြတဲ့ လူကြိုက်များသက်သေဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['food_beverage', 'skincare_makeup', 'pet_care', 'wellness_fitness'],
    aiDirectionHint:
      'Emphasize organic repeat love—when people keep coming back to restock the exact same item, you know the everyday quality is genuinely solid.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Achird',
      temperature: 0.9,
      paceMy: 'ဖောက်သည်တွေ ထပ်တလဲလဲအားပေးကြောင်း နွေးထွေးဂုဏ်ယူစွာ ပြောဟန်',
      styleInstructionSeed:
        'Speak in warm, grateful, trustworthy conversational Myanmar highlighting genuine repeat-customer satisfaction.',
    },
  },
  {
    id: 'vo_la_viral_comment_myth_check',
    number: 487,
    name: 'Testing Viral Comment Claims',
    descMy: 'Comment ထဲမှာ ပြောနေကြတာ တကယ်ဟုတ်မဟုတ် ကိုယ်တိုင်စမ်းပြီး အဖြေပေးဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['skincare_makeup', 'home_kitchen', 'tech_gadget', 'general_product'],
    aiDirectionHint:
      'Hook viewers by referencing a skeptical or curious comment people often leave about this type of product, test it directly, and deliver the honest verdict.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Leda',
      temperature: 1.0,
      paceMy: 'Comment သံသယကို လက်တွေ့စမ်းဖြေသလို စိတ်ဝင်စားဖွယ် ပြတ်သား',
      styleInstructionSeed:
        'Speak in inquisitive, candid fact-checker Myanmar starting with curious intrigue and ending with clear proof.',
    },
  },
  {
    id: 'vo_la_new_arrival_first_look',
    number: 488,
    name: 'Fresh New-Arrival First Dibs',
    descMy: 'အသစ်စက်စက် ထွက်လာခါစ New Arrival ကို သူများထက်အရင် ဦးအောင်ပြသဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'tech_gadget', 'footwear_sneakers'],
    aiDirectionHint:
      'Create fresh VIP first-look excitement—introducing a newly dropped design/upgrade before everyone else catches onto it.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'New Arrival အသစ်စက်စက်ကို ပထမဆုံးပြသသလို လန်းဆန်းတက်ကြွ',
      styleInstructionSeed:
        'Speak in sparkling, trendsetting insider Myanmar sharing an exciting brand-new drop first.',
    },
  },
  {
    id: 'vo_la_price_drop_alert_news',
    number: 489,
    name: 'Good-Deal Price Alert Update',
    descMy: '"ဈေးတန်နေတုန်း မြန်မြန်ဝင်ကြည့်ထားနော်!" Deal Alert အမြန်သတင်းပေးဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['general_product', 'clothing_apparel', 'home_kitchen', 'tech_gadget'],
    aiDirectionHint:
      'Alert deal-watchers briskly to check the live price in the yellow basket right now because the current value is unusually good (never invent fake percentages).',
    ttsPreset: {
      voiceName: 'Fenrir',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'ဈေးတန်သတင်းကောင်း အမြန်ပေးသလို သွက်လက်တက်ကြွ',
      styleInstructionSeed:
        'Speak in crisp, exciting deal-alert Myanmar nudging smart shoppers to check today\'s yellow-basket price right now.',
    },
  },
  {
    id: 'vo_la_save_for_later_cart_nudge',
    number: 490,
    name: 'Add-to-Cart Save-Before-Gone',
    descMy: 'အခုမဝယ်သေးရင်တောင် ဗီဒီယိုပျောက်မသွားခင် ခြင်းထဲအရင်ထည့်ထားဖို့ အကြံပေးဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['general_product', 'clothing_apparel', 'skincare_makeup', 'bags_accessories'],
    aiDirectionHint:
      'Use low-friction conversion psychology: remind viewers to tap the yellow basket and add it to cart now so they do not lose the video when they are ready to buy.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Sulafat',
      temperature: 0.9,
      paceMy: 'အတင်းမတွန်းဘဲ ခြင်းထဲကြိုသိမ်းထားဖို့ ဖော်ရွေညင်သာ အကြံပေးဟန်',
      styleInstructionSeed:
        'Speak in warm, smart, zero-pressure conversational Myanmar giving a helpful reminder to save the item in cart.',
    },
  },
  {
    id: 'vo_la_creator_personal_favorite',
    number: 491,
    name: 'Creator\'s Real Personal Staple',
    descMy: 'ကြော်ငြာသက်သက်မဟုတ်ဘဲ ကိုယ်တိုင်နေ့တိုင်းတကယ်သုံးနေတဲ့ အကြိုက်ဆုံးပစ္စည်း ဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['skincare_makeup', 'clothing_apparel', 'home_kitchen', 'tech_gadget'],
    aiDirectionHint:
      'Deliver deeply authentic creator credibility—emphasizing that this is not something sitting untouched on a shelf, but something you personally reach for every single day.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Gacrux',
      temperature: 0.9,
      paceMy: 'တကယ်သုံးနေကြောင်း ရိုးသားနွေးထွေး ယုံကြည်စရာကောင်း',
      styleInstructionSeed:
        'Speak in genuine, unscripted-feeling Myanmar like sincerely vouching for a true personal everyday staple.',
    },
  },
  {
    id: 'vo_la_zero_regret_buyer_club',
    number: 492,
    name: 'Zero-Regret Buyer Club Invite',
    descMy: '"ဝယ်ပြီး နောင်တမရစေမယ့် ပစ္စည်းစာရင်းထဲ ဒါက ထိပ်ဆုံးပဲ!" ယုံကြည်မှုအပြည့် ဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['general_product', 'home_kitchen', 'tech_gadget', 'clothing_apparel'],
    aiDirectionHint:
      'Speak with warm conviction about the rare joy of an online purchase that leaves zero buyer\'s remorse—inviting viewers to join the happy-buyer club.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'ယုံကြည်မှုအပြည့် ခိုင်ခိုင်မာမာ အာမခံဖိတ်ခေါ်ဟန်',
      styleInstructionSeed:
        'Speak in assured, upbeat, trustworthy Myanmar celebrating a zero-regret online purchase everyone feels good about.',
    },
  },
  {
    id: 'vo_la_live_studio_calm_authority',
    number: 493,
    name: 'Calm Boutique Live Authority',
    descMy: 'အော်ဟစ်မရောင်းဘဲ တည်ငြိမ်ခန့်ညားစွာ ရှင်းပြရောင်းချတဲ့ Premium Live ဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['fragrance_jewelry', 'bags_accessories', 'clothing_apparel', 'skincare_makeup'],
    aiDirectionHint:
      'Emulate an upscale boutique live host—calm, articulate, unhurried authority that builds high-end trust without shouting or rushing.',
    ttsPreset: {
      voiceName: 'Despina',
      altVoiceName: 'Gacrux',
      temperature: 0.8,
      paceMy: 'Premium Boutique Live လို တည်ငြိမ်ခန့်ညားပြီး ယုံကြည်စရာ',
      styleInstructionSeed:
        'Speak in poised, velvety boutique-host Myanmar with calm confidence, refined clarity, and warm elegance.',
    },
  },
  {
    id: 'vo_la_two_second_hook_basket_loop',
    number: 494,
    name: 'High-Replay Loop-to-Basket CTA',
    descMy: 'ဗီဒီယိုအဆုံးကနေ အစကို ချောချောမွေ့မွေ့ Loop ပြန်ချိတ်မိစေမယ့် Retention ဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['general_product', 'tech_gadget', 'home_kitchen', 'clothing_apparel'],
    aiDirectionHint:
      'Craft tight, high-retention spoken pacing where the crisp opening hook and smooth basket closing flow so seamlessly that viewers naturally replay and tap the basket.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Kore',
      temperature: 1.0,
      paceMy: 'အစအဆုံး စီးဆင်းမှုချောမွေ့ပြီး Replay ပြန်ကြည့်ချင်စေတဲ့ ဟန်',
      styleInstructionSeed:
        'Speak in smooth, snappy, rhythmic TikTok-retention Myanmar with seamless flow from crisp hook to crisp close.',
    },
  },
  {
    id: 'vo_la_social_proof_story_blend',
    number: 495,
    name: 'Crowd Proof + Personal Story',
    descMy: 'လူအများကြိုက်တဲ့သက်သေနဲ့ ကိုယ်တိုင်သုံးအတွေ့အကြုံကို တွဲဖက်ပြောပြဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['skincare_makeup', 'clothing_apparel', 'food_beverage', 'wellness_fitness'],
    aiDirectionHint:
      'Start with why everyone kept recommending it, then share your own honest personal moment using it so logic and emotion convert together.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'လူကြိုက်များသက်သေနဲ့ ကိုယ်တွေ့ဇာတ်လမ်း မျှတနွေးထွေး',
      styleInstructionSeed:
        'Speak in natural, balanced storytelling Myanmar blending social proof smoothly into warm personal experience.',
    },
  },
  {
    id: 'vo_la_honest_stock_update_note',
    number: 496,
    name: 'Honest Color & Option Update',
    descMy: 'အရောင်/Option ဘယ်ဟာတွေရှိပြီး ဘယ်ဟာလူကြိုက်အများဆုံးလဲ တိတိကျကျပြောဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'skincare_makeup', 'footwear_sneakers'],
    aiDirectionHint:
      'Act as an attentive live seller guiding shoppers through choosing their favorite option inside the yellow basket—clear, helpful, and high-converting.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Achird',
      temperature: 0.9,
      paceMy: 'Option ရွေးရလွယ်အောင် တိကျဖော်ရွေ ရှင်းပြဟန်',
      styleInstructionSeed:
        'Speak in organized, friendly shop-advisor Myanmar helping viewers pick the right option in the yellow basket.',
    },
  },
  {
    id: 'vo_la_gift_for_viewers_recap',
    number: 497,
    name: 'Thank-You Follower Pick Recap',
    descMy: 'အားပေးနေတဲ့ Follower တွေအတွက် တကယ်ကောင်းတာလေးပဲ ရွေးချိတ်ပေးထားကြောင်း ပြောဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['general_product', 'skincare_makeup', 'clothing_apparel', 'home_kitchen'],
    aiDirectionHint:
      'Express genuine appreciation for your followers\' trust, reaffirming that you only pin items worth their hard-earned money, and introduce this standout pick warmly.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Zephyr',
      temperature: 0.9,
      paceMy: 'Follower တွေအပေါ် စေတနာထားပြီး နွေးထွေးရိုးသားစွာ ညွှန်းဟန်',
      styleInstructionSeed:
        'Speak in grateful, sincere, warm-hearted creator Myanmar emphasizing curated trust and respect for your audience.',
    },
  },
  {
    id: 'vo_la_authority_specialist_verdict',
    number: 498,
    name: 'Trusted Category Specialist Seal',
    descMy: 'ပစ္စည်းအများကြီးစမ်းဖူးတဲ့ Specialist တစ်ယောက်ရဲ့ အပြီးသတ်ထောက်ခံချက် ဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['tech_gadget', 'skincare_makeup', 'home_kitchen', 'wellness_fitness'],
    aiDirectionHint:
      'Deliver calm, seasoned authority—explaining the exact 1–2 practical standards that separate this winner from average alternatives before directing to the basket.',
    ttsPreset: {
      voiceName: 'Gacrux',
      altVoiceName: 'Charon',
      temperature: 0.8,
      paceMy: 'အတွေ့အကြုံရင့် Specialist လို တည်ကြည်ပြတ်သား ယုံကြည်ရ',
      styleInstructionSeed:
        'Speak in authoritative, articulate, trustworthy Myanmar delivering an informed final verdict with quiet confidence.',
    },
  },
  {
    id: 'vo_la_all_star_conversion_closer',
    number: 499,
    name: 'All-Star Live Conversion Closer',
    descMy: 'Live Host စွမ်းအင် + ဝယ်သူသက်သေ + ယုံကြည်စိတ်ချရမှု အပြည့်ပါ အရောင်းသွက် Closer ဟန်',
    category: 'live_authority_vo',
    bestForSubtypes: ['general_product', 'clothing_apparel', 'home_kitchen', 'skincare_makeup'],
    aiDirectionHint:
      'Execute a tight high-conversion closer: stop the scroll immediately, deliver undeniable everyday value + social proof, dissolve hesitation, and guide smoothly to the yellow basket.',
    ttsPreset: {
      voiceName: 'Fenrir',
      altVoiceName: 'Kore',
      temperature: 1.1,
      paceMy: 'အရောင်းသွက် Closer လို ပြတ်သားတက်ကြွ ယုံကြည်မှုအပြည့်',
      styleInstructionSeed:
        'Speak in dynamic, persuasive, friendly top-closer Myanmar with crisp momentum and high-trust closing power.',
    },
  },
  {
    id: 'vo_la_grand_500_flagship_master',
    number: 500,
    name: 'Grand Flagship #500 Masterpiece',
    descMy: 'Style 500 ထဲက အပြည့်စုံဆုံး—Hook + Live Energy + Social Proof + စိတ်ချရ CTA စုစည်းမှု',
    category: 'live_authority_vo',
    bestForSubtypes: ['general_product', 'clothing_apparel', 'skincare_makeup', 'tech_gadget'],
    aiDirectionHint:
      'Deliver the crown-jewel #500 Burmese TikTok Affiliate voiceover: an irresistible natural hook, vivid real-life proof, authentic warmth, and an effortless high-converting yellow basket CTA.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Despina',
      temperature: 1.0,
      paceMy: 'Style 500 ၏ ထိပ်ဆုံး—Hook + Proof + Emotion + CTA အပြည့်စုံဆုံး Grand Master ဟန်',
      styleInstructionSeed:
        'Speak in radiant, magnetic, flagship-creator Myanmar: spark immediate curiosity in the opening beat, flow with sincere warmth and vivid product proof in the middle, and finish with an effortless, trusted invitation to the basket.',
    },
  },
];
