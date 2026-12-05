import type { ProductItem } from '../types';
import {
  detectProductPromptFocus,
  type ProductPromptFocusMeta,
  type ProductPromptSubtype,
} from './promptStyleLibrary';
import type {
  VoiceoverScriptStyle,
  VoiceoverStyleCategoryId,
  VoiceoverStyleCategoryMeta,
  VoiceoverStyleId,
} from './voiceoverStyleLibrary';

export interface ProductVoiceoverStyleSuggestion {
  style: VoiceoverScriptStyle;
  categoryMeta: VoiceoverStyleCategoryMeta;
  focus: ProductPromptFocusMeta;
}

interface MicroNicheRule {
  id: string;
  /** Matches styles specifically written for this narrow niche. */
  stylePattern: RegExp;
  /** Matches products that genuinely belong to this niche (EN + TH + MY). */
  productPattern: RegExp;
  /** Bonus when both style and product match this exact niche. */
  matchBoost: number;
  /**
   * When true, if a style matches `stylePattern` but the product does NOT match
   * `productPattern`, apply a strong penalty so irrelevant niche styles are never suggested.
   */
  strictMismatchPenalty?: number;
}

const MICRO_NICHE_RULES: MicroNicheRule[] = [
  {
    id: 'sunscreen',
    stylePattern: /sunscreen|whitecast|white.?cast|post_sun|after.?sun/i,
    productPattern: /\b(sunscreen|sunblock|spf\d*|uv|pa\++|after.?sun)\b|กันแดด|နေရောင်ကာ/i,
    matchBoost: 56,
    strictMismatchPenalty: 95,
  },
  {
    id: 'lip_makeup',
    stylePattern: /lip_tint|lip tint|lip gloss|lipstick/i,
    productPattern: /\b(lip|lipstick|lip\s*tint|lip\s*gloss|lip\s*balm|lip\s*oil)\b|ลิป|နှုတ်ခမ်း/i,
    matchBoost: 56,
    strictMismatchPenalty: 95,
  },
  {
    id: 'eye_lash_brow',
    stylePattern: /lash_brow|lash\s*&\s*brow|mascara|eyeliner/i,
    productPattern: /\b(lash|eyelash|brow|eyebrow|mascara|eyeliner|eyeshadow)\b|มาสคาร่า|ขนตา|คิ้ว|မျက်တောင်|မျက်ခုံး/i,
    matchBoost: 56,
    strictMismatchPenalty: 95,
  },
  {
    id: 'makeup_color',
    stylePattern:
      /makeup_wear|makeup_melt|double_cleanse|no.?makeup|cheek_flush|under.?makeup|makeup_pouch|travel_mini_pouch/i,
    productPattern:
      /\b(makeup|foundation|cushion|blush|concealer|powder|primer|cleansing|micellar|lipstick|lip\s*tint|mascara|eyeliner|cosmetic)\b|เครื่องสำอาง|รองพื้น|คุชชั่น|บลัช|แป้ง|คลีนซิ่ง|เมคอัพ|မိတ်ကပ်/i,
    matchBoost: 44,
    strictMismatchPenalty: 85,
  },
  {
    id: 'hair_scalp',
    stylePattern: /hair_salon|hair_frizz|scalp_fresh|frizz.?taming|fresh scalp/i,
    productPattern:
      /\b(hair|shampoo|conditioner|scalp|frizz|keratin|hair\s*oil|hair\s*serum|hair\s*mask|comb|curler|straightener|hair\s*dryer)\b|แชมพู|ครีมนวด|บำรุงผม|ลดผมร่วง|หนังศีรษะ|เส้นผม|ဆံပင်|ခေါင်းလျှော်/i,
    matchBoost: 56,
    strictMismatchPenalty: 95,
  },
  {
    id: 'oral_smile',
    stylePattern: /oral_fresh|smile\s*&\s*breath/i,
    productPattern:
      /\b(toothpaste|toothbrush|mouthwash|oral|breath|floss|whitening\s*strip|teeth)\b|ยาสีฟัน|แปรงสีฟัน|น้ำยาบ้วนปาก|ฟันขาว|กลิ่นปาก|သွားတိုက်/i,
    matchBoost: 58,
    strictMismatchPenalty: 95,
  },
  {
    id: 'hand_nail',
    stylePattern: /hand_nail|nail\s*care|cuticle/i,
    productPattern: /\b(hand\s*cream|nail|cuticle|manicure|nail\s*polish)\b|ครีมทามือ|เล็บ|လက်သည်း/i,
    matchBoost: 56,
    strictMismatchPenalty: 95,
  },
  {
    id: 'foot_heel',
    stylePattern: /foot_heel|foot\s*&\s*heel/i,
    productPattern: /\b(foot|heel|pedicure|callus)\b|ส้นเท้า|เท้าแตก|ခြေဖနောင့်/i,
    matchBoost: 56,
    strictMismatchPenalty: 95,
  },
  {
    id: 'underarm_deo',
    stylePattern: /underarm_fresh/i,
    productPattern: /\b(underarm|deodorant|antiperspirant|armpit|roll.?on)\b|รักแร้|โรลออน|ระงับกลิ่นกาย|ချိုင်း/i,
    matchBoost: 56,
    strictMismatchPenalty: 95,
  },
  {
    id: 'body_shower',
    stylePattern: /shower_routine|body_lotion|everything.?shower/i,
    productPattern:
      /\b(body\s*wash|shower|soap|body\s*lotion|body\s*scrub|bath|body\s*butter|body\s*oil)\b|ครีมอาบน้ำ|สบู่|โลชั่นทาตัว|สครับผิว|ရေချိုး/i,
    matchBoost: 50,
    strictMismatchPenalty: 92,
  },
  {
    id: 'oily_acne_skin',
    stylePattern: /oily_skin|acne_prone/i,
    productPattern:
      /\b(oily|oil\s*control|matte|acne|pimple|blemish|salicylic|bha|pore)\b|คุมมัน|สิว|ผิวมัน|รูขุมขน|ဝက်ခြံ|အဆီပြန်/i,
    matchBoost: 42,
    strictMismatchPenalty: 75,
  },
  {
    id: 'dry_skin',
    stylePattern: /dry_skin/i,
    productPattern:
      /\b(dry\s*skin|hydrat\w*|moistur\w*|hyaluronic|ceramide|barrier)\b|ผิวแห้ง|ชุ่มชื้น|เติมน้ำให้ผิว|အသားခြောက်/i,
    matchBoost: 38,
    strictMismatchPenalty: 70,
  },
  {
    id: 'beauty_device',
    stylePattern: /beauty_tool/i,
    productPattern:
      /\b(gua\s*sha|jade\s*roller|led\s*mask|facial\s*device|beauty\s*tool|epilator|cleansing\s*brush|curler|hair\s*dryer|ipl|massager)\b|เครื่องนวดหน้า|กัวซา|ที่ดัดขนตา|เครื่องล้างหน้า/i,
    matchBoost: 52,
    strictMismatchPenalty: 95,
  },
  {
    id: 'perfume_wearable',
    stylePattern:
      /scent_compliment|fragrance_layering|pocket_perfume|pocket\s*scent/i,
    productPattern:
      /\b(perfume|parfum|cologne|fragrance|body\s*mist|eau\s*de|edp|edt|scent)\b|น้ำหอม|กลิ่นหอม|ရေမွှေး/i,
    matchBoost: 54,
    strictMismatchPenalty: 95,
  },
  {
    id: 'scent_or_jewelry',
    stylePattern: /fragrance_head_turner|scent\s*&\s*jewelry/i,
    productPattern:
      /\b(perfume|parfum|cologne|fragrance|body\s*mist|jewelry|jewellery|necklace|bracelet|ring|earring|pendant|watch)\b|น้ำหอม|เครื่องประดับ|นาฬิกา|แหวน|สร้อย|ရေမွှေး|လက်ဝတ်|နာရီ/i,
    matchBoost: 52,
    strictMismatchPenalty: 95,
  },
  {
    id: 'home_fragrance',
    stylePattern: /fresh_smelling_home/i,
    productPattern:
      /\b(candle|diffuser|room\s*spray|air\s*freshener|reed\s*diffuser|incense|aroma)\b|เทียนหอม|ก้านไม้หอม|สเปรย์ปรับอากาศ|น้ำหอมปรับอากาศ/i,
    matchBoost: 54,
    strictMismatchPenalty: 95,
  },
  {
    id: 'audio_sound',
    stylePattern: /audio_sound|sound\s*immersion/i,
    productPattern:
      /\b(earbud|earbuds|earphone|earphones|headphone|headphones|headset|speaker|bluetooth|audio|mic|microphone|tws|anc)\b|หูฟัง|ลำโพง|ไมค์|နားကြပ်|စပီကာ/i,
    matchBoost: 56,
    strictMismatchPenalty: 95,
  },
  {
    id: 'charger_battery',
    stylePattern: /fast_charge|battery_travel|power_backup/i,
    productPattern:
      /\b(powerbank|power\s*bank|charger|charging|cable|adapter|battery|mah|fast\s*charge|pd\s*\d+w|usb.?c|wireless\s*charg\w*)\b|พาวเวอร์แบงค์|สายชาร์จ|หัวชาร์จ|ชาร์จเร็ว|แบตสำรอง|အားသွင်း/i,
    matchBoost: 54,
    strictMismatchPenalty: 88,
  },
  {
    id: 'phone_stand_tripod',
    stylePattern: /phone_stand|creator_setup/i,
    productPattern:
      /\b(tripod|phone\s*stand|phone\s*holder|selfie|gimbal|ring\s*light|studio\s*light|microphone|mic|vlog)\b|ขาตั้ง|ไม้เซลฟี่|ที่วางมือถือ|ไฟไลฟ์/i,
    matchBoost: 54,
    strictMismatchPenalty: 92,
  },
  {
    id: 'laptop_ergonomic',
    stylePattern: /laptop_ergonomic|ergonomic\s*laptop/i,
    productPattern:
      /\b(laptop|notebook|macbook|ergonomic|posture|monitor\s*stand|desk\s*stand|lumbar|chair\s*cushion)\b|โน้ตบุ๊ค|ที่วางโน้ตบุ๊ค|หลังค่อม|เบาะรองนั่ง/i,
    matchBoost: 56,
    strictMismatchPenalty: 95,
  },
  {
    id: 'desk_wfh_cable',
    stylePattern: /desk_wfh|cable_tidy|tangled\s*cables|desk_worker/i,
    productPattern:
      /\b(desk|wfh|office|laptop|keyboard|mouse|cable|cord|organizer|monitor|ergonomic|posture|neck\s*massager)\b|โต๊ะทำงาน|สายไฟ|สายชาร์จ|ออฟฟิศ|โน้ตบุ๊ค/i,
    matchBoost: 42,
    strictMismatchPenalty: 78,
  },
  {
    id: 'magnetic_tech',
    stylePattern: /magnetic_snap/i,
    productPattern: /\b(magnetic|magsafe|magnet)\b|แม่เหล็ก/i,
    matchBoost: 50,
    strictMismatchPenalty: 90,
  },
  {
    id: 'gaming_desk',
    stylePattern: /gamer_rgb|gaming\s*&\s*streamer/i,
    productPattern: /\b(gaming|gamer|rgb|mechanical\s*keyboard|gaming\s*mouse|headset|esports)\b|เกมมิ่ง|คีย์บอร์ด|เมาส์/i,
    matchBoost: 56,
    strictMismatchPenalty: 95,
  },
  {
    id: 'cooling_fan',
    stylePattern: /cooling_fan|hot_room/i,
    productPattern: /\b(fan|mini\s*fan|hand\s*fan|cooling|air\s*cooler|neck\s*fan)\b|พัดลม|พัดลมพกพา|แอร์พกพา|ပန်ကာ/i,
    matchBoost: 58,
    strictMismatchPenalty: 95,
  },
  {
    id: 'bug_mosquito',
    stylePattern: /mosquito_bug|bug.?free/i,
    productPattern: /\b(mosquito|bug|insect|swatter|repellent|fly\s*trap|pest)\b|ยุง|ไม้ตียุง|กันยุง|แมลง|ခြင်/i,
    matchBoost: 60,
    strictMismatchPenalty: 98,
  },
  {
    id: 'car_auto',
    stylePattern: /car_interior/i,
    productPattern: /\b(car|auto|dashboard|vehicle|car\s*holder|car\s*charger|car\s*vacuum|car\s*seat)\b|รถยนต์|ในรถ|แต่งรถ|ကား/i,
    matchBoost: 58,
    strictMismatchPenalty: 95,
  },
  {
    id: 'cat_only',
    stylePattern: /cat_owner|picky\s*cat/i,
    productPattern: /\b(cat|cats|kitten|feline|litter)\b|แมว|ทรายแมว|ကြောင်/i,
    matchBoost: 60,
    strictMismatchPenalty: 100,
  },
  {
    id: 'dog_only',
    stylePattern: /dog_walk|dog\s*walk/i,
    productPattern: /\b(dog|dogs|puppy|canine|leash|harness)\b|สุนัข|น้องหมา|ปลอกคอหมา|สายจูงหมา|ခွေး/i,
    matchBoost: 60,
    strictMismatchPenalty: 100,
  },
  {
    id: 'pet_any',
    stylePattern:
      /pet_parent|pet_mess|pet_translator|pet_bath|pet_feeding|pet_boredom|pet_cozy|spoiling\s*my\s*pet|pet\s*inner/i,
    productPattern:
      /\b(pet|pets|dog|dogs|cat|cats|puppy|kitten|litter|kibble|collar|leash|harness|grooming)\b|สัตว์เลี้ยง|แมว|สุนัข|น้องหมา|ခွေး|ကြောင်|အိမ်မွေး/i,
    matchBoost: 50,
    strictMismatchPenalty: 100,
  },
  {
    id: 'tumbler_cold_drink',
    stylePattern: /ice_cold_tumbler|drink\s*tumbler/i,
    productPattern:
      /\b(tumbler|thermos|flask|insulated|vacuum\s*cup|water\s*bottle|stainless\s*cup)\b|แก้วเก็บความเย็น|กระติกน้ำ|ขวดน้ำ/i,
    matchBoost: 58,
    strictMismatchPenalty: 95,
  },
  {
    id: 'coffee_tea_drink',
    stylePattern: /cafe_at_home/i,
    productPattern:
      /\b(coffee|espresso|latte|matcha|tea|drink|beverage|juice|soda|cocoa|milk\s*tea|syrup|frother|tumbler|mug)\b|กาแฟ|มัทฉะ|ชาเขียว|ชานม|ชาไทย|โกโก้|เครื่องดื่ม|ကော်ဖီ|လက်ဖက်ရည်|အဖျော်/i,
    matchBoost: 54,
    strictMismatchPenalty: 92,
  },
  {
    id: 'kitchen_cooking',
    stylePattern:
      /kitchen_lazy_chef|one_pot_quick_meal|air_fryer_kitchen|minimal_kitchen_counter|busy_morning_breakfast|fridge_pantry|keep_food_fresh/i,
    productPattern:
      /\b(kitchen|cook\w*|pan|pot|chopper|blender|air\s*fryer|knife|cutting\s*board|spatula|fridge|pantry|food\s*container|lunchbox|garlic|mixer|toaster|kettle|rice\s*cooker)\b|ครัว|หม้อ|กระทะ|เครื่องปั่น|หม้อทอด|กล่องถนอมอาหาร|ตู้เย็น|ทำอาหาร|กระเทียม|မီးဖိုချောင်/i,
    matchBoost: 48,
    strictMismatchPenalty: 88,
  },
  {
    id: 'cleaning_grease_mop',
    stylePattern: /stain_grease|tough\s*grease|satisfying_clean/i,
    productPattern:
      /\b(clean\w*|grease|stain|mop|broom|brush|sponge|wipe|detergent|spray|vacuum|scrub|floor|dish\s*wash)\b|ทำความสะอาด|ขจัดคราบ|ไม้ถูพื้น|น้ำยา|ดูดฝุ่น|คราบมัน|သန့်ရှင်း/i,
    matchBoost: 52,
    strictMismatchPenalty: 88,
  },
  {
    id: 'laundry_closet',
    stylePattern: /laundry_day|closet_hang/i,
    productPattern:
      /\b(laundry|detergent|softener|hanger|closet|wardrobe|clothes\s*rack|steamer|iron|washing\s*machine)\b|ซักผ้า|น้ำยาซักผ้า|ไม้แขวน|ตู้เสื้อผ้า|ราวตากผ้า|เตารีด/i,
    matchBoost: 54,
    strictMismatchPenalty: 95,
  },
  {
    id: 'bathroom_only',
    stylePattern: /bathroom_hotel/i,
    productPattern:
      /\b(bathroom|toilet|shower\s*head|bath\s*towel|bath\s*mat|soap\s*dispenser|drain)\b|ห้องน้ำ|ผ้าเช็ดตัว|ฝักบัว|ชักโครก/i,
    matchBoost: 54,
    strictMismatchPenalty: 95,
  },
  {
    id: 'bedroom_only',
    stylePattern: /bedroom_cozy/i,
    productPattern:
      /\b(bedroom|pillow|bedsheet|bed\s*sheet|blanket|mattress|night\s*light|bedside\s*lamp|duvet)\b|ห้องนอน|หมอน|ผ้าปู|ผ้าห่ม|โคมไฟ/i,
    matchBoost: 54,
    strictMismatchPenalty: 95,
  },
  {
    id: 'plant_balcony',
    stylePattern: /balcony_plant/i,
    productPattern: /\b(plant|flower\s*pot|planter|garden|balcony|watering)\b|ต้นไม้|กระถาง|ระเบียง|สวน/i,
    matchBoost: 56,
    strictMismatchPenalty: 98,
  },
  {
    id: 'menswear_only',
    stylePattern: /mens_clean|mens_grooming|menswear/i,
    productPattern: /\b(men|mens|men's|man|male|boyfriend|husband|menswear)\b|ผู้ชาย|ของคุณผู้ชาย|အမျိုးသား/i,
    matchBoost: 52,
    strictMismatchPenalty: 92,
  },
  {
    id: 'activewear_gym',
    stylePattern: /activewear|fitness_coach|post_workout|morning_mobility/i,
    productPattern:
      /\b(activewear|sportswear|yoga|gym|workout|fitness|dumbbell|running|sports\s*bra|leggings|resistance\s*band|protein|whey|electrolyte|exercise)\b|ออกกำลังกาย|โยคะ|ฟิตเนส|สปอร์ตบรา|ชุดกีฬา|เวย์โปรตีน/i,
    matchBoost: 50,
    strictMismatchPenalty: 92,
  },
  {
    id: 'maternity_only',
    stylePattern: /maternity|bump.?friendly|nursing_friendly/i,
    productPattern: /\b(maternity|pregnant|pregnancy|nursing|breastfeed\w*)\b|คนท้อง|คุณแม่ตั้งครรภ์|ให้นมบุตร/i,
    matchBoost: 58,
    strictMismatchPenalty: 98,
  },
  {
    id: 'footwear_only',
    stylePattern: /all_day_walk_shoe|sneakerhead|streetwear_sneaker|comfy\s*footwear/i,
    productPattern:
      /\b(shoe|shoes|sneaker|sneakers|boot|boots|sandal|sandals|slipper|slippers|heel|heels|loafer|footwear|insole)\b|รองเท้า|ဖိနပ်/i,
    matchBoost: 54,
    strictMismatchPenalty: 95,
  },
  {
    id: 'bag_only',
    stylePattern: /bag_mary_poppins|hardware_zipper|magic\s*bag/i,
    productPattern:
      /\b(bag|handbag|tote|backpack|crossbody|shoulder\s*bag|wallet|purse|clutch|luggage|pouch)\b|กระเป๋า|အိတ်/i,
    matchBoost: 52,
    strictMismatchPenalty: 92,
  },
  {
    id: 'bag_or_accessory',
    stylePattern: /bag_outfit_elevate/i,
    productPattern:
      /\b(bag|handbag|tote|backpack|crossbody|wallet|purse|sunglasses|eyewear|hat|cap|belt|scarf|jewelry|jewellery|necklace|bracelet|ring|earring|pendant|watch)\b|กระเป๋า|เครื่องประดับ|สร้อย|แหวน|นาฬิกา|แว่น|หมวก|အိတ်|လက်ဝတ်|နာရီ/i,
    matchBoost: 50,
    strictMismatchPenalty: 92,
  },
  {
    id: 'fabric_garment_only',
    stylePattern:
      /fabric_breathable|body_flattering|one_piece_three|office_to_dinner|ootd_mirror|no_iron|colorway_size|korean_cafe_look|capsule_closet|petite_tall|flowy_fabric|layering_styling|monochrome_minimalist|fashion_styling/i,
    productPattern:
      /\b(dress|shirt|t-shirt|tee|blouse|crop\s*top|hoodie|jacket|coat|blazer|suit|pants|trousers|jeans|denim|skirt|shorts|sweater|cardigan|knit\w*|pajama|pyjama|loungewear|activewear|sportswear|leggings|linen|cotton|silk|chiffon|satin|clothing|apparel|garment|outfit)\b|เสื้อ|กางเกง|เดรส|กระโปรง|ชุดนอน|ชุดเซ็ต|ผ้าลินิน|ผ้าฝ้าย|အင်္ကျီ|ဘောင်းဘီ|ဂါဝန်|စကတ်|အဝတ်/i,
    matchBoost: 24,
    strictMismatchPenalty: 88,
  },
  {
    id: 'skincare_serum_core',
    stylePattern:
      /skincare_glow_texture|glass_skin|humid_non_sticky|sensitive_skin|lazy_skincare|beginner_skincare|sweat_friendly|texture_swatch/i,
    productPattern:
      /\b(serum|cream|lotion|toner|cleanser|sunscreen|spf\d*|moisturizer|face\s*mask|sheet\s*mask|essence|ampoule|skincare|facial|foundation|cushion|primer|gel\s*cream)\b|เซรั่ม|ครีม|กันแดด|โฟมล้างหน้า|มาส์กหน้า|สกินแคร์|หน้าใส|မျက်နှာ|အသားအရေ/i,
    matchBoost: 26,
    strictMismatchPenalty: 88,
  },
  {
    id: 'tech_gadget_core',
    stylePattern: /tech_gadget_demo|smart_home_wow|pocket_sized_everyday_tech|durable_everyday_tech/i,
    productPattern:
      /\b(earbud|earbuds|earphone|headphone|speaker|charger|powerbank|power\s*bank|cable|phone|smartwatch|camera|tripod|keyboard|mouse|lamp|led|fan|vacuum|gadget|bluetooth|wireless|usb|electronic|laptop|stand|holder|adapter)\b|หูฟัง|ลำโพง|พาวเวอร์แบงค์|สายชาร์จ|พัดลม|กล้อง|ที่วางมือถือ|ที่วางโน้ตบุ๊ค|ขาตั้ง|နားကြပ်|ဖုန်း|နည်းပညာ/i,
    matchBoost: 28,
    strictMismatchPenalty: 85,
  },
  {
    id: 'food_craving_core',
    stylePattern: /food_craving_sensory/i,
    productPattern:
      /\b(food|snack|spicy|crispy|crunch\w*|noodle|chili|sauce|chocolate|candy|cookie|cake|coffee|tea|matcha|drink|beverage|juice|honey|milk|squid|chip|jerky|biscuit)\b|ขนม|อาหาร|น้ำพริก|กาแฟ|มัทฉะ|ชาเขียว|ชานม|เครื่องดื่ม|กรอบ|เผ็ด|မုန့်|အစားအစာ|အဖျော်/i,
    matchBoost: 48,
    strictMismatchPenalty: 95,
  },
  {
    id: 'supplement_wellness_core',
    stylePattern: /workday_wellness|daily_hydration|clean_ingredient|bedtime_wind_down/i,
    productPattern:
      /\b(vitamin|supplement|capsule|gummy|fiber|detox|probiotic|prebiotic|collagen|gluta|whey|protein|electrolyte|wellness|health|herbal|tea|matcha|sleep|melatonin)\b|อาหารเสริม|วิตามิน|ไฟเบอร์|คอลลาเจน|กลูต้า|เวย์|เพื่อสุขภาพ|ဗီတာမင်|ကျန်းမာရေး/i,
    matchBoost: 34,
    strictMismatchPenalty: 65,
  },
  {
    id: 'seasonal_event_strict',
    stylePattern:
      /thingyan|songkran|christmas|valentines|chinese_new_year|lunar_new_year|wedding_couple|housewarming|newlywed|party_wedding_guest/i,
    productPattern:
      /\b(gift|present|hamper|gift\s*box|gift\s*set|wedding|bridal|housewarming|condo|christmas|valentine|songkran|thingyan|new\s*year|lunar|party|gown|formal)\b|ของขวัญ|กล่องของขวัญ|แต่งงาน|ขึ้นบ้านใหม่|สงกรานต์|ปีใหม่|คริสต์มาส|วาเลนไทน์|လက်ဆောင်/i,
    matchBoost: 36,
    strictMismatchPenalty: 90,
  },
  {
    id: 'rainy_dust_strict',
    stylePattern: /rainy_season|rainy_commute|pm25_dust/i,
    productPattern:
      /\b(rain|raincoat|umbrella|waterproof|quick.?dry|pm2\.?5|dust|air\s*purifier|face\s*mask|n95)\b|กันฝน|ร่ม|กันน้ำ|แห้งไว|ฝุ่น|กรองอากาศ|หน้ากากอนามัย/i,
    matchBoost: 46,
    strictMismatchPenalty: 88,
  },
];

const SPECIALTY_CATEGORIES: ReadonlySet<VoiceoverStyleCategoryId> = new Set([
  'fashion_apparel_vo',
  'beauty_wellness_vo',
  'home_lifestyle_vo',
]);

function buildProductVoiceoverHaystack(product: ProductItem): string {
  return [
    product.thaiTitle,
    typeof product.clearTitle === 'string' ? product.clearTitle : product.clearTitle?.en,
    typeof product.clearTitle === 'string' ? '' : product.clearTitle?.my,
    typeof product.whatItIs === 'string' ? product.whatItIs : product.whatItIs?.en,
    typeof product.whatItIs === 'string' ? '' : product.whatItIs?.my,
    typeof product.categoryLabel === 'string' ? product.categoryLabel : product.categoryLabel?.en,
    typeof product.categoryLabel === 'string' ? '' : product.categoryLabel?.my,
    ...(product.visualTags ?? []),
    ...(product.deepInsights?.highlights ?? []).slice(0, 4),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
}

function getAllowedSpecialtyCategories(
  subtype: ProductPromptSubtype,
  haystack: string,
): { primary: VoiceoverStyleCategoryId | null; allowed: Set<VoiceoverStyleCategoryId> } {
  switch (subtype) {
    case 'clothing_apparel':
    case 'footwear_sneakers':
    case 'bags_accessories':
      return {
        primary: 'fashion_apparel_vo',
        allowed: new Set<VoiceoverStyleCategoryId>(['fashion_apparel_vo']),
      };
    case 'skincare_makeup':
      return {
        primary: 'beauty_wellness_vo',
        allowed: new Set<VoiceoverStyleCategoryId>(['beauty_wellness_vo']),
      };
    case 'fragrance_jewelry': {
      const isPerfume = /\b(perfume|parfum|cologne|fragrance|body\s*mist|eau\s*de|scent)\b|น้ำหอม|ရေမွှေး/i.test(
        haystack,
      );
      const isHomeScent = /\b(candle|diffuser|room\s*spray|air\s*freshener)\b|เทียนหอม|ก้านไม้หอม/i.test(
        haystack,
      );
      if (isHomeScent) {
        return {
          primary: 'home_lifestyle_vo',
          allowed: new Set<VoiceoverStyleCategoryId>(['home_lifestyle_vo', 'beauty_wellness_vo']),
        };
      }
      if (isPerfume) {
        return {
          primary: 'beauty_wellness_vo',
          allowed: new Set<VoiceoverStyleCategoryId>(['beauty_wellness_vo']),
        };
      }
      return {
        primary: 'fashion_apparel_vo',
        allowed: new Set<VoiceoverStyleCategoryId>(['fashion_apparel_vo']),
      };
    }
    case 'wellness_fitness': {
      const isWearableGym =
        /\b(activewear|sportswear|sports\s*bra|leggings|gym\s*wear|shorts|shirt|shoe|sneaker)\b|ชุดออกกำลัง|สปอร์ตบรา/i.test(
          haystack,
        );
      return {
        primary: 'beauty_wellness_vo',
        allowed: new Set<VoiceoverStyleCategoryId>(
          isWearableGym ? ['beauty_wellness_vo', 'fashion_apparel_vo'] : ['beauty_wellness_vo'],
        ),
      };
    }
    case 'tech_gadget': {
      const isBeautyDevice =
        /\b(gua\s*sha|led\s*mask|facial\s*device|beauty\s*tool|hair\s*dryer|curler|epilator)\b|เครื่องนวดหน้า/i.test(
          haystack,
        );
      return {
        primary: 'home_lifestyle_vo',
        allowed: new Set<VoiceoverStyleCategoryId>(
          isBeautyDevice ? ['home_lifestyle_vo', 'beauty_wellness_vo'] : ['home_lifestyle_vo'],
        ),
      };
    }
    case 'home_kitchen': {
      const isBathCare = /\b(body\s*wash|shower|soap|bath\s*bomb)\b|สบู่|ครีมอาบน้ำ/i.test(haystack);
      return {
        primary: 'home_lifestyle_vo',
        allowed: new Set<VoiceoverStyleCategoryId>(
          isBathCare ? ['home_lifestyle_vo', 'beauty_wellness_vo'] : ['home_lifestyle_vo'],
        ),
      };
    }
    case 'pet_care':
      return {
        primary: 'home_lifestyle_vo',
        allowed: new Set<VoiceoverStyleCategoryId>(['home_lifestyle_vo']),
      };
    case 'food_beverage': {
      const isDrink =
        /\b(coffee|tea|matcha|latte|drink|beverage|juice|soda|cocoa|milk\s*tea)\b|กาแฟ|มัทฉะ|ชาเขียว|ชานม|ชาไทย|เครื่องดื่ม/i.test(
          haystack,
        );
      const isWellnessDrink =
        /\b(protein|whey|collagen|fiber|detox|vitamin|probiotic|electrolyte|healthy)\b|คอลลาเจน|ไฟเบอร์|วิตามิน|โปรตีน/i.test(
          haystack,
        );
      const allowed = new Set<VoiceoverStyleCategoryId>();
      if (isDrink) allowed.add('home_lifestyle_vo');
      if (isWellnessDrink) allowed.add('beauty_wellness_vo');
      return {
        primary: isDrink ? 'home_lifestyle_vo' : isWellnessDrink ? 'beauty_wellness_vo' : null,
        allowed,
      };
    }
    case 'general_product':
    default:
      return {
        primary: null,
        allowed: new Set<VoiceoverStyleCategoryId>(),
      };
  }
}

const STOPWORDS = new Set([
  'with',
  'from',
  'pack',
  'this',
  'that',
  'your',
  'best',
  'good',
  'high',
  'item',
  'product',
  'style',
  'size',
  'free',
  'plus',
  'mini',
  'super',
  'very',
  'more',
  'type',
  'color',
  'quality',
  'original',
  'official',
  'ready',
  'stock',
  'thai',
  'thailand',
  'shop',
]);

function extractMeaningfulProductTokens(haystack: string): string[] {
  return Array.from(
    new Set(
      haystack
        .split(/[^a-z0-9]+/)
        .filter((token) => token.length >= 4 && !STOPWORDS.has(token)),
    ),
  );
}

function deterministicTieBreaker(seed: string): number {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash) % 3;
}

export interface ScoredVoiceoverStyleCandidate {
  style: VoiceoverScriptStyle;
  score: number;
  hasExactNicheHit: boolean;
  hasStrictMismatch: boolean;
}

export function scoreVoiceoverStylesForProduct(
  product: ProductItem,
  styles: VoiceoverScriptStyle[],
): {
  focus: ProductPromptFocusMeta;
  primarySpecialty: VoiceoverStyleCategoryId | null;
  scored: ScoredVoiceoverStyleCandidate[];
} {
  const focus = detectProductPromptFocus(product);
  const haystack = buildProductVoiceoverHaystack(product);
  const productTokens = extractMeaningfulProductTokens(haystack);
  const specialtyPolicy = getAllowedSpecialtyCategories(focus.subtype, haystack);
  const priceThb =
    typeof product.priceThb === 'number' && Number.isFinite(product.priceThb)
      ? product.priceThb
      : null;

  // Precompute which micro-niches match the product once (O(rules))
  const matchedProductNiches = new Set<string>();
  for (const rule of MICRO_NICHE_RULES) {
    if (rule.productPattern.test(haystack)) {
      matchedProductNiches.add(rule.id);
    }
  }

  const scored = styles.map((style) => {
    const styleSignature = `${style.id} ${style.name}`;
    const styleSearchText = `${style.id} ${style.name} ${style.descMy} ${style.aiDirectionHint}`.toLowerCase();

    // 1. Domain specialty category gate: never recommend an unrelated domain category
    if (
      SPECIALTY_CATEGORIES.has(style.category) &&
      !specialtyPolicy.allowed.has(style.category)
    ) {
      return { style, score: -120, hasExactNicheHit: false, hasStrictMismatch: true };
    }

    let score = 0;
    let hasExactNicheHit = false;
    let hasStrictMismatch = false;

    // 2. Micro-niche topic matching & strict mismatch guards
    for (const rule of MICRO_NICHE_RULES) {
      if (!rule.stylePattern.test(styleSignature)) continue;
      if (matchedProductNiches.has(rule.id)) {
        score += rule.matchBoost;
        hasExactNicheHit = true;
      } else if (rule.strictMismatchPenalty) {
        score -= rule.strictMismatchPenalty;
        hasStrictMismatch = true;
      }
    }

    // 3. Subtype primary vs secondary affinity (no distorted length bonus for secondary slots)
    const subtypeIdx = style.bestForSubtypes.indexOf(focus.subtype);
    if (subtypeIdx === 0) {
      const purityBonus =
        !hasStrictMismatch && style.bestForSubtypes.length === 1
          ? 12
          : !hasStrictMismatch && style.bestForSubtypes.length === 2
            ? 6
            : 0;
      score += 42 + purityBonus;
    } else if (subtypeIdx === 1) {
      score += 22;
    } else if (subtypeIdx === 2) {
      score += 10;
    } else if (subtypeIdx >= 3) {
      score += 5;
    } else if (style.bestForSubtypes[0] === 'general_product') {
      score += focus.subtype === 'general_product' ? 40 : 18;
    } else if (style.bestForSubtypes.includes('general_product') && !hasStrictMismatch) {
      score += focus.subtype === 'general_product' ? 24 : 8;
    }

    // 4. Primary specialty category affinity boost
    if (specialtyPolicy.primary && style.category === specialtyPolicy.primary && !hasStrictMismatch) {
      score += 8;
    }

    // 5. Price-tier awareness
    if (priceThb !== null && !hasStrictMismatch) {
      const isBudgetStyle = /under_budget|budget|steal|price_value|coffee_price|cost_per_day|dupe/i.test(
        styleSignature,
      );
      const isLuxuryStyle = /luxury|boutique|editorial|quiet_luxury|vanity_luxury|flagship/i.test(
        styleSignature,
      );
      if (priceThb <= 220 && isBudgetStyle) {
        score += 6;
      } else if (priceThb >= 650 && isLuxuryStyle) {
        score += 7;
      } else if (priceThb >= 650 && /under_budget|coffee_price/i.test(styleSignature)) {
        score -= 12;
      }
    }

    // 6. Direct token overlap between product title/tags and style copy (capped)
    if (!hasStrictMismatch && productTokens.length > 0) {
      let tokenHits = 0;
      for (const token of productTokens) {
        if (styleSearchText.includes(token)) {
          tokenHits += 1;
          if (tokenHits >= 3) break;
        }
      }
      score += tokenHits * 4;
    }

    // 7. Gentle deterministic tie-breaker per product so similar products still feel fresh
    score += deterministicTieBreaker(`${product.id}:${style.id}`);

    return { style, score, hasExactNicheHit, hasStrictMismatch };
  });

  scored.sort(
    (a, b) =>
      b.score - a.score ||
      Number(b.hasExactNicheHit) - Number(a.hasExactNicheHit) ||
      a.style.number - b.style.number,
  );

  return {
    focus,
    primarySpecialty: specialtyPolicy.primary,
    scored,
  };
}

export function recommendVoiceoverStylesForProduct(
  product: ProductItem,
  styles: VoiceoverScriptStyle[],
  getCategoryMeta: (categoryId: VoiceoverStyleCategoryId) => VoiceoverStyleCategoryMeta,
  limit = 6,
): ProductVoiceoverStyleSuggestion[] {
  const { focus, primarySpecialty, scored } = scoreVoiceoverStylesForProduct(product, styles);
  const specialtyPolicy = { primary: primarySpecialty };

  const eligible = scored.filter((item) => item.score >= 12);
  const pool = eligible.length >= limit ? eligible : scored.filter((item) => item.score > -20);

  const picked: ProductVoiceoverStyleSuggestion[] = [];
  const usedIds = new Set<VoiceoverStyleId>();
  const categoryUsage = new Map<VoiceoverStyleCategoryId, number>();

  const pushItem = (item: (typeof scored)[number]) => {
    usedIds.add(item.style.id);
    categoryUsage.set(item.style.category, (categoryUsage.get(item.style.category) ?? 0) + 1);
    picked.push({
      style: item.style,
      categoryMeta: getCategoryMeta(item.style.category),
      focus,
    });
  };

  // Pass 1: Prioritize top exact micro-niche matches (up to 2 from the primary specialty category,
  // 1 from any other category) so exact product matches always appear immediately.
  for (const item of pool) {
    if (picked.length >= limit) break;
    if (!item.hasExactNicheHit) continue;
    const count = categoryUsage.get(item.style.category) ?? 0;
    const maxForCategory = item.style.category === specialtyPolicy.primary ? 2 : 1;
    if (count < maxForCategory) {
      pushItem(item);
    }
  }

  // Pass 2: Diversify across remaining categories with highest-scoring relevant styles.
  for (const item of pool) {
    if (picked.length >= limit) break;
    if (usedIds.has(item.style.id)) continue;
    const count = categoryUsage.get(item.style.category) ?? 0;
    if (count === 0) {
      pushItem(item);
    }
  }

  // Pass 3: Fill any remaining slots with highest-scoring eligible styles.
  for (const item of pool) {
    if (picked.length >= limit) break;
    if (usedIds.has(item.style.id)) continue;
    pushItem(item);
  }

  return picked;
}
