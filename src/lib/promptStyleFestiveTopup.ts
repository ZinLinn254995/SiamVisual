import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type FestiveTopupPromptStyleId =
  | 'fest_thadingyut_candle_glow'
  | 'fest_tazaungdaing_fire_balloon'
  | 'fest_thingyan_padauk_bloom'
  | 'fest_bagan_sunrise_balloons'
  | 'fest_thai_jasmine_garland'
  | 'fest_thai_silk_royal_pavilion'
  | 'fest_vietnam_tet_apricot'
  | 'fest_hari_raya_emerald_crescent'
  | 'fest_diwali_diya_rangoli'
  | 'fest_bali_temple_frangipani'
  | 'fest_mid_autumn_moon_jade'
  | 'fest_japanese_sakura_hanami'
  | 'fest_kyoto_autumn_momiji'
  | 'fest_japanese_tanabata_wishes'
  | 'fest_korean_chuseok_hanok'
  | 'fest_korean_cherry_seoul_spring'
  | 'fest_chinese_dragon_dance_sparks'
  | 'fest_moroccan_ramadan_lanterns'
  | 'fest_venice_masquerade_gala'
  | 'fest_rio_carnival_feathers'
  | 'fest_cozy_winter_snow_globe'
  | 'fest_nordic_winter_frost_cabin'
  | 'fest_autumn_harvest_amber_leaves'
  | 'fest_monsoon_rain_cozy_tea'
  | 'fest_tropical_summer_mango_sun'
  | 'fest_beach_sunset_bonfire_party'
  | 'fest_spring_meadow_butterflies'
  | 'fest_winter_solstice_aurora'
  | 'fest_golden_harvest_wheat_field'
  | 'fest_black_friday_obsidian_gold'
  | 'fest_cyber_monday_neon_deal'
  | 'fest_mothers_day_peony_ribbon'
  | 'fest_fathers_day_leather_oak'
  | 'fest_wedding_bridal_pearl_veil'
  | 'fest_birthday_pastel_confetti'
  | 'fest_graduation_gold_tassel'
  | 'fest_payday_mega_ribbon_box'
  | 'fest_grand_anniversary_gala';

export interface FestiveTopupReadyMadePromptStyle {
  id: FestiveTopupPromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'festive_seasonal';
  bestForCategories: ProductCategoryKey[];
  bestForProfiles: PromptProductProfile[];
  bestForLabelMy: string;
  bestForLabelEn: string;
  buildPrompt: (context: PromptGenerationContext) => string;
}

export const FESTIVE_TOPUP_READY_MADE_PROMPT_STYLES: FestiveTopupReadyMadePromptStyle[] = [
  // 724–733: Myanmar & Southeast Asian Festivals & Heritage
  {
    id: 'fest_thadingyut_candle_glow',
    number: 724,
    name: 'Thadingyut Festival of Lights',
    descMy: 'သီတင်းကျွတ် မီးထွန်းပွဲတော် ဆီမီးရောင်စုံနှင့် ရောင်စုံစက္ကူမီးပုံးအလှ',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'home', 'wellness', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'wellness_supplement', 'home_kitchen'],
    bestForLabelMy: 'သီတင်းကျွတ်လက်ဆောင် Gift Box၊ ကျန်းမာရေးဖြည့်စွက်စာ၊ ရေမွှေးနှင့် မိဘကန်တော့ပစ္စည်းများ',
    bestForLabelEn: 'Thadingyut Gift Sets, Wellness Hampers, Perfume & Heritage Promos',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a warm carved teak pedestal surrounded by rows of glowing terracotta Thadingyut oil lamps and softly swaying colorful paper lanterns in a serene festival night courtyard, with a gentle reverent camera push-in keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'fest_tazaungdaing_fire_balloon',
    number: 725,
    name: 'Tazaungdaing Taunggyi Sky Balloon',
    descMy: 'တန်ဆောင်တိုင် တောင်ကြီးမီးပုံးပျံကြီးနှင့် မီးရှူးမီးပန်းညအလှ',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'electronics_gadget', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'တန်ဆောင်တိုင် Mega Sale၊ ဖက်ရှင်၊ Gadget၊ Gift Set နှင့် ညပွဲတော် Promotion များ',
    bestForLabelEn: 'Tazaungdaing Campaigns, Festive Fashion, Gadgets & Night Launches',
    buildPrompt: () =>
      `Present the exact product from the reference image illuminated on a hilltop festival overlook as luminous patterned Tazaungdaing hot-air paper balloons and golden cascading sparkler trails drift upward into a deep indigo highland night sky, with a smooth dramatic upward tilt preserving the original product design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'fest_thingyan_padauk_bloom',
    number: 726,
    name: 'Thingyan Golden Padauk Bloom',
    descMy: 'သင်္ကြန် ပိတောက်ပန်းဝါဝါနှင့် လတ်ဆတ်ရွှေရောင် မိုးဦးအလင်း',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'သင်္ကြန် Sunscreen/Skincare၊ ပိတောက်ရနံ့ရေမွှေး၊ နွေရာသီဖက်ရှင်နှင့် လက်ဆောင်များ',
    bestForLabelEn: 'Thingyan Skincare, Floral Perfume, Summer Fashion & Festive Gifts',
    buildPrompt: () =>
      `Create a joyful sunlit Myanmar Thingyan commercial showcasing the exact product from the reference image on a clean cream stone ledge framed by fresh blooming golden Padauk flower branches and sparkling spring raindrops glistening in morning sunbeams, with a silky slow camera glide keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'fest_bagan_sunrise_balloons',
    number: 727,
    name: 'Bagan Sunrise Hot Air Balloons',
    descMy: 'ပုဂံနေထွက်ချိန် ဘုရားစေတီမြူခိုးနှင့် မိုးပျံပူဖောင်း ရွှေရောင်အလှ',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'wellness', 'fashion', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'wellness_supplement', 'fashion_apparel'],
    bestForLabelMy: 'Premium Myanmar Brand၊ သဘာဝ Skincare/Thanaka၊ ရေမွှေးနှင့် Heritage Luxury များ',
    bestForLabelEn: 'Heritage Luxury Goods, Natural Beauty, Perfume & Cultural Campaigns',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on a sandstone terrace overlooking the misty golden plains of Bagan at dawn while vibrant hot air balloons rise gently through warm amber sunrise haze over distant ancient stupas, with a majestic slow parallax sweep keeping the original product design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'fest_thai_jasmine_garland',
    number: 728,
    name: 'Thai Phuang Malai Jasmine Glow',
    descMy: 'ထိုင်းမလိုင်ပန်းကုံးနှင့် ရွှေချည်အလှ ယဉ်ကျေးမှုစင်မြင့်',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'wellness', 'home', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'wellness_supplement', 'home_kitchen'],
    bestForLabelMy: 'Thai Spa/Herbal Skincare၊ ရေမွှေး၊ Aroma Diffuser နှင့် မိခင်များနေ့/ပွဲတော်လက်ဆောင်များ',
    bestForLabelEn: 'Thai Herbal Spa, Aromatherapy, Floral Beauty & Festive Gifts',
    buildPrompt: () =>
      `Present the exact product from the reference image on a polished celadon ceramic tray accented with handcrafted white Thai Phuang Malai jasmine garlands, gold-rimmed lotus bowls, and warm sunlit temple-garden bokeh, with a graceful slow push-in preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'fest_thai_silk_royal_pavilion',
    number: 729,
    name: 'Royal Thai Silk & Benjarong',
    descMy: 'ထိုင်းပိုးထည်နှင့် Benjarong ရွှေခြယ်ကြွေထည် နန်းတွင်းအလှ',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Luxury Skincare၊ လက်ဝတ်ရတနာ၊ ပိုးထည်ဖက်ရှင်နှင့် Thai Premium Gift Set များ',
    bestForLabelEn: 'Luxury Beauty, Gold Jewelry, Silk Fashion & Royal Gift Sets',
    buildPrompt: () =>
      `Showcase the exact product from the reference image draped atop shimmering emerald-and-gold Jim Thompson style Thai silk folds beside intricate Benjarong porcelain details under warm gilded pavilion lantern light, with an opulent slow orbital camera move keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'fest_vietnam_tet_apricot',
    number: 730,
    name: 'Vietnamese Tet Blossom Courtyard',
    descMy: 'ဗီယက်နမ် Tet နှစ်သစ်ကူး ပန်းဝါနှင့် ဟွိုင်အန်မီးပုံးညအလှ',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'home', 'wellness', 'fashion'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'fragrance_jewelry', 'wellness_supplement'],
    bestForLabelMy: 'Tet နှစ်သစ်ကူး Gift Hamper၊ လက်ဖက်ရည်/ကော်ဖီ၊ Skincare နှင့် ASEAN Festive Promo များ',
    bestForLabelEn: 'Tet Gift Hampers, Tea & Coffee, Skincare & ASEAN Lunar Promos',
    buildPrompt: () =>
      `Present the exact product from the reference image on a warm lacquer courtyard table framed by bright yellow Tet apricot blossoms and glowing Hoi An silk lanterns suspended above golden ochre heritage walls at dusk, with a smooth festive glide preserving the original product design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'fest_hari_raya_emerald_crescent',
    number: 731,
    name: 'Hari Raya Emerald & Gold Lamp',
    descMy: 'Hari Raya/Eid အစိမ်းရွှေ လခြမ်းနှင့် Pelita ဆီမီးအလှ',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['fashion', 'beauty', 'home', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'fragrance_jewelry', 'skincare_beauty', 'beverage_food'],
    bestForLabelMy: 'Raya/Eid Gift Box၊ Modest Fashion၊ ရေမွှေး၊ Halal Skincare နှင့် အချိုပွဲလက်ဆောင်များ',
    bestForLabelEn: 'Hari Raya & Eid Gifts, Modest Fashion, Oud Perfume & Halal Beauty',
    buildPrompt: () =>
      `Showcase the exact product from the reference image set beneath a softly illuminated emerald-and-gold Moorish arch with woven ketupat gold accents, warm flickering Pelita oil lamps, and a subtle crescent-moon glow in the evening sky, with a refined slow camera push-in keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'fest_diwali_diya_rangoli',
    number: 732,
    name: 'Diwali Diya Lamps & Rangoli',
    descMy: 'Diwali မီးထွန်းပွဲတော် ဆီမီးခွက်၊ ထပ်တရာပန်းနှင့် Rangoli အလှ',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'home_kitchen', 'beverage_food'],
    bestForLabelMy: 'Diwali Gift Box၊ ရွှေထည်/လက်ဝတ်ရတနာ၊ ဖယောင်းတိုင်၊ အချိုပွဲနှင့် Skincare များ',
    bestForLabelEn: 'Diwali Gift Sets, Jewelry, Candles, Festive Sweets & Skincare',
    buildPrompt: () =>
      `Present the exact product from the reference image centered on a brass pedestal encircled by glowing clay Diwali diya oil lamps, vibrant marigold flower garlands, and intricate colorful rangoli petal patterns shimmering in warm golden light, with a celebratory slow camera orbit preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'fest_bali_temple_frangipani',
    number: 733,
    name: 'Balinese Offering & Frangipani',
    descMy: 'ဘာလီ ယဉ်ကျေးမှု တရုတ်စကားပန်းနှင့် ကျောက်သားဘုရားကျောင်းအလှ',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'wellness', 'home', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'fragrance_jewelry', 'home_kitchen'],
    bestForLabelMy: 'Natural Spa/Body Oil၊ Aroma Incense၊ Organic Skincare နှင့် Resort Wellness များ',
    bestForLabelEn: 'Spa Body Oils, Organic Skincare, Aromatherapy & Resort Wellness',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a mossy carved volcanic-stone plinth beside fresh white-and-gold frangipani blooms, delicate woven palm-leaf Balinese floral accents, and warm morning temple sunbeams filtering through tropical foliage, with a serene slow glide keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },

  // 734–743: East Asian & Global Cultural Celebrations
  {
    id: 'fest_mid_autumn_moon_jade',
    number: 734,
    name: 'Mid-Autumn Full Moon & Lanterns',
    descMy: 'လမုန့်ပွဲတော် လပြည့်ဝန်းကြီးနှင့် ကျောက်စိမ်းရွှေမီးပုံးအလှ',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['wellness', 'beauty', 'home', 'fashion'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'fragrance_jewelry', 'wellness_supplement'],
    bestForLabelMy: 'Mooncake/လက်ဖက်ရည် Gift Set၊ Luxury Skincare၊ ရေမွှေးနှင့် Mid-Autumn Promo များ',
    bestForLabelEn: 'Mooncake Sets, Premium Tea, Luxury Skincare & Mid-Autumn Gifts',
    buildPrompt: () =>
      `Present the exact product from the reference image on a dark rosewood terrace rail framed by a luminous giant golden Mid-Autumn full moon, drifting clouds, delicate osmanthus blossoms, and warm silk palace lanterns reflected on calm lotus water, with a poetic slow camera push-in keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'fest_japanese_sakura_hanami',
    number: 735,
    name: 'Japanese Sakura Hanami Picnic',
    descMy: 'ဂျပန်ချယ်ရီပန်းကြည့်ပွဲ ပန်းရောင်ပွင့်ဖတ်ကြွေကျမှု အလှ',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'fashion_apparel', 'fragrance_jewelry'],
    bestForLabelMy: 'Sakura Limited Edition၊ J-Beauty Skincare၊ Matcha/အချိုရည်နှင့် Spring ဖက်ရှင်များ',
    bestForLabelEn: 'Sakura Editions, J-Beauty Skincare, Matcha Drinks & Spring Fashion',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on a woven Japanese hanami linen cloth beneath a canopy of blooming pale-pink cherry blossoms as soft sakura petals drift lazily through warm spring sunlight in slow motion, with a dreamy camera glide preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'fest_kyoto_autumn_momiji',
    number: 736,
    name: 'Kyoto Autumn Maple Shrine',
    descMy: 'ကျိုတိုဆောင်းဦး မေပယ်ရွက်နီနှင့် ဂျပန်နတ်ကွန်းအလှ',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'beverage_food', 'home_kitchen'],
    bestForLabelMy: 'Autumn Skincare၊ Woody/Amber ရေမွှေး၊ လက်ဖက်ရည်/ကော်ဖီနှင့် Fall Collection များ',
    bestForLabelEn: 'Autumn Skincare, Woody Perfumes, Artisanal Tea & Fall Collections',
    buildPrompt: () =>
      `Present the exact product from the reference image perched on a mossy Kyoto stone lantern ledge as fiery crimson and amber Japanese momiji maple leaves flutter past a softly blurred vermilion shrine gate in crisp golden autumn light, with a tranquil slow camera push-in keeping the original product design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'fest_japanese_tanabata_wishes',
    number: 737,
    name: 'Japanese Tanabata Star Bamboo',
    descMy: 'ဂျပန် Tanabata ကြယ်ပွဲတော် ဝါးပင်နှင့် ရောင်စုံဆုတောင်းစာရွက်အလှ',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'fashion', 'home', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'fragrance_jewelry', 'home_kitchen'],
    bestForLabelMy: 'Summer Festival Edition၊ Stationery/Decor၊ J-Beauty နှင့် Youth Lifestyle များ',
    bestForLabelEn: 'Summer Festival Drops, J-Beauty, Gifts & Youth Lifestyle Goods',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a wooden summer festival stand framed by fresh green bamboo fronds adorned with gently fluttering pastel Tanabata wish streamers and shimmering Milky Way fairy lights at twilight, with a whimsical slow camera arc keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'fest_korean_chuseok_hanok',
    number: 738,
    name: 'Korean Chuseok Hanok Moon',
    descMy: 'ကိုရီးယား Chuseok ပွဲတော် Hanok အိမ်နှင့် လပြည့်ညအလှ',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'wellness', 'fashion', 'home'],
    bestForProfiles: ['skincare_beauty', 'wellness_supplement', 'beverage_food', 'home_kitchen'],
    bestForLabelMy: 'K-Beauty Gift Set၊ Ginseng/Collagen၊ Hanbang Skincare နှင့် Chuseok Promotion များ',
    bestForLabelEn: 'K-Beauty Gift Sets, Ginseng & Collagen, Hanbang Skincare & Gifts',
    buildPrompt: () =>
      `Present the exact product from the reference image on a refined Korean soban low wooden table atop a traditional Hanok courtyard veranda with warm glowing hanji paper doors, pastel silk bojagi wrapping accents, and a luminous harvest moon overhead, with a calm editorial push-in preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'fest_korean_cherry_seoul_spring',
    number: 739,
    name: 'Seoul Spring Cherry Promenade',
    descMy: 'ဆိုးလ်နွေဦး ချယ်ရီပန်းလမ်းနှင့် Pastel နေရောင်နုအလှ',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'electronics_gadget', 'beverage_food'],
    bestForLabelMy: 'K-Beauty Lip/Cushion၊ Spring ဖက်ရှင်/အိတ်၊ ဖုန်း Accessory နှင့် Cafe Drink များ',
    bestForLabelEn: 'K-Beauty Makeup, Spring Fashion, Cute Tech Accessories & Drinks',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a sunlit stone cafe railing along a blooming Seoul cherry-blossom promenade as delicate pink petals swirl gently in the spring breeze against soft creamy pastel bokeh, with a crisp trendy K-commercial glide keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'fest_chinese_dragon_dance_sparks',
    number: 740,
    name: 'Chinese Dragon Silk & Sparks',
    descMy: 'တရုတ်နှစ်သစ်ကူး နဂါးအက ရွှေရောင်မီးပွားနှင့် အနီရောင်ပိုးထည်',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['gadget', 'fashion', 'beauty', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'CNY Limited Edition၊ Gaming/Tech Launch၊ Luxury Watch/Jewelry နှင့် Red Drop များ',
    bestForLabelEn: 'CNY Limited Drops, Tech Launches, Luxury Watches & Bold Red Promos',
    buildPrompt: () =>
      `Create an electrifying Lunar New Year showcase where flowing crimson-and-gold embroidered silk dragon ribbons and shimmering golden festive sparks sweep dynamically behind the exact product from the reference image on a lacquered obsidian stage, with an energetic cinematic push-in keeping the original product design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'fest_moroccan_ramadan_lanterns',
    number: 741,
    name: 'Moroccan Brass Lantern Arch',
    descMy: 'မော်ရိုကိုကြေးမီးပုံးနှင့် ကြယ်ပုံအလင်းရိပ် ယဉ်ကျေးမှုစင်မြင့်',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'home', 'fashion', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'home_kitchen', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Oud/Oriental ရေမွှေး၊ Argan Oil Skincare၊ Home Fragrance နှင့် Ramadan Gift များ',
    bestForLabelEn: 'Oud & Oriental Perfume, Argan Skincare, Candles & Ramadan Gifts',
    buildPrompt: () =>
      `Present the exact product from the reference image inside a warm carved Moroccan courtyard niche illuminated by ornate pierced-brass lanterns casting intricate starry filigree shadows across warm sandstone walls, with a hypnotic slow camera glide preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'fest_venice_masquerade_gala',
    number: 742,
    name: 'Venetian Masquerade Gold Gala',
    descMy: 'ဗင်းနစ်မျက်နှာဖုံးပွဲတော် ရွှေရောင်ကတ္တီပါနှင့် ဖယောင်းတိုင်အလှ',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'fashion', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Evening Perfume၊ Luxury Makeup၊ လက်ဝတ်ရတနာနှင့် Party Gala Collection များ',
    bestForLabelEn: 'Evening Perfume, Glam Makeup, Fine Jewelry & Masquerade Drops',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a deep burgundy velvet draped console beside an ornate gilded Venetian masquerade mask, tall flickering candelabras, and opulent ballroom chandelier bokeh, with a mysterious slow orbital pan keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'fest_rio_carnival_feathers',
    number: 743,
    name: 'Rio Carnival Confetti & Feathers',
    descMy: 'ရီယိုကာနီဗယ် ရောင်စုံငှက်မွှေးနှင့် ပွဲတော်စက္ကူမှုန် လှုပ်ရှားမှု',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'beverage_food', 'electronics_gadget'],
    bestForLabelMy: 'Colorful Makeup/Glitter၊ Party Fashion၊ Energy Drink နှင့် Festival Edition များ',
    bestForLabelEn: 'Vibrant Cosmetics, Party Fashion, Festival Drinks & Bold Drops',
    buildPrompt: () =>
      `Create an exuberant Rio Carnival product reveal where iridescent emerald, gold, and magenta carnival plumes and glittering metallic confetti dance in joyful slow motion behind the exact product from the reference image under dazzling golden parade lights, keeping the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },

  // 744–752: Seasons, Weather & Natural Calendar Moments
  {
    id: 'fest_cozy_winter_snow_globe',
    number: 744,
    name: 'Winter Snow Globe Wonderland',
    descMy: 'ဆောင်းရာသီ နှင်းဘောလုံးဖန်လုံးထဲက မှော်ဆန်နှင်းကျမြင်ကွင်း',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'home', 'fashion', 'pet'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'home_kitchen', 'pet_care'],
    bestForLabelMy: 'Holiday Gift Box၊ Winter Skincare/Hand Cream၊ ဖယောင်းတိုင်နှင့် Collectible များ',
    bestForLabelEn: 'Holiday Gift Sets, Winter Hand Cream, Candles & Gift Collectibles',
    buildPrompt: () =>
      `Showcase the exact product from the reference image standing inside a crystal-clear enchanted winter snow globe surrounded by miniature frosted pine trees and swirling iridescent snowflakes glowing with warm golden holiday light, with a magical slow push-in preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'fest_nordic_winter_frost_cabin',
    number: 745,
    name: 'Nordic Winter Frost & Cinnamon',
    descMy: 'ဆောင်းတွင်း နှင်းမှုန်၊ သစ်ကြံပိုးခေါက်နှင့် နွေးထွေးဖယောင်းတိုင်အလှ',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['home', 'beauty', 'wellness', 'fashion'],
    bestForProfiles: ['home_kitchen', 'beverage_food', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Winter Moisturizing Cream၊ Spiced Tea/Coffee၊ ဖယောင်းတိုင်နှင့် ချည်သားအနွေးထည်များ',
    bestForLabelEn: 'Winter Moisturizers, Spiced Coffee & Tea, Candles & Knitwear',
    buildPrompt: () =>
      `Present the exact product from the reference image nestled on a chunky cream Nordic knit blanket beside cinnamon sticks, star anise, dried orange slices, and soft frost-rimmed cabin window light with gently falling snow outside, with a cozy slow camera glide keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'fest_autumn_harvest_amber_leaves',
    number: 746,
    name: 'Autumn Harvest Amber Foliage',
    descMy: 'ဆောင်းဦးရာသီ ရွှေညိုရောင်သစ်ရွက်ကြွေနှင့် နွေးထွေးနေရောင်အလှ',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'beverage_food', 'home_kitchen'],
    bestForLabelMy: 'Fall/Autumn Skincare၊ ဖိနပ်/အိတ်/အနွေးထည်၊ ကော်ဖီနှင့် Warm Aroma များ',
    bestForLabelEn: 'Fall Skincare, Autumn Bags & Boots, Coffee & Warm Home Scents',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a weathered warm oak stump bathed in honeyed late-afternoon autumn sunlight while crisp burnt-orange and golden oak leaves drift slowly through the breezy golden-hour air, with a smooth cinematic track keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'fest_monsoon_rain_cozy_tea',
    number: 747,
    name: 'Monsoon Rainy Season Retreat',
    descMy: 'မိုးရာသီ မိုးစက်ပြတင်းပေါက်နှင့် စိမ်းလန်းအေးချမ်းသောအငွေ့အသက်',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['home', 'wellness', 'beauty', 'fashion'],
    bestForProfiles: ['beverage_food', 'home_kitchen', 'skincare_beauty', 'wellness_supplement'],
    bestForLabelMy: 'မိုးရာသီ ရေစိုခံပစ္စည်း၊ လက်ဖက်ရည်/ကော်ဖီ၊ Humidifier၊ Skincare နှင့် Cozy Home များ',
    bestForLabelEn: 'Rainy Season Essentials, Hot Drinks, Waterproof Gear & Cozy Home',
    buildPrompt: () =>
      `Present the exact product from the reference image on a warm teak windowsill beside a rain-streaked glass pane overlooking lush emerald tropical monsoon rain and softly glowing indoor amber lamp light, with a peaceful slow camera push-in keeping the original product design, logo, colors, and packaging completely dry and unchanged.`,
  },
  {
    id: 'fest_tropical_summer_mango_sun',
    number: 748,
    name: 'Tropical Summer Citrus Splash',
    descMy: 'နွေရာသီ သစ်သီးစုံနှင့် တောက်ပလတ်ဆတ်သော နေရောင်ခြည်အလှ',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'wellness', 'fashion', 'home'],
    bestForProfiles: ['beverage_food', 'skincare_beauty', 'wellness_supplement', 'fashion_apparel'],
    bestForLabelMy: 'Vitamin C Skincare၊ အသီးဖျော်ရည်/Collagen၊ Summer Body Mist နှင့် Sunscreen များ',
    bestForLabelEn: 'Vitamin C Skincare, Fruit Drinks, Collagen & Summer Body Care',
    buildPrompt: () =>
      `Create a zesty tropical summer commercial presenting the exact product from the reference image on a sun-drenched terracotta tile plinth surrounded by crisp palm-leaf shadows, dewy golden mango and citrus slices, and sparkling sunlit water droplets, with an upbeat smooth camera move preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'fest_beach_sunset_bonfire_party',
    number: 749,
    name: 'Summer Beach Bonfire Dusk',
    descMy: 'နွေညနေခင်း ကမ်းခြေမီးပုံပွဲနှင့် ရွှေရောင်ပင်လယ်လှိုင်းအလှ',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['fashion', 'gadget', 'wellness', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'beverage_food', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'Bluetooth Speaker၊ Summer Beverage၊ Beach Fashion၊ After-Sun Care နှင့် Camping Gear များ',
    bestForLabelEn: 'Portable Speakers, Cold Drinks, Beachwear & After-Sun Skincare',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a weathered driftwood beach table at twilight with warm glowing seaside bonfire embers, soft fairy string lights overhead, and twilight ocean waves shimmering behind it, with a relaxed cinematic camera glide keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'fest_spring_meadow_butterflies',
    number: 750,
    name: 'Spring Wildflower Butterfly Bloom',
    descMy: 'နွေဦးရာသီ ပန်းခင်းနှင့် လိပ်ပြာလေးများ ပျံဝဲနေသော လတ်ဆတ်မြင်ကွင်း',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'pet'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'pet_care'],
    bestForLabelMy: 'Floral Perfume၊ Organic Skincare၊ Spring Dress/Bag နှင့် Pet Care Product များ',
    bestForLabelEn: 'Floral Perfumes, Organic Beauty, Spring Fashion & Pet Wellness',
    buildPrompt: () =>
      `Present the exact product from the reference image nestled on a sunlit mossy garden stone amid blooming lavender, daisies, and soft golden spring wildflowers as delicate pastel butterflies flutter gently past in slow motion, keeping the original product design, logo, colors, and packaging completely crisp and unchanged.`,
  },
  {
    id: 'fest_winter_solstice_aurora',
    number: 751,
    name: 'Winter Solstice Northern Glow',
    descMy: 'ဆောင်းည အာတိတ်မြောက်ဝင်ရိုးစွန်း အလင်းတန်းနှင့် နှင်းခဲတောက်ပမှု',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'fragrance_jewelry', 'wellness_supplement'],
    bestForLabelMy: 'Hydrating Serum/Mask၊ Tech Gadget၊ Cool-Tone Perfume နှင့် Winter Launch များ',
    bestForLabelEn: 'Hydrating Serums, Sleek Tech, Luxury Scents & Winter Editions',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting on a sculpted translucent glacier-ice shelf under a breathtaking Winter Solstice night sky glowing with flowing emerald and violet aurora borealis curtains reflected across sparkling snow, with a slow majestic camera push-in keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'fest_golden_harvest_wheat_field',
    number: 752,
    name: 'Thanksgiving Harvest Table Glow',
    descMy: 'ကျေးဇူးတော်ချီးမွမ်းပွဲ ရွှေရောင်ဂျုံနှံနှင့် နွေးထွေးထမင်းစားပွဲအလှ',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['home', 'wellness', 'beauty', 'pet'],
    bestForProfiles: ['home_kitchen', 'beverage_food', 'wellness_supplement', 'pet_care'],
    bestForLabelMy: 'မီးဖိုချောင်သုံးပစ္စည်း၊ Organic Food/Honey၊ Family Gift Hamper နှင့် Tableware များ',
    bestForLabelEn: 'Kitchenware, Organic Foods, Family Hampers & Harvest Tableware',
    buildPrompt: () =>
      `Present the exact product from the reference image on a rustic harvest dining table dressed with warm cream linen, golden dried wheat sheaves, tapered beeswax candles, and glowing amber candlelight in a welcoming autumn dining room, with a smooth heartfelt camera glide preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },

  // 753–761: Shopping Events, Gifting & Life Milestones
  {
    id: 'fest_black_friday_obsidian_gold',
    number: 753,
    name: 'Black Friday Obsidian Flash',
    descMy: 'Black Friday အနက်ရောင်ဇိမ်ခံနှင့် ရွှေရောင် Flash Sale အလင်း',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['gadget', 'fashion', 'beauty', 'home'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'Black Friday Mega Deal၊ Electronics၊ Luxury Watch/Bag နှင့် High-Ticket Offer များ',
    bestForLabelEn: 'Black Friday Deals, Electronics, Luxury Fashion & Big Promos',
    buildPrompt: () =>
      `Create a high-impact Black Friday flagship commercial revealing the exact product from the reference image on a mirror-black obsidian pedestal pierced by razor-sharp golden spotlight beams and swirling metallic gold shimmer particles in a dark luxury arena, with an assertive slow camera push-in keeping the original product design, logo, colors, and packaging completely intact.`,
  },
  {
    id: 'fest_cyber_monday_neon_deal',
    number: 754,
    name: 'Cyber Monday Electric Deal Stage',
    descMy: 'Cyber Monday လျှပ်စစ်အပြာနီယွန်နှင့် Mega Deal စင်မြင့်',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['gadget', 'home', 'fashion', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'Cyber Monday/Tech Sale၊ ဖုန်း/ကွန်ပျူတာ Gadget၊ Smart Home နှင့် Flash Deal များ',
    bestForLabelEn: 'Cyber Monday Promos, Tech Gadgets, Smart Home & Online Flash Sales',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on a glossy dark-chrome digital podium surrounded by crisp electric-cyan and magenta holographic light rings and sleek pulsing grid reflections engineered for a Cyber Monday showcase, with a crisp dynamic orbital camera sweep keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'fest_mothers_day_peony_ribbon',
    number: 755,
    name: "Mother's Day Peony & Silk Ribbon",
    descMy: 'အမေများနေ့ ပန်းရောင်ပီအိုနီပန်းနှင့် ပိုးဖဲကြိုးလက်ဆောင်အလှ',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'fashion', 'wellness', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'wellness_supplement', 'fashion_apparel'],
    bestForLabelMy: 'Anti-Aging Skincare၊ ရေမွှေး၊ လက်ဝတ်ရတနာ၊ ကျန်းမာရေးလက်ဆောင်နှင့် Mother Day Gift များ',
    bestForLabelEn: "Anti-Aging Beauty, Perfume, Jewelry & Mother's Day Gift Sets",
    buildPrompt: () =>
      `Present the exact product from the reference image resting on a soft blush-cream marble tray framed by lush blooming pink peonies, flowing pearl-silk gift ribbons, and gentle sunlit morning window warmth, with a tender slow camera push-in preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'fest_fathers_day_leather_oak',
    number: 756,
    name: "Father's Day Walnut & Leather",
    descMy: 'အဖေများနေ့ သစ်သားညို၊ သားရေနှင့် ခန့်ညားသောလက်ဆောင်စင်မြင့်',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['fashion', 'gadget', 'beauty', 'home'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Men Grooming/Perfume၊ နာရီ/ပိုက်ဆံအိတ်၊ Tech Gadget၊ ကော်ဖီနှင့် Father Day Gift များ',
    bestForLabelEn: "Men's Grooming, Watches, Leather Goods, Tech & Father's Day Gifts",
    buildPrompt: () =>
      `Showcase the exact product from the reference image styled on a rich dark walnut desk beside saddle-brown stitched leather accents, brushed brass hardware, and warm moody gentleman-study lighting, with a steady confident camera glide keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'fest_wedding_bridal_pearl_veil',
    number: 757,
    name: 'Bridal Wedding Silk & Pearls',
    descMy: 'မင်္ဂလာဆောင် အဖြူရောင်ပိုးဇာ၊ ပုလဲနှင့် နူးညံ့တောက်ပသောအလင်း',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'fashion', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Bridal Makeup/Skincare၊ ပုလဲ/လက်ဝတ်ရတနာ၊ ရေမွှေးနှင့် Wedding Gift များ',
    bestForLabelEn: 'Bridal Beauty, Pearls & Jewelry, Wedding Perfume & Luxury Favors',
    buildPrompt: () =>
      `Present the exact product from the reference image draped atop billowing ivory silk organza and delicate scattered freshwater pearls beside white garden roses bathed in ethereal sunlit bridal glow, with an angelic slow camera push-in preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'fest_birthday_pastel_confetti',
    number: 758,
    name: 'Birthday Confetti & Sparklers',
    descMy: 'မွေးနေ့ပွဲ ရောင်စုံပူဖောင်း၊ စက္ကူမှုန်နှင့် မီးပန်းအလင်းအလှ',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'fashion', 'home', 'pet'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'beverage_food', 'pet_care'],
    bestForLabelMy: 'Birthday Gift Box၊ Skincare/Makeup Set၊ ဖက်ရှင်လက်ဆောင်နှင့် Celebration Item များ',
    bestForLabelEn: 'Birthday Gift Boxes, Beauty Sets, Accessories & Celebration Treats',
    buildPrompt: () =>
      `Create a cheerful birthday celebration reveal showcasing the exact product from the reference image on a pastel cream cake-stand podium while glossy pearl balloons float softly behind it and shimmering gold confetti and delicate golden sparklers twinkle in slow motion, keeping the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'fest_graduation_gold_tassel',
    number: 759,
    name: 'Graduation Celebration Gold Cap',
    descMy: 'ဘွဲ့နှင်းသဘင် ရွှေရောင်ပန်းပွားနှင့် အောင်မြင်မှုဂုဏ်ပြုအလင်း',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['fashion', 'gadget', 'beauty', 'home'],
    bestForProfiles: ['electronics_gadget', 'fragrance_jewelry', 'fashion_apparel', 'skincare_beauty'],
    bestForLabelMy: 'Graduation Gift၊ နာရီ/ရေမွှေး၊ ဖုန်း/Laptop Gadget နှင့် ဘွဲ့ယူလက်ဆောင်များ',
    bestForLabelEn: 'Graduation Gifts, Watches, Perfume, Tech & Milestone Keepsakes',
    buildPrompt: () =>
      `Showcase the exact product from the reference image on an ivory marble pedestal accented with a classic black-and-gold graduation tassel, celebratory golden bokeh sparkles, and warm proud sunset campus light, with an uplifting slow camera rise preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'fest_payday_mega_ribbon_box',
    number: 760,
    name: 'Payday Gift Ribbon Unboxing',
    descMy: 'လစာထုတ်ရက် Payday Sale ပိုးဖဲကြိုးဖြည် လက်ဆောင်ပုံးအလှ',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home', 'wellness', 'pet'],
    bestForProfiles: [
      'skincare_beauty',
      'electronics_gadget',
      'fashion_apparel',
      'home_kitchen',
      'wellness_supplement',
      'pet_care',
    ],
    bestForLabelMy: 'Payday Sale Promotion၊ Treat-Yourself Gift၊ TikTok Shop Best Seller အားလုံး',
    bestForLabelEn: 'Payday Sale Campaigns, Self-Gift Treats & Universal Best Sellers',
    buildPrompt: () =>
      `Create a rewarding Payday treat-yourself commercial where a sleek satin gift ribbon unfurls smoothly in slow motion around a luxury presentation box to spotlight the exact product from the reference image bathed in crisp champagne-gold studio sparkle, keeping the original product design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'fest_grand_anniversary_gala',
    number: 761,
    name: 'Grand Anniversary Fireworks Stage',
    descMy: 'နှစ်ပတ်လည် Anniversary ရွှေရောင်စင်မြင့်နှင့် ပွဲတော်မီးရှူးမီးပန်း',
    styleCategory: 'festive_seasonal',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'electronics_gadget', 'fashion_apparel'],
    bestForLabelMy: 'Brand Anniversary Sale၊ VIP Milestone Launch၊ Luxury Gift နှင့် Mega Campaign များ',
    bestForLabelEn: 'Brand Anniversaries, VIP Launches, Luxury Gifts & Mega Campaigns',
    buildPrompt: () =>
      `Present the exact product from the reference image elevated on a luminous circular gold-and-ivory anniversary gala stage with sweeping spotlight beams, cascading golden celebration sparks, and distant festive fireworks blooming across a starry night backdrop, with a grand slow camera push-in keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
];
