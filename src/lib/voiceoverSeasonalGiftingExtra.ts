import type { VoiceoverScriptStyle } from './voiceoverStyleLibrary';

export type SeasonalGiftingExtraStyleId =
  | 'vo_sg_thingyan_water_festival_ready'
  | 'vo_sg_thadingyut_gadaw_gift'
  | 'vo_sg_cool_winter_cozy_pick'
  | 'vo_sg_new_year_fresh_upgrade'
  | 'vo_sg_christmas_gift_exchange'
  | 'vo_sg_valentines_sweet_surprise'
  | 'vo_sg_chinese_new_year_lucky'
  | 'vo_sg_mid_month_sale_15th'
  | 'vo_sg_payday_25th_cart_checkout'
  | 'vo_sg_month_end_budget_hero'
  | 'vo_sg_voucher_free_shipping_tip'
  | 'vo_sg_birthday_bestie_gift'
  | 'vo_sg_last_minute_gift_saver'
  | 'vo_sg_anniversary_thoughtful_pick'
  | 'vo_sg_mothers_day_warm_tribute'
  | 'vo_sg_fathers_day_practical_gift'
  | 'vo_sg_graduation_milestone_gift'
  | 'vo_sg_new_job_first_salary_treat'
  | 'vo_sg_housewarming_new_room_gift'
  | 'vo_sg_wedding_couple_home_gift'
  | 'vo_sg_coworker_thank_you_gift'
  | 'vo_sg_sibling_teasing_gift_idea'
  | 'vo_sg_back_to_school_term_prep'
  | 'vo_sg_long_weekend_roadtrip'
  | 'vo_sg_pagoda_family_outing_pick'
  | 'vo_sg_homecoming_visit_souvenir'
  | 'vo_sg_concert_festival_day_kit'
  | 'vo_sg_overseas_care_package_idea'
  | 'vo_sg_monday_mood_booster'
  | 'vo_sg_friday_night_reward_vibe'
  | 'vo_sg_under_300_baht_gift_gem'
  | 'vo_sg_gift_for_hard_to_shop'
  | 'vo_sg_unisex_crowd_pleaser_gift'
  | 'vo_sg_self_gift_no_reason_needed'
  | 'vo_sg_pm25_dust_season_care'
  | 'vo_sg_cold_aircon_office_season'
  | 'vo_sg_year_end_bonus_upgrade'
  | 'vo_sg_flash_campaign_countdown'
  | 'vo_sg_gift_unboxing_smile_story'
  | 'vo_sg_seasonal_gifting_master_50';

export const SEASONAL_GIFTING_EXTRA_STYLES: VoiceoverScriptStyle[] = [
  // Category 9 Expansion: Seasonal, Payday & Gifting (11 - 50 -> global #421 - #460)
  {
    id: 'vo_sg_thingyan_water_festival_ready',
    number: 421,
    name: 'Thingyan & Songkran Splash Ready',
    descMy: 'သင်္ကြန်/Songkran ရေကစားပွဲတော်အတွက် မပါမဖြစ် ကြိုတင်ပြင်ဆင်ဖို့ တက်ကြွပြောဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['clothing_apparel', 'skincare_makeup', 'bags_accessories', 'footwear_sneakers'],
    aiDirectionHint:
      'Channel joyful Thingyan/Songkran festival excitement—sun-ready, splash-friendly, quick-dry, or photo-ready essentials to grab before the holiday rush.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Zephyr',
      temperature: 1.2,
      paceMy: 'သင်္ကြန်ပွဲတော်လို မြူးကြွပျော်ရွှင် တက်ကြွသွက်လက်',
      styleInstructionSeed:
        'Speak in festive, joyful, upbeat Myanmar full of exciting Thingyan water-festival anticipation and playful energy.',
    },
  },
  {
    id: 'vo_sg_thadingyut_gadaw_gift',
    number: 422,
    name: 'Thadingyut Respect & Elder Gift',
    descMy: 'သီတင်းကျွတ် လူကြီးမိဘ ကန်တော့ဖို့ သပ်ရပ်အသုံးဝင်တဲ့ လက်ဆောင်အကြံပြုဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['wellness_fitness', 'food_beverage', 'home_kitchen', 'clothing_apparel'],
    aiDirectionHint:
      'Speak with warm Myanmar cultural grace about choosing a thoughtful, useful, presentable Thadingyut gift for parents, grandparents, teachers, or elders.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Gacrux',
      temperature: 0.8,
      paceMy: 'သီတင်းကျွတ်ကန်တော့လက်ဆောင်လို ယဉ်ကျေးနွေးထွေး မေတ္တာပါ',
      styleInstructionSeed:
        'Speak in respectful, warm-hearted, gracious Myanmar evoking the cozy gratitude of Thadingyut family gifting.',
    },
  },
  {
    id: 'vo_sg_cool_winter_cozy_pick',
    number: 423,
    name: 'Cool Season & Winter Cozy Pick',
    descMy: 'ဆောင်းရာသီ အေးအေးချမ်းချမ်းမှာ နွေးထွေးသက်သာစေမယ့် Cool-Season ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['clothing_apparel', 'skincare_makeup', 'home_kitchen', 'food_beverage'],
    aiDirectionHint:
      'Evoke crisp cool-season mornings, mountain trips, and cozy nights—highlighting warm comfort, hydrating skin care, or stylish cool-weather layers.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Sulafat',
      temperature: 0.8,
      paceMy: 'ဆောင်းလေအေးအေးထဲ နွေးထွေးကြည်နူးစရာ ညင်သာလေသံ',
      styleInstructionSeed:
        'Speak in cozy, warm, breezy cool-season Myanmar with gentle comforting smiles and relaxed seasonal charm.',
    },
  },
  {
    id: 'vo_sg_new_year_fresh_upgrade',
    number: 424,
    name: 'New Year Fresh Start Gift',
    descMy: 'နှစ်သစ်မှာ အသစ်အဆန်းလေးတွေနဲ့ စတင်ဖို့ ကိုယ့်အတွက်ရော လက်ဆောင်ပါ ညွှန်းဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['general_product', 'home_kitchen', 'clothing_apparel', 'tech_gadget'],
    aiDirectionHint:
      'Tie the product to exciting New Year fresh-start energy—upgrading tired old essentials or gifting a joyful fresh start to friends and family.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Aoede',
      temperature: 1.0,
      paceMy: 'နှစ်သစ်ကူးလို လန်းဆန်းတက်ကြွပြီး မျှော်လင့်ချက်အပြည့်',
      styleInstructionSeed:
        'Speak in bright, optimistic, celebratory New-Year Myanmar with crisp joyful energy and warm encouragement.',
    },
  },
  {
    id: 'vo_sg_christmas_gift_exchange',
    number: 425,
    name: 'Christmas & Secret Santa Pick',
    descMy: 'ခရစ္စမတ် Gift Exchange ပွဲမှာ ဘယ်သူမဲပေါက်ပေါက် ပျော်သွားမယ့် လက်ဆောင်ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['general_product', 'fragrance_jewelry', 'home_kitchen', 'tech_gadget'],
    aiDirectionHint:
      'Solve Secret Santa and office gift-exchange stress—highlight cute presentation, universal appeal, and looking far more impressive than the budget limit.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'ခရစ္စမတ်လက်ဆောင်လဲပွဲလို ပျော်ရွှင်မြူးကြွ နွေးထွေး',
      styleInstructionSeed:
        'Speak in festive, sparkling, cheerful conversational Myanmar like helping a friend win their Secret Santa gift exchange.',
    },
  },
  {
    id: 'vo_sg_valentines_sweet_surprise',
    number: 426,
    name: 'Valentine\'s Sweet Surprise Pitch',
    descMy: 'Valentine\'s Day မှာ ချစ်သူရင်ခုန်ပျော်ရွှင်သွားစေမယ့် Romantic လက်ဆောင်ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['fragrance_jewelry', 'bags_accessories', 'clothing_apparel', 'skincare_makeup'],
    aiDirectionHint:
      'Paint a sweet, romantic Valentine\'s gifting moment—thoughtful, charming, and guaranteed to earn a huge smile without cliché overthinking.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Despina',
      temperature: 0.9,
      paceMy: 'ချိုသာနွေးထွေးပြီး ရင်ခုန်စရာ Romantic လေသံ',
      styleInstructionSeed:
        'Speak in sweet, warm, subtly romantic Myanmar with gentle excitement and charming sincerity.',
    },
  },
  {
    id: 'vo_sg_chinese_new_year_lucky',
    number: 427,
    name: 'Lunar New Year Lucky Red Vibe',
    descMy: 'တရုတ်နှစ်သစ်ကူး အနီရောင်/ရွှေရောင် မင်္ဂလာရှိပြီး လက်ဆောင်ပေးလှတဲ့ ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['clothing_apparel', 'food_beverage', 'fragrance_jewelry', 'home_kitchen'],
    aiDirectionHint:
      'Celebrate auspicious Lunar New Year vibes—fresh festive look, visiting relatives in style, or gifting prosperity and good fortune with great presentation.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Fenrir',
      temperature: 1.1,
      paceMy: 'နှစ်သစ်မင်္ဂလာရှိသလို ကြည်လင်တက်ကြွ ပျော်ရွှင်',
      styleInstructionSeed:
        'Speak in bright, celebratory, auspicious festive Myanmar full of joyful family-gathering warmth.',
    },
  },
  {
    id: 'vo_sg_mid_month_sale_15th',
    number: 428,
    name: 'Mid-Month 15th Sale Smart Grab',
    descMy: 'လလယ် ၁၅ ရက် Mid-Month Sale မှာ ဈေးတန်တန်နဲ့ အမီဖမ်းဖို့ သတိပေးဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['general_product', 'skincare_makeup', 'clothing_apparel', 'home_kitchen'],
    aiDirectionHint:
      'Remind smart shoppers that the 15th Mid-Month Sale is the quiet sweet spot to grab wishlist items with extra vouchers before popular options sell out.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'လလယ် Sale အခွင့်အရေးကို သွက်သွက်လက်လက် အကြံပေးဟန်',
      styleInstructionSeed:
        'Speak in savvy, upbeat deal-alert Myanmar with brisk clarity and friendly excitement.',
    },
  },
  {
    id: 'vo_sg_payday_25th_cart_checkout',
    number: 429,
    name: 'Payday 25th Cart Checkout Time',
    descMy: 'လစာဝင်ပြီဆိုတော့ ခြင်းထဲသိမ်းထားတာလေး ထုတ်ဝယ်ဖို့ အချိန်တန်ပြီ ပြောဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['clothing_apparel', 'bags_accessories', 'tech_gadget', 'skincare_makeup'],
    aiDirectionHint:
      'Celebrate the joyful moment salary hits the bank—playfully reminding viewers it is finally time to checkout that wishlist item sitting in their cart.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Puck',
      temperature: 1.2,
      paceMy: 'လစာဝင်တဲ့နေ့ ပျော်ရွှင်မြူးကြွပြီး Checkout လုပ်ချင်စိတ်ဖြစ်စေ',
      styleInstructionSeed:
        'Speak in bubbly, celebratory payday-vibe Myanmar with playful excitement and warm self-reward energy.',
    },
  },
  {
    id: 'vo_sg_month_end_budget_hero',
    number: 430,
    name: 'Month-End Tight Budget Hero',
    descMy: 'လကုန်ခါနီး ပိုက်ဆံချွေတာနေချိန်တောင် စိတ်မပူရဘဲ ဝယ်နိုင်တဲ့ Budget Pick ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['general_product', 'food_beverage', 'home_kitchen', 'skincare_makeup'],
    aiDirectionHint:
      'Connect warmly with month-end budget survivors—show how affordable, practical, and surprisingly good this pick is even days before payday.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Puck',
      temperature: 1.0,
      paceMy: 'လကုန်ခါနီးအချင်းချင်း စာနာဖော်ရွေပြီး ဈေးတန်ကြောင်း ပြောဟန်',
      styleInstructionSeed:
        'Speak in relatable, friendly, budget-smart Myanmar with light warmth and reassuring affordability.',
    },
  },
  {
    id: 'vo_sg_voucher_free_shipping_tip',
    number: 431,
    name: 'Free Shipping & Voucher Smart Tip',
    descMy: 'Voucher လေးယူပြီး ခြင်းထဲကမှာရင် ပိုတန်ကြောင်း စမတ်ဈေးဝယ်နည်း ညွှန်းဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['general_product', 'clothing_apparel', 'home_kitchen', 'tech_gadget'],
    aiDirectionHint:
      'Share a helpful insider shopper tip reminding viewers to check the yellow basket for live shop vouchers or shipping perks without fabricating fake fixed discount numbers.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Achird',
      temperature: 1.0,
      paceMy: 'စမတ်ကျကျ ဈေးဝယ်တတ်အောင် ကူညီညွှန်းပေးတဲ့ ဖော်ရွေလေသံ',
      styleInstructionSeed:
        'Speak in helpful, clever bestie-shopper Myanmar sharing a quick practical tip to save more at checkout.',
    },
  },
  {
    id: 'vo_sg_birthday_bestie_gift',
    number: 432,
    name: 'Bestie Birthday Gift Rescue',
    descMy: 'သူငယ်ချင်းမွေးနေ့ ဘာလက်ဆောင်ပေးရမလဲ ခေါင်းစားနေသူတွေအတွက် အကောင်းဆုံးအဖြေ ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['fragrance_jewelry', 'bags_accessories', 'skincare_makeup', 'clothing_apparel'],
    aiDirectionHint:
      'Rescue anyone stressing over what to get their best friend for their birthday—aesthetic, useful, and sure to get posted on their story with gratitude.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'သူငယ်ချင်းမွေးနေ့အတွက် စိတ်ကူးကောင်းပေးသလို သွက်လက်ချစ်စရာ',
      styleInstructionSeed:
        'Speak in cheerful, excited friend-talk Myanmar offering an effortless birthday-gift win.',
    },
  },
  {
    id: 'vo_sg_last_minute_gift_saver',
    number: 433,
    name: 'Last-Minute Gift Lifesaver',
    descMy: 'လက်ဆောင်ပေးရမယ့်ရက် နီးကပ်နေပြီဆိုရင် အမြန်မှာပြီး မျက်နှာပန်းလှစေမယ့် ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['general_product', 'fragrance_jewelry', 'bags_accessories', 'home_kitchen'],
    aiDirectionHint:
      'Speak directly to procrastinators who need a thoughtful-looking gift fast—reassuring them this item arrives neat, looks curated, and saves the day.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'အရေးပေါ်ကယ်တင်ပေးသလို သွက်လက်ပြတ်သား စိတ်အေးစေ',
      styleInstructionSeed:
        'Speak in brisk, reassuring, problem-solving Myanmar relieving last-minute gift panic with confident clarity.',
    },
  },
  {
    id: 'vo_sg_anniversary_thoughtful_pick',
    number: 434,
    name: 'Anniversary Thoughtful Keepsake',
    descMy: 'Anniversary နေ့လေးမှာ နေ့တိုင်းသုံးတိုင်း ကိုယ့်ကိုသတိရစေမယ့် လက်ဆောင်ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['fragrance_jewelry', 'bags_accessories', 'tech_gadget', 'clothing_apparel'],
    aiDirectionHint:
      'Focus on meaningful everyday use—every time your partner wears or uses this gift, they will smile and think of you.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Despina',
      temperature: 0.8,
      paceMy: 'အမှတ်တရလေး တန်ဖိုးထားသလို နွေးထွေးချိုသာ',
      styleInstructionSeed:
        'Speak in heartfelt, tender, sincere Myanmar emphasizing thoughtful everyday romance and lasting memories.',
    },
  },
  {
    id: 'vo_sg_mothers_day_warm_tribute',
    number: 435,
    name: 'Mother\'s Day Heartfelt Gift',
    descMy: 'မေမေ့ကို ကျေးဇူးတင်ဂရုစိုက်ကြောင်း ပြသဖို့ အသုံးဝင်နွေးထွေးတဲ့ လက်ဆောင်ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['home_kitchen', 'wellness_fitness', 'skincare_makeup', 'bags_accessories'],
    aiDirectionHint:
      'Speak tenderly about moms who always care for everyone else first—framing this product as a comforting way to make her daily life easier or prettier.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Vindemiatrix',
      temperature: 0.8,
      paceMy: 'မေမေ့အပေါ် ချစ်ခင်ဂရုစိုက်မှုအပြည့် နွေးထွေးညင်သာ',
      styleInstructionSeed:
        'Speak in affectionate, gentle, deeply warm Myanmar celebrating loving gratitude for mom.',
    },
  },
  {
    id: 'vo_sg_fathers_day_practical_gift',
    number: 436,
    name: 'Father\'s Day Practical Upgrade',
    descMy: 'ဖေဖေအတွက် မလိုအပ်တာမဟုတ်ဘဲ နေ့တိုင်းတကယ်သုံးဖြစ်မယ့် လက်တွေ့လက်ဆောင်ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['tech_gadget', 'footwear_sneakers', 'clothing_apparel', 'wellness_fitness'],
    aiDirectionHint:
      'Acknowledge that dads always say "I don\'t need anything"—then show why this sturdy, practical everyday upgrade is something he will genuinely use daily.',
    ttsPreset: {
      voiceName: 'Gacrux',
      altVoiceName: 'Achird',
      temperature: 0.9,
      paceMy: 'ဖေဖေ့အတွက် လက်တွေ့ကျပြီး တည်ကြည်နွေးထွေးတဲ့ လေသံ',
      styleInstructionSeed:
        'Speak in sincere, grounded, warmly respectful Myanmar highlighting practical quality dads genuinely appreciate.',
    },
  },
  {
    id: 'vo_sg_graduation_milestone_gift',
    number: 437,
    name: 'Graduation & Achievement Gift',
    descMy: 'ဘွဲ့ရ/စာမေးပွဲအောင်တဲ့ ညီမလေး/သူငယ်ချင်းကို ဂုဏ်ပြုပေးဖို့ လှပတဲ့လက်ဆောင်ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['fragrance_jewelry', 'bags_accessories', 'tech_gadget', 'clothing_apparel'],
    aiDirectionHint:
      'Celebrate proud graduation or achievement milestones—giving something polished and useful as they step into their next exciting chapter.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Despina',
      temperature: 0.9,
      paceMy: 'ဂုဏ်ယူဝမ်းသာစွာ ချီးကျူးပေးသလို ကြည်လင်နွေးထွေး',
      styleInstructionSeed:
        'Speak in proud, uplifting, celebratory Myanmar cheering on a graduate starting an exciting new chapter.',
    },
  },
  {
    id: 'vo_sg_new_job_first_salary_treat',
    number: 438,
    name: 'First Salary Milestone Reward',
    descMy: 'အလုပ်အသစ်/ပထမဆုံးလစာရချိန် အမှတ်တရအဖြစ် ကိုယ့်ကိုယ်ကို ဆုချတဲ့ ခံစားချက်ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['bags_accessories', 'clothing_apparel', 'tech_gadget', 'fragrance_jewelry'],
    aiDirectionHint:
      'Capture the unforgettable pride of earning your own paycheck and buying a meaningful, confidence-boosting piece to celebrate your hard work.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Sulafat',
      temperature: 0.9,
      paceMy: 'ကိုယ့်အားကိုယ်ကိုး ဂုဏ်ယူပျော်ရွှင်နေတဲ့ နွေးထွေးလေသံ',
      styleInstructionSeed:
        'Speak in proud, heartfelt, inspiring conversational Myanmar celebrating hard-earned independence and smart self-gifting.',
    },
  },
  {
    id: 'vo_sg_housewarming_new_room_gift',
    number: 439,
    name: 'Housewarming & New Condo Gift',
    descMy: 'အိမ်သစ်တက်/အခန်းသစ်ပြောင်းတဲ့ သူငယ်ချင်းအတွက် လှပအသုံးဝင်တဲ့ လက်ဆောင်ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['home_kitchen', 'tech_gadget', 'fragrance_jewelry'],
    aiDirectionHint:
      'Pitch an aesthetically pleasing, genuinely handy housewarming gift that blends effortlessly into any modern condo or new home.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Aoede',
      temperature: 0.9,
      paceMy: 'အိမ်သစ်တက် ဂုဏ်ပြုသလို နွေးထွေးသပ်ရပ် ဖော်ရွေ',
      styleInstructionSeed:
        'Speak in welcoming, tasteful, cozy Myanmar offering a stylish and genuinely useful housewarming gift pick.',
    },
  },
  {
    id: 'vo_sg_wedding_couple_home_gift',
    number: 440,
    name: 'Newlywed & Wedding Gift Idea',
    descMy: 'မင်္ဂလာဆောင် ဇနီးမောင်နှံအသစ်အတွက် သပ်ရပ်ခန့်ညားပြီး အသုံးဝင်တဲ့ လက်ဆောင်ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['home_kitchen', 'fragrance_jewelry', 'general_product'],
    aiDirectionHint:
      'Position this item as a tasteful, classy wedding gift for newlyweds building their home together—useful, elegant, and memorable.',
    ttsPreset: {
      voiceName: 'Despina',
      altVoiceName: 'Sulafat',
      temperature: 0.8,
      paceMy: 'မင်္ဂလာလက်ဆောင်လို ခန့်ညားကျက်သရေရှိပြီး ကြည်နူးစရာ',
      styleInstructionSeed:
        'Speak in poised, graceful, celebratory Myanmar conveying refined taste and warm wishes for a happy new home.',
    },
  },
  {
    id: 'vo_sg_coworker_thank_you_gift',
    number: 441,
    name: 'Coworker & Boss Thank-You Pick',
    descMy: 'ရုံးကလုပ်ဖော်ကိုင်ဖက်/ဆရာသမားကို ကျေးဇူးတင်လက်ဆောင်ပေးဖို့ သပ်ရပ်တဲ့ ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['food_beverage', 'home_kitchen', 'tech_gadget', 'fragrance_jewelry'],
    aiDirectionHint:
      'Highlight polite, classy, workplace-appropriate appeal—not overly personal, genuinely useful on a desk or at home, and neatly presented.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Despina',
      temperature: 0.8,
      paceMy: 'သပ်ရပ်ယဉ်ကျေးပြီး Smart ကျတဲ့ Office Gift လေသံ',
      styleInstructionSeed:
        'Speak in polite, polished, confident Myanmar recommending a tasteful and practical thank-you gift for colleagues.',
    },
  },
  {
    id: 'vo_sg_sibling_teasing_gift_idea',
    number: 442,
    name: 'Sibling Gift They Won\'t Regift',
    descMy: 'မောင်လေး/ညီမလေးကို ပေးလိုက်တာနဲ့ မျက်နှာပြုံးဖြီးသွားမယ့် ချစ်စရာလက်ဆောင်ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['clothing_apparel', 'tech_gadget', 'footwear_sneakers', 'food_beverage'],
    aiDirectionHint:
      'Use light sibling humor—joking that siblings are brutally honest, yet this cool everyday find will earn instant sibling approval.',
    ttsPreset: {
      voiceName: 'Puck',
      altVoiceName: 'Zephyr',
      temperature: 1.1,
      paceMy: 'မောင်နှမချင်း စနောက်ရင်း နွေးထွေးပျော်ရွှင် ပြောဟန်',
      styleInstructionSeed:
        'Speak in playful, affectionate, lighthearted Myanmar with cheeky sibling banter and warm generosity.',
    },
  },
  {
    id: 'vo_sg_back_to_school_term_prep',
    number: 443,
    name: 'Back-to-School & New Term Prep',
    descMy: 'ကျောင်းဖွင့်ရာသီ/သင်တန်းအသစ်အတွက် လန်းလန်းဆန်းဆန်း ကြိုတင်ပြင်ဆင်ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['bags_accessories', 'tech_gadget', 'clothing_apparel', 'footwear_sneakers'],
    aiDirectionHint:
      'Tap into fresh new-semester energy—getting organized, looking sharp on day one, and picking durable student-friendly essentials.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Zephyr',
      temperature: 1.0,
      paceMy: 'ကျောင်းဖွင့်ချိန်လို လန်းဆန်းတက်ကြွပြီး စနစ်တကျပြင်ဆင်ဟန်',
      styleInstructionSeed:
        'Speak in bright, enthusiastic campus-prep Myanmar with cheerful energy and practical student value.',
    },
  },
  {
    id: 'vo_sg_long_weekend_roadtrip',
    number: 444,
    name: 'Long Weekend Road-Trip Must-Have',
    descMy: 'ရုံးပိတ်ရက်ရှည် ကားနဲ့ခရီးထွက်ဖို့ အိတ်ထဲအသင့်ထည့်သွားရမယ့် Road-Trip ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['bags_accessories', 'tech_gadget', 'clothing_apparel', 'food_beverage'],
    aiDirectionHint:
      'Build long-weekend holiday excitement—portable, convenient in the car or hotel, and making every stop along the trip smoother and more photogenic.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Puck',
      temperature: 1.1,
      paceMy: 'ရုံးပိတ်ရက်ရှည် ခရီးထွက်ရသလို ပျော်ရွှင်လန်းဆန်း သွက်လက်',
      styleInstructionSeed:
        'Speak in breezy, excited road-trip Myanmar brimming with long-weekend freedom and practical travel joy.',
    },
  },
  {
    id: 'vo_sg_pagoda_family_outing_pick',
    number: 445,
    name: 'Family Outing & Temple Visit Pick',
    descMy: 'မိသားစုနဲ့ ဘုရားဖူး/အပြင်လည်ထွက်တဲ့နေ့ သပ်ရပ်သက်သောင့်သက်သာရှိစေတဲ့ ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['clothing_apparel', 'footwear_sneakers', 'bags_accessories', 'skincare_makeup'],
    aiDirectionHint:
      'Highlight respectful neatness, easy-on/easy-off comfort, sun readiness, and all-day family outing convenience for peaceful weekend visits.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Aoede',
      temperature: 0.8,
      paceMy: 'မိသားစုအပြင်ထွက်သလို အေးချမ်းကြည်လင် နွေးထွေး',
      styleInstructionSeed:
        'Speak in serene, warm, family-friendly Myanmar conveying peaceful comfort and neat graceful style.',
    },
  },
  {
    id: 'vo_sg_homecoming_visit_souvenir',
    number: 446,
    name: 'Going Home Family Souvenir Gift',
    descMy: 'ဇာတိမြို့/အိမ်ပြန်လည်ချိန် အိမ်သားတွေအတွက် လက်ဆောင်ထည့်ယူသွားဖို့ ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['food_beverage', 'clothing_apparel', 'home_kitchen', 'wellness_fitness'],
    aiDirectionHint:
      'Tap into the emotional joy of returning home to visit loved ones—lightweight to pack, genuinely loved by relatives, and easy to order ahead.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Achird',
      temperature: 0.9,
      paceMy: 'အိမ်ပြန်လည်ချိန် လွမ်းဆွတ်နွေးထွေး ပျော်ရွှင်တဲ့ လေသံ',
      styleInstructionSeed:
        'Speak in warm, nostalgic, affectionate Myanmar capturing the happiness of bringing thoughtful gifts home to family.',
    },
  },
  {
    id: 'vo_sg_concert_festival_day_kit',
    number: 447,
    name: 'Concert & Outdoor Event Ready',
    descMy: 'ရှိုးပွဲ/Festival သွားရင် တစ်ညလုံး လန်းလန်းဆန်းဆန်း အဆင်ပြေစေမယ့် Event Kit ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['bags_accessories', 'tech_gadget', 'footwear_sneakers', 'skincare_makeup'],
    aiDirectionHint:
      'Speak to concert-goers and event lovers—compact, sweat-friendly, long-lasting battery or all-night comfort so nothing ruins the show.',
    ttsPreset: {
      voiceName: 'Leda',
      altVoiceName: 'Fenrir',
      temperature: 1.1,
      paceMy: 'Concert သွားဖို့ပြင်ဆင်သလို တက်ကြွမြူးကြွ ခေတ်မီ',
      styleInstructionSeed:
        'Speak in vibrant, excited concert-ready Myanmar with upbeat youthful momentum and practical event-day smarts.',
    },
  },
  {
    id: 'vo_sg_overseas_care_package_idea',
    number: 448,
    name: 'Thoughtful Care Package Gift',
    descMy: 'ဝေးနေတဲ့ချစ်သူ/မိသားစုဆီ ဂရုစိုက်မှုလေးပို့ပေးချင်သူတွေအတွက် Care Package ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['food_beverage', 'wellness_fitness', 'skincare_makeup', 'home_kitchen'],
    aiDirectionHint:
      'Emphasize sending warmth across distance—an easy, thoughtful order you can send straight to a loved one\'s doorstep to brighten their week.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Vindemiatrix',
      temperature: 0.8,
      paceMy: 'အဝေးကနေ ဂရုစိုက်မေတ္တာပို့သသလို နွေးထွေးညင်သာ',
      styleInstructionSeed:
        'Speak in caring, gentle, heartfelt Myanmar highlighting how easy it is to send comfort to someone you miss.',
    },
  },
  {
    id: 'vo_sg_monday_mood_booster',
    number: 449,
    name: 'Monday Blues Mood Booster',
    descMy: 'တနင်္လာနေ့ အလုပ်စတက်ရမှာ ပျင်းနေသူတွေ စိတ်ကြည်လင်တက်ကြွသွားစေတဲ့ Pick-Me-Up ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['food_beverage', 'clothing_apparel', 'tech_gadget', 'skincare_makeup'],
    aiDirectionHint:
      'Relate lightly to Monday morning sluggishness, then introduce this product as a tiny cheerful mood-lifter that makes starting the week feel way better.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Puck',
      temperature: 1.0,
      paceMy: 'တနင်္လာမနက်ကို အားပြန်ဖြည့်ပေးသလို လန်းဆန်းဖော်ရွေ',
      styleInstructionSeed:
        'Speak in relatable, sunny, encouraging Myanmar lifting Monday blues with bright playful warmth.',
    },
  },
  {
    id: 'vo_sg_friday_night_reward_vibe',
    number: 450,
    name: 'Friday Night Weekend Reward',
    descMy: 'သောကြာည တစ်ပတ်လုံးပင်ပန်းသမျှ အပန်းဖြေဆုချဖို့ ဖော်ရွေတက်ကြွ ပြောဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['food_beverage', 'skincare_makeup', 'clothing_apparel', 'home_kitchen'],
    aiDirectionHint:
      'Channel TGIF relief and happy weekend anticipation—rewarding yourself for making it through a busy week with this feel-good treat.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Leda',
      temperature: 1.0,
      paceMy: 'သောကြာည ပိတ်ရက်ကြိုဆိုသလို ပေါ့ပါးပျော်ရွှင်',
      styleInstructionSeed:
        'Speak in jubilant, relaxed Friday-evening Myanmar with breezy relief and cheerful weekend warmth.',
    },
  },
  {
    id: 'vo_sg_under_300_baht_gift_gem',
    number: 451,
    name: 'Affordable Gift That Looks Pricy',
    descMy: 'ဈေးသက်သာပေမယ့် လက်ဆောင်ပေးလိုက်ရင် ဈေးကြီးပစ္စည်းလို မျက်နှာပန်းလှစေတဲ့ ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['fragrance_jewelry', 'bags_accessories', 'home_kitchen', 'skincare_makeup'],
    aiDirectionHint:
      'Spotlight high perceived gift value—sleek aesthetic, neat packaging, and classy finish that looks expensive while staying wonderfully gentle on your wallet.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Despina',
      temperature: 1.0,
      paceMy: 'ဘတ်ဂျက်သက်သာပြီး မျက်နှာပန်းလှကြောင်း စမတ်ကျကျပြောဟန်',
      styleInstructionSeed:
        'Speak in savvy, delighted gift-hunter Myanmar celebrating classy presentation at an everyday price.',
    },
  },
  {
    id: 'vo_sg_gift_for_hard_to_shop',
    number: 452,
    name: 'Gift for Someone Who Has It All',
    descMy: 'ဘာဝယ်ပေးရမှန်းမသိအောင် အကုန်ရှိပြီးသားသူကိုတောင် အံ့ဩသဘောကျစေမယ့် လက်ဆောင်ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['tech_gadget', 'home_kitchen', 'fragrance_jewelry', 'wellness_fitness'],
    aiDirectionHint:
      'Target the hardest gifting challenge—picking something clever, unique, and genuinely useful that even the pickiest person does not already own.',
    ttsPreset: {
      voiceName: 'Kore',
      altVoiceName: 'Despina',
      temperature: 0.9,
      paceMy: 'စိတ်ကူးကောင်းပြီး ထူးခြားတဲ့လက်ဆောင် ညွှန်းသလို ယုံကြည်မှုရှိ',
      styleInstructionSeed:
        'Speak in clever, assured gift-curator Myanmar presenting a surprisingly thoughtful standout pick.',
    },
  },
  {
    id: 'vo_sg_unisex_crowd_pleaser_gift',
    number: 453,
    name: 'Safe Crowd-Pleaser Gift Anyone Loves',
    descMy: 'ကျား/မ အသက်အရွယ်မရွေး ဘယ်သူ့ပေးပေး လုံးဝမမှားတဲ့ Safe Choice လက်ဆောင်ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['home_kitchen', 'tech_gadget', 'food_beverage', 'general_product'],
    aiDirectionHint:
      'Remove all gifting guesswork—emphasize universal everyday usefulness, clean neutral design, and zero sizing risk so anyone can gift it confidently.',
    ttsPreset: {
      voiceName: 'Achird',
      altVoiceName: 'Zephyr',
      temperature: 0.9,
      paceMy: 'စိတ်ချလက်ချ ရွေးနိုင်ကြောင်း ဖော်ရွေရှင်းလင်း အာမခံဟန်',
      styleInstructionSeed:
        'Speak in helpful, reassuring conversational Myanmar taking the stress out of picking a foolproof universal gift.',
    },
  },
  {
    id: 'vo_sg_self_gift_no_reason_needed',
    number: 454,
    name: 'No-Occasion Self-Care Treat',
    descMy: 'အထူးရက်စောင့်စရာမလိုဘဲ နေ့တိုင်းကြိုးစားနေတဲ့ ကိုယ့်ကိုယ်ကို လက်ဆောင်ပေးဖို့ ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['skincare_makeup', 'fragrance_jewelry', 'clothing_apparel', 'bags_accessories'],
    aiDirectionHint:
      'Give viewers warm permission to treat themselves on an ordinary day—because working hard every day is already reason enough.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Aoede',
      temperature: 0.9,
      paceMy: 'ကိုယ့်ကိုယ်ကို ချစ်ခင်ဂရုစိုက်ဖို့ နွေးထွေးအားပေးလေသံ',
      styleInstructionSeed:
        'Speak in encouraging, affectionate, warm conversational Myanmar reminding listeners they deserve small everyday joys.',
    },
  },
  {
    id: 'vo_sg_pm25_dust_season_care',
    number: 455,
    name: 'Haze & Dust Season Daily Care',
    descMy: 'ဖုန်မှုန့်/လေထုညစ်ညမ်းတဲ့ရာသီမှာ နေ့စဉ်ဂရုစိုက်ဖို့ အသုံးဝင်တဲ့ Seasonal Care ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['wellness_fitness', 'home_kitchen', 'skincare_makeup', 'tech_gadget'],
    aiDirectionHint:
      'Connect thoughtfully to dry/dusty haze months in Thailand & Myanmar—highlighting clean air, gentle cleansing, or everyday comfort without making medical claims.',
    ttsPreset: {
      voiceName: 'Gacrux',
      altVoiceName: 'Sulafat',
      temperature: 0.8,
      paceMy: 'ရာသီအလိုက် ဂရုစိုက်ဖို့ တည်ငြိမ်နွေးထွေး အကြံပြုဟန်',
      styleInstructionSeed:
        'Speak in caring, calm, trustworthy conversational Myanmar sharing a practical dusty-season daily comfort essential.',
    },
  },
  {
    id: 'vo_sg_cold_aircon_office_season',
    number: 456,
    name: 'Freezing Aircon Comfort Pick',
    descMy: 'ရုံးခန်း/ကား/ရုပ်ရှင်ရုံ Aircon အေးလွန်းတဲ့နေရာတွေအတွက် အမြဲဆောင်ထားသင့်တဲ့ ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['clothing_apparel', 'skincare_makeup', 'home_kitchen', 'food_beverage'],
    aiDirectionHint:
      'Relate immediately to freezing office AC and dry indoor air—framing this item as the cozy comfort lifesaver for everyday aircon survival.',
    ttsPreset: {
      voiceName: 'Aoede',
      altVoiceName: 'Sulafat',
      temperature: 0.9,
      paceMy: 'Aircon အေးအေးထဲ နွေးထွေးသက်သာစေမယ့် ရင်းနှီးပေါ့ပါးဟန်',
      styleInstructionSeed:
        'Speak in relatable, cozy conversational Myanmar bonding over chilly indoor aircon and warm everyday comfort.',
    },
  },
  {
    id: 'vo_sg_year_end_bonus_upgrade',
    number: 457,
    name: 'Year-End Bonus Worthy Upgrade',
    descMy: 'နှစ်ကုန် Bonus/စုငွေလေးနဲ့ ကိုယ့်ဘဝအဆင့်အတန်း မြှင့်တင်ပေးမယ့် Worthy Upgrade ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['tech_gadget', 'bags_accessories', 'home_kitchen', 'fragrance_jewelry'],
    aiDirectionHint:
      'Position this item as a smart, satisfying year-end reward—something durable and elevated that you will enjoy all through next year.',
    ttsPreset: {
      voiceName: 'Despina',
      altVoiceName: 'Kore',
      temperature: 0.9,
      paceMy: 'နှစ်ကုန်ဆုလာဘ်လို ခန့်ညားဂုဏ်ယူစရာ ယုံကြည်မှုအပြည့်',
      styleInstructionSeed:
        'Speak in poised, celebratory, assured Myanmar highlighting smart lasting value for a well-earned year-end upgrade.',
    },
  },
  {
    id: 'vo_sg_flash_campaign_countdown',
    number: 458,
    name: 'Campaign Countdown Cart Reminder',
    descMy: 'Sale Campaign မပြီးခင် ခြင်းထဲကပစ္စည်း အမြန် Checkout လုပ်ဖို့ နောက်ဆုံးသတိပေးဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['general_product', 'clothing_apparel', 'skincare_makeup', 'tech_gadget'],
    aiDirectionHint:
      'Deliver crisp, energetic final-hours campaign reminder momentum—encouraging viewers who have been eyeing it to grab it from the yellow basket before stocks or promos wrap up.',
    ttsPreset: {
      voiceName: 'Fenrir',
      altVoiceName: 'Puck',
      temperature: 1.2,
      paceMy: 'Campaign ပိတ်ခါနီး မြန်မြန်အမီယူဖို့ သွက်လက်တက်ကြွ',
      styleInstructionSeed:
        'Speak in brisk, exciting last-call deal Myanmar with lively momentum and a clear friendly push to check the basket.',
    },
  },
  {
    id: 'vo_sg_gift_unboxing_smile_story',
    number: 459,
    name: 'Watch-Them-Smile Gift Story',
    descMy: 'လက်ဆောင်ဖောက်ကြည့်လိုက်ချိန် ပြုံးသွားတဲ့မျက်နှာကို မြင်ယောင်စေတဲ့ Story ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['fragrance_jewelry', 'bags_accessories', 'home_kitchen', 'pet_care'],
    aiDirectionHint:
      'Focus on the emotional payoff of gifting—the joyful moment your loved one opens the box, lights up with surprise, and immediately starts using it.',
    ttsPreset: {
      voiceName: 'Sulafat',
      altVoiceName: 'Aoede',
      temperature: 0.9,
      paceMy: 'လက်ဆောင်ဖောက်ပြီး ပျော်ရွှင်သွားပုံကို ကြည်နူးနွေးထွေး ပြောဟန်',
      styleInstructionSeed:
        'Speak in tender, joyful storytelling Myanmar evoking the warm smile of someone opening a thoughtful surprise.',
    },
  },
  {
    id: 'vo_sg_seasonal_gifting_master_50',
    number: 460,
    name: 'Ultimate Seasonal & Gift Master #50',
    descMy: 'အချိန်အခါ Hook + လက်ဆောင်/ကိုယ်တိုင်သုံး တန်ဖိုး + အမီဝယ် CTA အစုံပါ Master ဟန်',
    category: 'seasonal_gifting_vo',
    bestForSubtypes: ['general_product', 'fragrance_jewelry', 'clothing_apparel', 'home_kitchen'],
    aiDirectionHint:
      'Combine timely seasonal/payday/gifting relevance, irresistible practical & emotional value, and a warm timely basket CTA—the flagship seasonal & gifting closer.',
    ttsPreset: {
      voiceName: 'Zephyr',
      altVoiceName: 'Sulafat',
      temperature: 1.0,
      paceMy: 'အချိန်အခါနဲ့ကိုက်ညီပြီး နွေးထွေးဆွဲဆောင်မှုအမြင့်ဆုံး Master ဟန်',
      styleInstructionSeed:
        'Speak in warm, festive, flagship-creator Myanmar: hook with timely seasonal or payday excitement, spotlight thoughtful value clearly, and close with an irresistible basket invitation.',
    },
  },
];
