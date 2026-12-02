import type {
  ProductCategoryKey,
  PromptGenerationContext,
  PromptProductProfile,
} from './promptStyleLibrary';

export type AnimationStopmotionPromptStyleId =
  | 'anim_claymation_pastel_set'
  | 'anim_needle_felt_wool_world'
  | 'anim_knitted_yarn_stopmotion'
  | 'anim_playdough_color_morph'
  | 'anim_plushie_pillow_fort'
  | 'anim_wooden_peg_doll_stage'
  | 'anim_ceramic_miniature_stopmo'
  | 'anim_crochet_garden_bloom'
  | 'anim_corkboard_pin_stopmo'
  | 'anim_button_bead_mosaic_anim'
  | 'anim_popup_storybook_open'
  | 'anim_layered_papercut_lightbox'
  | 'anim_flipbook_sketch_reveal'
  | 'anim_chalkboard_doodle_alive'
  | 'anim_scrapbook_collage_motion'
  | 'anim_cardboard_diorama_craft'
  | 'anim_sticky_note_wave_anim'
  | 'anim_comic_panel_halftone'
  | 'anim_watercolor_sketch_bloom'
  | 'anim_origami_crane_flock'
  | 'anim_interlocking_brick_build'
  | 'anim_blindbox_vinyl_display'
  | 'anim_isometric_pastel_room'
  | 'anim_capsule_gachapon_pop'
  | 'anim_dollhouse_mini_boutique'
  | 'anim_toy_train_tabletop'
  | 'anim_claw_machine_prize_drop'
  | 'anim_rube_goldberg_marbles'
  | 'anim_snowglobe_toy_village'
  | 'anim_action_figure_blister_stage'
  | 'anim_ghibli_painterly_meadow'
  | 'anim_shinkai_twilight_sky'
  | 'anim_3d_pixar_warm_workshop'
  | 'anim_chibi_pastel_cloud_land'
  | 'anim_anime_speedline_hero'
  | 'anim_cel_shaded_pop_studio'
  | 'anim_retro_rubberhose_cartoon'
  | 'anim_cyber_anime_mecha_bay'
  | 'anim_kawaii_bento_kitchen'
  | 'anim_storybook_night_lighthouse'
  | 'anim_voxel_cube_world'
  | 'anim_pixel_art_arcade_stage'
  | 'anim_balloon_animal_carnival'
  | 'anim_domino_cascade_reveal'
  | 'anim_pinball_neon_arena'
  | 'anim_windmill_paper_garden'
  | 'anim_music_box_ballet_stage'
  | 'anim_marionette_puppet_theater'
  | 'anim_bouncy_jelly_3d_world'
  | 'anim_stopmotion_grand_parade';

export interface AnimationStopmotionReadyMadePromptStyle {
  id: AnimationStopmotionPromptStyleId;
  number: number;
  name: string;
  descMy: string;
  styleCategory: 'animation_stopmotion';
  bestForCategories: ProductCategoryKey[];
  bestForProfiles: PromptProductProfile[];
  bestForLabelMy: string;
  bestForLabelEn: string;
  buildPrompt: (context: PromptGenerationContext) => string;
}

export const ANIMATION_STOPMOTION_READY_MADE_PROMPT_STYLES: AnimationStopmotionReadyMadePromptStyle[] = [
  // 801–810: Claymation, Felt & Tactile Stop-Motion Craft
  {
    id: 'anim_claymation_pastel_set',
    number: 801,
    name: 'Handmade Claymation Studio',
    descMy: 'ရွှံ့စေးရုပ်ကလေးများနှင့် လက်လုပ် Stop-Motion စတူဒီယို မြင်ကွင်း',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['beauty', 'home', 'pet', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'home_kitchen', 'pet_care'],
    bestForLabelMy: 'Cute Skincare/Makeup၊ Snack/Drink၊ Pet Item နှင့် Creative TikTok Ad များ',
    bestForLabelEn: 'Playful Skincare, Snacks, Pet Goods & Tactile TikTok Ads',
    buildPrompt: () =>
      `Create a charming tactile stop-motion claymation commercial where handcrafted pastel polymer-clay clouds, tiny sculpted props, and playful clay sparkles animate smoothly at 12fps around the exact photorealistic product from the reference image on a miniature clay studio plinth, keeping the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'anim_needle_felt_wool_world',
    number: 802,
    name: 'Cozy Needle-Felt Wool World',
    descMy: 'သိုးမွှေးထိုးအရုပ်ကမ္ဘာနှင့် နူးညံ့နွေးထွေးသော Stop-Motion မြင်ကွင်း',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['beauty', 'home', 'pet', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'pet_care', 'fashion_apparel'],
    bestForLabelMy: 'Winter Cream/Balm၊ Cozy Home Decor၊ Pet Care နှင့် Soft Fashion များ',
    bestForLabelEn: 'Winter Balms, Cozy Home Goods, Pet Products & Knit Fashion',
    buildPrompt: () =>
      `Showcase the exact real product from the reference image nestled inside a handcrafted needle-felted merino-wool miniature meadow where fuzzy pastel wool hills, miniature felted trees, and soft fluffy clouds bob gently in cozy stop-motion warmth, keeping the original product design, logo, colors, and packaging completely crisp and unchanged.`,
  },
  {
    id: 'anim_knitted_yarn_stopmotion',
    number: 803,
    name: 'Knitted Yarn Unravel Animation',
    descMy: 'ချည်ထိုးလုံးလေးများ ဖြေထွက်ပုံဖော်သော Stop-Motion ဖန်တီးမှု',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['fashion', 'home', 'beauty', 'pet'],
    bestForProfiles: ['fashion_apparel', 'home_kitchen', 'skincare_beauty', 'pet_care'],
    bestForLabelMy: 'အနွေးထည်/ဖက်ရှင်၊ ချည်သားအိမ်သုံးပစ္စည်း၊ Hand Cream နှင့် Gift Item များ',
    bestForLabelEn: 'Knitwear, Home Textiles, Hand Creams & Cozy Gift Sets',
    buildPrompt: () =>
      `Create a clever stop-motion animation where colorful skeins of soft chunky yarn unspool and weave themselves rapidly across a sunlit tabletop to build a neat knitted coaster frame around the exact product from the reference image, keeping the original product design, logo, colors, and packaging completely sharp, photorealistic, and unchanged.`,
  },
  {
    id: 'anim_playdough_color_morph',
    number: 804,
    name: 'Sculpted Play-Clay Morph Stage',
    descMy: 'ရောင်စုံရွှံ့စေးလှိုင်းများ ပုံဖော်လှုပ်ရှားသော Stop-Motion စင်မြင့်',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['beauty', 'wellness', 'fashion', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'fashion_apparel', 'electronics_gadget'],
    bestForLabelMy: 'Colorful Cosmetics၊ Vitamin Gummy/Drink၊ Phone Case နှင့် Youth Brand များ',
    bestForLabelEn: 'Bold Cosmetics, Gummies & Drinks, Phone Cases & Gen-Z Brands',
    buildPrompt: () =>
      `Present an energetic stop-motion sculpture reveal where bright pastel modeling-clay ribbons squeeze, curl, and morph rhythmically into sculptural geometric arches framing the exact product from the reference image under crisp studio lighting, preserving the original product design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'anim_plushie_pillow_fort',
    number: 805,
    name: 'Soft Plushie Toy Kingdom',
    descMy: 'ချစ်စရာ အရုပ်ပျော့ကလေးများ ဝန်းရံထားသော 3D Toy ကမ္ဘာ',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['beauty', 'home', 'pet', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'pet_care', 'home_kitchen', 'fashion_apparel'],
    bestForLabelMy: 'Sleep Mask/Bedding၊ Cute Skincare၊ Pet Toy/Bed နှင့် Kawaii Gift များ',
    bestForLabelEn: 'Sleep Care, Cute Beauty, Pet Beds & Kawaii Lifestyle Gifts',
    buildPrompt: () =>
      `Showcase the exact product from the reference image resting proudly atop a soft pastel velvet cushion throne surrounded by cute bouncing animated plush stars, miniature pillow clouds, and velvety stuffed-toy accents in dreamy softbox light, keeping the original product design, logo, colors, and packaging completely photorealistic and unchanged.`,
  },
  {
    id: 'anim_wooden_peg_doll_stage',
    number: 806,
    name: 'Handcrafted Wooden Toy Theater',
    descMy: 'သစ်သားအရုပ်လေးများနှင့် နွေးထွေးသော Scandi ပြဇာတ်စင်မြင့်',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['home', 'beauty', 'wellness', 'pet'],
    bestForProfiles: ['home_kitchen', 'skincare_beauty', 'wellness_supplement', 'pet_care'],
    bestForLabelMy: 'Organic/Baby Skincare၊ Eco-Friendly Home၊ Natural Supplement နှင့် Wooden Decor များ',
    bestForLabelEn: 'Baby & Organic Care, Eco Home Goods & Artisanal Wellness',
    buildPrompt: () =>
      `Present the exact product from the reference image on a charming Scandinavian beechwood miniature theater stage where painted wooden blocks, tiny carved trees, and wooden toy clouds slide into place in crisp stop-motion cadence under warm morning light, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'anim_ceramic_miniature_stopmo',
    number: 807,
    name: 'Glazed Ceramic Stop-Motion',
    descMy: 'ကြွေထည်အသေးစားလေးများ တဆင့်ချင်း လှုပ်ရှားပြသသော Stop-Motion',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['home', 'beauty', 'wellness'],
    bestForProfiles: ['home_kitchen', 'skincare_beauty', 'beverage_food', 'fragrance_jewelry'],
    bestForLabelMy: 'Matcha/Coffee/Tea၊ Ceramic Decor၊ Clean Skincare နှင့် Aroma Diffuser များ',
    bestForLabelEn: 'Artisan Coffee & Tea, Home Ceramics, Clean Skincare & Scents',
    buildPrompt: () =>
      `Create a refined artisan stop-motion spot where tiny speckled pastel glazed-ceramic vases, miniature cups, and sculpted porcelain pebbles hop smoothly into symmetrical arrangement around the exact product from the reference image on a warm linen tabletop, preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'anim_crochet_garden_bloom',
    number: 808,
    name: 'Crochet Flower Bloom Stop-Motion',
    descMy: 'ဇာထိုးပန်းပွင့်လေးများ တစ်ပွင့်ချင်း ဖူးပွင့်လာသော Stop-Motion',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Floral Skincare/Perfume၊ Handmade Fashion/Bag၊ Spring Gift နှင့် Cozy Decor များ',
    bestForLabelEn: 'Floral Beauty, Boutique Bags, Spring Gifts & Cozy Home Goods',
    buildPrompt: () =>
      `Showcase the exact product from the reference image centered in an adorable stop-motion crochet garden where handcrafted pastel yarn daisies, knitted tulips, and crocheted green vines sprout and unfurl frame by frame in bright sunlit studio glow, keeping the original product design, logo, colors, and packaging completely crisp and unchanged.`,
  },
  {
    id: 'anim_corkboard_pin_stopmo',
    number: 809,
    name: 'Stop-Motion Desk Prop Dance',
    descMy: 'စားပွဲပေါ်မှ ပစ္စည်းလေးများ စည်းချက်ကျကျ ခုန်ပေါက်လှုပ်ရှားမှု',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['gadget', 'beauty', 'home', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'beverage_food', 'home_kitchen'],
    bestForLabelMy: 'Everyday Essentials၊ Stationery/Gadget၊ Lip/Skincare နှင့် Viral Social Ad များ',
    bestForLabelEn: 'Everyday Essentials, Desk Tech, Beauty Staples & Social Ads',
    buildPrompt: () =>
      `Produce a snappy, satisfying overhead stop-motion tabletop dance where vibrant minimalist geometric props, pastel accents, and crisp paper stars slide and spin in rhythmic frame-by-frame choreography around the exact product from the reference image centered cleanly on a matte studio desk, preserving its original design, logo, colors, and packaging unchanged.`,
  },
  {
    id: 'anim_button_bead_mosaic_anim',
    number: 810,
    name: 'Animated Bead & Button Mosaic',
    descMy: 'ပုတီးစေ့နှင့် ကြယ်သီးရောင်စုံများ အလိုအလျောက် စီတန်းပုံဖော်မှု',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['fashion', 'beauty', 'home', 'pet'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'fragrance_jewelry', 'pet_care'],
    bestForLabelMy: 'Jewelry/Accessory၊ Nail/Makeup၊ Fashion Item နှင့် Colorful Craft Brand များ',
    bestForLabelEn: 'Jewelry, Color Cosmetics, Fashion Accessories & Playful Goods',
    buildPrompt: () =>
      `Create a mesmerizing overhead stop-motion animation where hundreds of glossy pearl beads, pastel buttons, and colorful glass gems march rapidly into concentric sunburst patterns framing the exact product from the reference image on a crisp ivory surface, keeping the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },

  // 811–820: Paper Craft, Pop-Up Books & 2D/3D Mixed Illustration
  {
    id: 'anim_popup_storybook_open',
    number: 811,
    name: '3D Pop-Up Storybook Unfold',
    descMy: '3D ပုံပြင်စာအုပ်ကြီး ဖွင့်လိုက်ပြီး စက္ကူကမ္ဘာ ကြွတက်လာမှု',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['beauty', 'home', 'fashion', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'home_kitchen', 'beverage_food'],
    bestForLabelMy: 'Gift Box၊ Perfume၊ Skincare Collection၊ Tea/Chocolate နှင့် Storytelling Ad များ',
    bestForLabelEn: 'Gift Sets, Perfume, Storytelling Beauty & Artisanal Treats',
    buildPrompt: () =>
      `Create a magical commercial where an illustrated linen-bound hardcover storybook opens smoothly on a sunlit wooden table, unfolding intricate layered 3D pop-up paper castles, botanicals, and golden clouds that rise gracefully around the exact photorealistic product from the reference image standing hero-lit at the center, keeping its original design, logo, colors, and packaging unchanged.`,
  },
  {
    id: 'anim_layered_papercut_lightbox',
    number: 812,
    name: 'Layered Paper-Cut Shadowbox',
    descMy: 'အလွှာလိုက် စက္ကူညှပ်အလင်းသေတ္တာ 3D မြင်ကွင်း',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['beauty', 'home', 'wellness', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'Botanical Skincare၊ Aroma Candle၊ Herbal Tea နှင့် Premium Paper-Art Campaign များ',
    bestForLabelEn: 'Botanical Skincare, Candles, Herbal Tea & Artistic Gift Campaigns',
    buildPrompt: () =>
      `Showcase the exact product from the reference image framed inside an illuminated multi-layered paper-cut shadowbox diorama with softly glowing backlit paper mountains, delicate cut-out foliage, and subtle drifting parallax depth, keeping the original product design, logo, colors, and packaging completely crisp and unchanged.`,
  },
  {
    id: 'anim_flipbook_sketch_reveal',
    number: 813,
    name: 'Animated Flipbook Page Flip',
    descMy: 'လက်ဆွဲပုံကြမ်း စာမျက်နှာလှန် Flipbook Animation ဖန်တီးမှု',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'home'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'electronics_gadget', 'home_kitchen'],
    bestForLabelMy: 'Designer Fashion/Sneaker၊ Beauty Launch၊ Creative Gadget နှင့် Concept Brand များ',
    bestForLabelEn: 'Designer Fashion, Beauty Launches, Creative Tech & Concept Goods',
    buildPrompt: () =>
      `Produce a charming mixed-media animation where rapid hand-drawn pencil flipbook pages riffle smoothly across an artist desk, animating playful ink sparkles and motion lines that seamlessly frame the exact real-world product from the reference image standing crisp and three-dimensional on the open page, keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'anim_chalkboard_doodle_alive',
    number: 814,
    name: 'Living Chalkboard Doodle Stage',
    descMy: 'ကျောက်သင်ပုန်း မြေဖြူပုံဆွဲလေးများ အသက်ဝင်လှုပ်ရှားမှု',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['wellness', 'home', 'beauty', 'gadget'],
    bestForProfiles: ['beverage_food', 'wellness_supplement', 'home_kitchen', 'skincare_beauty'],
    bestForLabelMy: 'Coffee/Matcha/Snack၊ Supplement၊ Clean Skincare နှင့် Back-to-School/Office Item များ',
    bestForLabelEn: 'Coffee & Snacks, Supplements, Clean Beauty & Study Essentials',
    buildPrompt: () =>
      `Present the exact real product from the reference image resting on a dark matte slate surface while crisp white and pastel hand-drawn chalk doodle arrows, sparkling bursts, botanical leaves, and playful starburst halos animate energetically across the chalkboard backdrop behind it, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'anim_scrapbook_collage_motion',
    number: 815,
    name: 'Kinetic Paper Collage Stop-Motion',
    descMy: 'စက္ကူဖြတ်ညှပ် Collage လေးများ သွက်လက်စွာ ရွေ့လျားသော ဖန်တီးမှု',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'electronics_gadget', 'beverage_food'],
    bestForLabelMy: 'Gen-Z Fashion၊ Trendy Lip/Blush၊ Editorial TikTok Ad နှင့် Creative Drop များ',
    bestForLabelEn: 'Gen-Z Fashion, Trendy Makeup, Editorial Zine Ads & Creative Drops',
    buildPrompt: () =>
      `Create a punchy editorial paper-collage stop-motion animation where torn magazine paper strips, textured kraft cutouts, pastel stickers, and rhythmic geometric paper shapes pop and shift dynamically behind the exact photorealistic product from the reference image, preserving its original design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'anim_cardboard_diorama_craft',
    number: 816,
    name: 'DIY Cardboard Miniature Stage',
    descMy: 'ကတ်ထူစက္ကူ လက်လုပ်မြို့ငယ်လေးနှင့် Stop-Motion စင်မြင့်',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['home', 'pet', 'gadget', 'wellness'],
    bestForProfiles: ['home_kitchen', 'pet_care', 'electronics_gadget', 'beverage_food'],
    bestForLabelMy: 'Eco-Friendly Product၊ Pet Toy/Food၊ Delivery Brand နှင့် Indie Craft များ',
    bestForLabelEn: 'Eco-Friendly Goods, Pet Brands, Indie Coffee & Smart Delivery Ads',
    buildPrompt: () =>
      `Showcase the exact product from the reference image featured as the hero centerpiece inside an imaginative handcrafted corrugated-cardboard miniature town with tiny paper lampposts, cut-out clouds suspended on thin threads, and warm stop-motion stage lighting, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'anim_sticky_note_wave_anim',
    number: 817,
    name: 'Post-It Note Stop-Motion Wave',
    descMy: 'ရောင်စုံ Sticky Note စက္ကူလေးများ လှိုင်းလိုရွေ့လျားမှု',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['gadget', 'home', 'beauty', 'fashion'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'skincare_beauty', 'fashion_apparel'],
    bestForLabelMy: 'Desk/Office Gadget၊ Productivity Tool၊ Bright Skincare နှင့် Viral Loop Ad များ',
    bestForLabelEn: 'Desk Tech, Productivity Gear, Vibrant Beauty & Viral Loop Ads',
    buildPrompt: () =>
      `Create a playful high-energy stop-motion animation where bright neon and pastel square sticky notes cascade like a colorful pixel wave across a clean studio wall and tabletop to frame the exact product from the reference image in sharp studio focus, keeping its original design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'anim_comic_panel_halftone',
    number: 818,
    name: 'Pop-Art Comic Strip Action',
    descMy: 'ကာတွန်းစာအုပ် အကွက်များနှင့် Pop-Art Action စတိုင်',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['fashion', 'gadget', 'beauty', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'electronics_gadget', 'beverage_food', 'skincare_beauty'],
    bestForLabelMy: 'Streetwear/Sneaker၊ Gaming Gadget၊ Bold Snack/Drink နှင့် Pop-Art Cosmetic များ',
    bestForLabelEn: 'Streetwear, Gaming Gear, Bold Snacks & Pop-Art Cosmetics',
    buildPrompt: () =>
      `Present a vibrant mixed-media pop-art comic animation where bold halftone dot bursts, crisp graphic comic speed panels, and animated color-block starbursts explode dynamically behind the exact photorealistic product from the reference image on a glossy studio podium, keeping its original design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'anim_watercolor_sketch_bloom',
    number: 819,
    name: 'Animated Watercolor Sketchbook',
    descMy: 'ရေဆေးပန်းချီစာအုပ်ထဲမှ အရောင်များ စီးဆင်းအသက်ဝင်မှု',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Botanical Skincare၊ Floral Perfume၊ Pastel Fashion နှင့် Artisan Tea များ',
    bestForLabelEn: 'Botanical Beauty, Floral Perfumes, Soft Fashion & Artisan Tea',
    buildPrompt: () =>
      `Showcase the exact real product from the reference image resting on textured cold-press watercolor paper as animated translucent washes of pastel rose, sage, and sunlit gold pigment bloom organically outward into hand-painted botanical motifs around it, keeping the original product design, logo, colors, and packaging completely crisp and unchanged.`,
  },
  {
    id: 'anim_origami_crane_flock',
    number: 820,
    name: 'Stop-Motion Origami Flock',
    descMy: 'စက္ကူခေါက်ကြိုးကြာငှက်လေးများ တဆင့်ချင်း ခေါက်ပျံသန်းမှု',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['beauty', 'home', 'fashion', 'wellness'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'J-Beauty Skincare၊ Minimalist Perfume၊ Luxury Gift နှင့် Zen Home Product များ',
    bestForLabelEn: 'J-Beauty, Minimalist Perfumes, Luxury Gifts & Zen Home Goods',
    buildPrompt: () =>
      `Create a graceful stop-motion paper-art sequence where crisp ivory and gold-foil Japanese origami cranes fold themselves step by step and lift gently into circling flight around the exact product from the reference image resting on a clean architectural paper plinth, preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },

  // 821–830: Toy Bricks, Blind-Box Vinyl & Miniature Diorama Worlds
  {
    id: 'anim_interlocking_brick_build',
    number: 821,
    name: 'Toy Brick Stop-Motion Build',
    descMy: 'အရုပ်ဘလောက်တုံးလေးများ အလိုအလျောက် တည်ဆောက်ပေါ်ထွက်မှု',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['gadget', 'fashion', 'home', 'pet'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'home_kitchen', 'pet_care'],
    bestForLabelMy: 'Tech Gadget၊ Colorful Sneaker/Bag၊ Smart Home နှင့် Fun Gift Item များ',
    bestForLabelEn: 'Tech Gadgets, Colorful Sneakers, Smart Home & Fun Gifts',
    buildPrompt: () =>
      `Create a wildly satisfying stop-motion animation where colorful glossy interlocking plastic toy bricks snap rapidly together piece by piece to assemble a sleek tiered display stage beneath the exact photorealistic product from the reference image under bright studio lighting, keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'anim_blindbox_vinyl_display',
    number: 822,
    name: 'Designer Blind-Box Toy Showcase',
    descMy: 'Blind-Box Vinyl အရုပ်စုဆောင်းမှု 3D စင်မြင့်ပုံစံ',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Cute Beauty/Lip Tint၊ Collectible Accessory၊ Earbuds နှင့် Trendy Toy-Style Drop များ',
    bestForLabelEn: 'Cute Cosmetics, Earbuds, Accessories & Collector-Style Drops',
    buildPrompt: () =>
      `Showcase the exact product from the reference image presented like a rare designer blind-box vinyl collectible inside a softly lit pastel acrylic display dome accented with cute glossy 3D miniature stars, pastel clouds, and playful turntable rotation, keeping the original product design, logo, colors, and packaging completely authentic and unchanged.`,
  },
  {
    id: 'anim_isometric_pastel_room',
    number: 823,
    name: 'Isometric 3D Pastel Cube Room',
    descMy: 'ချစ်စရာ 3D Isometric အခန်းငယ်လေးထဲက Hero ပြသမှု',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['home', 'beauty', 'gadget', 'pet'],
    bestForProfiles: ['home_kitchen', 'skincare_beauty', 'electronics_gadget', 'pet_care'],
    bestForLabelMy: 'Home Appliance/Decor၊ Skincare Vanity၊ Desk Tech နှင့် Cozy Lifestyle Item များ',
    bestForLabelEn: 'Home Decor, Vanity Skincare, Desk Tech & Cozy Miniature Worlds',
    buildPrompt: () =>
      `Present the exact photorealistic product from the reference image as the centerpiece inside a charming stylized 3D isometric cutaway pastel room floating on a clean cream background with tiny stylized furniture, potted plants, and soft Pixar-like global illumination, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'anim_capsule_gachapon_pop',
    number: 824,
    name: 'Japanese Gachapon Capsule Pop',
    descMy: 'ဂျပန် Gachapon အရုပ်ဘောလုံးစက်မှ ပွင့်ထွက်လာသောပုံစံ',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'pet'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'fashion_apparel', 'pet_care'],
    bestForLabelMy: 'Mini Skincare/Lip Balm၊ Earbuds/Charm၊ Keychain နှင့် Cute Impulse Buy များ',
    bestForLabelEn: 'Mini Beauty, Earbuds, Accessories & Cute Impulse-Buy Products',
    buildPrompt: () =>
      `Create a joyful 3D animation where a translucent pastel Japanese gachapon toy capsule rolls cheerfully down a glossy chute and pops open cleanly with cute confetti sparkles to reveal the exact photorealistic product from the reference image gleaming inside, keeping its original design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'anim_dollhouse_mini_boutique',
    number: 825,
    name: 'Miniature Dollhouse Boutique',
    descMy: 'အရုပ်အိမ်ငယ်လေးထဲက ချစ်စရာ Boutique ဆိုင်ခန်းမြင်ကွင်း',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['beauty', 'fashion', 'home'],
    bestForProfiles: ['skincare_beauty', 'fragrance_jewelry', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Lipstick/Perfume၊ Fashion Bag/Jewelry၊ Boutique Skincare နှင့် Gift Set များ',
    bestForLabelEn: 'Lipsticks, Perfumes, Mini Bags, Jewelry & Boutique Gift Sets',
    buildPrompt: () =>
      `Showcase the exact product from the reference image displayed prominently in the center window of an enchanting handcrafted miniature pastel-pink Parisian dollhouse boutique with glowing tiny brass sconces, miniature awnings, and smooth slow-motion camera dolly-in, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'anim_toy_train_tabletop',
    number: 826,
    name: 'Miniature Toy Train Delivery',
    descMy: 'အရုပ်မီးရထားလေးဖြင့် Product သယ်ဆောင်ဝင်ရောက်လာမှု',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['home', 'wellness', 'beauty', 'pet'],
    bestForProfiles: ['beverage_food', 'home_kitchen', 'skincare_beauty', 'pet_care'],
    bestForLabelMy: 'Holiday Gift၊ Coffee/Snack၊ Pet Treat၊ Skincare Set နှင့် Fun Delivery Ad များ',
    bestForLabelEn: 'Holiday Gifts, Treats, Skincare Sets & Playful Delivery Ads',
    buildPrompt: () =>
      `Create a delightful miniature stop-motion commercial where a charming vintage painted-wood toy steam train puffs tiny cotton-wool clouds along a curved tabletop railway track and glides smoothly into hero close-up carrying the exact photorealistic product from the reference image on its flatbed car, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'anim_claw_machine_prize_drop',
    number: 827,
    name: 'Arcade Claw Machine Prize',
    descMy: 'ကစားကွင်း Claw Machine အရုပ်ကောက်စက်ထဲက Prize ပြသမှု',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['beauty', 'gadget', 'fashion', 'pet'],
    bestForProfiles: ['skincare_beauty', 'electronics_gadget', 'fashion_apparel', 'pet_care'],
    bestForLabelMy: 'Viral TikTok Gift၊ Cute Tech/Accessory၊ Makeup Set နှင့် Fun Giveaway Ad များ',
    bestForLabelEn: 'Viral Gifts, Cute Tech, Makeup Sets & Playful Giveaway Ads',
    buildPrompt: () =>
      `Present a playful 3D arcade commercial inside a glowing pastel-neon claw machine cabinet filled with cute glossy pastel toy balls as a sleek chrome claw gently lifts and spotlights the exact photorealistic product from the reference image with celebratory star sparkles, keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'anim_rube_goldberg_marbles',
    number: 828,
    name: 'Miniature Rube Goldberg Track',
    descMy: 'ဖန်ဂေါ်လီလုံးလေးများ စက်ဝိုင်းလမ်းကြောင်းဖြင့် လှည့်ပတ်ပြသမှု',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['gadget', 'home', 'wellness', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'home_kitchen', 'beverage_food', 'skincare_beauty'],
    bestForLabelMy: 'Smart Gadget၊ Clever Kitchen Tool၊ Precision Skincare နှင့် Satisfying Loop Ad များ',
    bestForLabelEn: 'Smart Gadgets, Clever Home Tools & Satisfying Kinetic Loop Ads',
    buildPrompt: () =>
      `Create a hypnotic 3D kinetic toy-track showcase where glossy pastel glass marbles roll smoothly down sculptural wooden ramps, chime tiny brass bells, and trigger a soft spotlight ring illuminating the exact photorealistic product from the reference image at the center podium, preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'anim_snowglobe_toy_village',
    number: 829,
    name: 'Tiny Toy Village Diorama',
    descMy: 'ရောင်စုံအရုပ်ရွာငယ်လေး Diorama အလယ်မှ ထင်ရှားပြသမှု',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['home', 'beauty', 'fashion', 'wellness'],
    bestForProfiles: ['home_kitchen', 'skincare_beauty', 'fragrance_jewelry', 'beverage_food'],
    bestForLabelMy: 'Home Fragrance/Candle၊ Gift Set၊ Storybook Brand နှင့် Seasonal Favorite များ',
    bestForLabelEn: 'Home Candles, Gift Sets, Cozy Brands & Diorama Showcases',
    buildPrompt: () =>
      `Showcase the exact product from the reference image standing heroically in the town square of a tilt-shift miniature handcrafted toy village filled with tiny sunlit European cottages, miniature cobblestone lanes, and softly drifting paper-craft clouds, keeping the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'anim_action_figure_blister_stage',
    number: 830,
    name: 'Collector Toy Packaging Stage',
    descMy: 'Collector Edition အရုပ်ပုံးစင်မြင့်နှင့် 3D Spotlight ပြသမှု',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['gadget', 'fashion', 'beauty', 'pet'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'skincare_beauty', 'pet_care'],
    bestForLabelMy: 'Limited Edition Drop၊ Gaming Gear၊ Streetwear Accessory နှင့် Viral Unboxing များ',
    bestForLabelEn: 'Limited Editions, Gaming Tech, Streetwear & Collector Drops',
    buildPrompt: () =>
      `Present the exact product from the reference image styled like an ultra-coveted limited-edition collector display inside a glossy colorful 3D toy-showroom diorama box with crisp rim spotlights, miniature floating spec stars, and a smooth turntable reveal that keeps the original product design, logo, colors, and packaging completely unchanged.`,
  },

  // 831–840: Anime, Stylized 3D Feature & Cartoon Worlds
  {
    id: 'anim_ghibli_painterly_meadow',
    number: 831,
    name: 'Painterly Anime Hillside Breeze',
    descMy: 'Anime ရုပ်ရှင်စတိုင် စိမ်းလန်းတောင်ကုန်းနှင့် တိမ်ဖြူလွင့်မြင်ကွင်း',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['beauty', 'wellness', 'home', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'wellness_supplement', 'fashion_apparel'],
    bestForLabelMy: 'Organic/Natural Skincare၊ Matcha/Tea၊ Herbal Wellness နှင့် Gentle Lifestyle များ',
    bestForLabelEn: 'Organic Skincare, Matcha & Tea, Natural Wellness & Cozy Goods',
    buildPrompt: () =>
      `Blend the exact photorealistic product from the reference image seamlessly atop a sunlit wooden picnic rail overlooking a lush hand-painted Japanese anime hillside with billowing cumulus clouds, swaying emerald grass, and drifting dandelion seeds in warm golden nostalgia, keeping the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'anim_shinkai_twilight_sky',
    number: 832,
    name: 'Anime Starlit Twilight Sky',
    descMy: 'Anime ညနေခင်း ပန်းရောင်ခရမ်းကောင်းကင်နှင့် ကြယ်ကြွေမြင်ကွင်း',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'electronics_gadget', 'beverage_food'],
    bestForLabelMy: 'Night Serum၊ Romantic Perfume၊ Aesthetic Gadget နှင့် Dreamy Beverage များ',
    bestForLabelEn: 'Night Serums, Dreamy Perfumes, Aesthetic Tech & Specialty Drinks',
    buildPrompt: () =>
      `Showcase the exact product from the reference image perched on a rain-kissed rooftop ledge against a breathtaking Makoto-inspired anime twilight sky glowing with coral-pink sunset clouds, deep sapphire zenith, lens-flare sparkles, and a glowing shooting star streaking overhead, keeping the original product design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'anim_3d_pixar_warm_workshop',
    number: 833,
    name: '3D Animated Toymaker Workshop',
    descMy: '3D ကာတွန်းရုပ်ရှင်စတိုင် နွေးထွေးသော အရုပ်ပြုလုပ်ခန်း',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['home', 'beauty', 'fashion', 'pet'],
    bestForProfiles: ['home_kitchen', 'skincare_beauty', 'fragrance_jewelry', 'pet_care'],
    bestForLabelMy: 'Craft Gift Box၊ Home Decor၊ Holiday Special နှင့် Family-Friendly Product များ',
    bestForLabelEn: 'Craft Gifts, Home Goods, Holiday Specials & Family Favorites',
    buildPrompt: () =>
      `Present the exact photorealistic product from the reference image resting hero-lit on a cozy stylized 3D animated feature-film artisan workbench glowing with warm golden sunbeams, floating dust motes, charming wooden craft shelves, and cinematic depth of field, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'anim_chibi_pastel_cloud_land',
    number: 834,
    name: 'Kawaii Pastel Cloud Kingdom',
    descMy: 'ချစ်စရာ Kawaii တိမ်ဖြူနန်းတော်နှင့် ရွှေကြယ်လေးများ မြင်ကွင်း',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['beauty', 'fashion', 'home', 'pet'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'pet_care', 'home_kitchen'],
    bestForLabelMy: 'Kawaii Lip/Blush၊ Pastel Skincare၊ Cute Accessory နှင့် Sleep/Plush Item များ',
    bestForLabelEn: 'Kawaii Cosmetics, Pastel Skincare, Cute Accessories & Plush Goods',
    buildPrompt: () =>
      `Create an irresistibly cute 3D kawaii sky world where the exact photorealistic product from the reference image floats gently atop a glossy marshmallow-soft pastel cloud surrounded by bobbing baby-pink rainbows, golden 3D toy stars, and shimmering dreamy sparkles, preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'anim_anime_speedline_hero',
    number: 835,
    name: 'Anime Shonen Impact Lines',
    descMy: 'Anime Action အရှိန်လိုင်းများနှင့် စွမ်းအားပြည့် Hero မြင်ကွင်း',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['gadget', 'wellness', 'fashion', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'beverage_food', 'fashion_apparel', 'wellness_supplement'],
    bestForLabelMy: 'Gaming Gear၊ Energy Drink/Protein၊ Streetwear Sneaker နှင့် High-Energy Launch များ',
    bestForLabelEn: 'Gaming Tech, Energy Drinks, Streetwear Sneakers & Action Drops',
    buildPrompt: () =>
      `Deliver a high-voltage anime action-frame reveal where blazing cel-shaded manga speedlines, stylized electric energy arcs, and dynamic impact sparks radiate behind the exact photorealistic product from the reference image bursting cleanly into hero close-up, keeping its original design, logo, colors, and packaging completely crisp and unchanged.`,
  },
  {
    id: 'anim_cel_shaded_pop_studio',
    number: 836,
    name: 'Bold Cel-Shaded 2.5D Studio',
    descMy: '2.5D Cel-Shaded ကာတွန်းအရောင်တောက်တောက် စတူဒီယို',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['fashion', 'beauty', 'gadget', 'wellness'],
    bestForProfiles: ['fashion_apparel', 'skincare_beauty', 'electronics_gadget', 'beverage_food'],
    bestForLabelMy: 'Colorful Streetwear၊ Gen-Z Skincare၊ Headphones နှင့် Vibrant Drink များ',
    bestForLabelEn: 'Colorful Streetwear, Gen-Z Beauty, Headphones & Vibrant Drinks',
    buildPrompt: () =>
      `Showcase the exact photorealistic product from the reference image on a striking 2.5D Spider-Verse style cel-shaded geometric stage with crisp ink-outlined pastel pedestals, playful animated halftone shadows, and smooth kinetic camera rotation, keeping the original product design, logo, colors, and packaging completely authentic and unchanged.`,
  },
  {
    id: 'anim_retro_rubberhose_cartoon',
    number: 837,
    name: '1930s Vintage Cartoon Stage',
    descMy: '၁၉၃၀ ခေတ်ဟောင်း ကာတွန်းပြဇာတ်စင်နှင့် ပျော်ရွှင်ဖွယ်မြင်ကွင်း',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['wellness', 'fashion', 'home', 'pet'],
    bestForProfiles: ['beverage_food', 'fashion_apparel', 'home_kitchen', 'pet_care'],
    bestForLabelMy: 'Craft Soda/Coffee/Snack၊ Vintage Streetwear၊ Pet Treat နှင့် Fun Retro Brand များ',
    bestForLabelEn: 'Craft Coffee & Snacks, Retro Apparel, Pet Treats & Playful Brands',
    buildPrompt: () =>
      `Present the exact real product from the reference image spotlighted on a cheerful 1930s vintage rubber-hose cartoon theater backdrop with bouncy hand-inked sunburst rays, whimsical musical notes, and classic warm cream film charm dancing rhythmically behind it, keeping the original product design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'anim_cyber_anime_mecha_bay',
    number: 838,
    name: 'Anime Mecha Hangar Bay',
    descMy: 'Anime စက်ရုပ် Mecha စခန်းနှင့် အပြာရောင်အလင်းတန်းများ',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['gadget', 'fashion', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Gaming Mouse/Keyboard/PC၊ Techwear၊ Energy Drink နှင့် Sci-Fi Collab များ',
    bestForLabelEn: 'Gaming Peripherals, Techwear, Energy Drinks & Mecha Editions',
    buildPrompt: () =>
      `Stage a dramatic cyberpunk-anime mecha hangar reveal where stylized cel-shaded gantry arms, glowing cyan HUD telemetry panels, and rising coolant steam frame the exact photorealistic product from the reference image elevated on a central launch platform, keeping its original design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'anim_kawaii_bento_kitchen',
    number: 839,
    name: 'Cute Anime Kitchen Counter',
    descMy: 'Anime ရုပ်ရှင်ထဲက ချစ်စရာ မနက်စာမီးဖိုချောင်စားပွဲ မြင်ကွင်း',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['home', 'wellness', 'beauty', 'pet'],
    bestForProfiles: ['home_kitchen', 'beverage_food', 'wellness_supplement', 'pet_care'],
    bestForLabelMy: 'Kitchen Gadget၊ Coffee/Matcha/Snack၊ Vitamin နှင့် Cute Homeware များ',
    bestForLabelEn: 'Kitchen Gadgets, Coffee & Snacks, Vitamins & Cute Homeware',
    buildPrompt: () =>
      `Showcase the exact photorealistic product from the reference image resting cleanly on a sunlit hand-painted Japanese anime kitchen counter with softly shimmering window sunbeams, pastel ceramic tableware, and cozy animated steam curls rising gently in the background, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'anim_storybook_night_lighthouse',
    number: 840,
    name: '3D Storybook Moonlit Harbor',
    descMy: '3D ပုံပြင်ကမ္ဘာ လရောင်ဆိပ်ကမ်းနှင့် မီးပြတိုက်အလှ',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['beauty', 'home', 'fashion', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'home_kitchen', 'wellness_supplement'],
    bestForLabelMy: 'Night Cream/Sleep Mist၊ Marine Skincare၊ Candle နှင့် Dreamy Gift Campaign များ',
    bestForLabelEn: 'Sleep Care, Marine Skincare, Luxury Candles & Whimsical Gifts',
    buildPrompt: () =>
      `Present the exact photorealistic product from the reference image on a charming stylized 3D animated wooden harbor pier under a giant glowing storybook crescent moon, twinkling painted waves, and a warm rotating miniature lighthouse beam in the distance, preserving the original product design, logo, colors, and packaging completely unchanged.`,
  },

  // 841–850: Pixel Art, Voxel, Kinetic Toys & Playful Motion
  {
    id: 'anim_voxel_cube_world',
    number: 841,
    name: '3D Voxel Block Paradise',
    descMy: '3D Voxel ကုဗတုံးကမ္ဘာနှင့် ရောင်စုံတည်ဆောက်မှု မြင်ကွင်း',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['gadget', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'home_kitchen', 'beverage_food'],
    bestForLabelMy: 'Gaming Tech၊ Youth Streetwear၊ Desk Setup နှင့် Playful Digital Brand များ',
    bestForLabelEn: 'Gaming Tech, Youth Streetwear, Desk Setups & Digital Drops',
    buildPrompt: () =>
      `Create a crisp stylized 3D voxel-art world where floating pastel voxel clouds, blocky pixel-cube trees, and stepping cube islands assemble smoothly around a bright central voxel pedestal holding the exact photorealistic product from the reference image, keeping its original design, logo, colors, and packaging completely sharp and unchanged.`,
  },
  {
    id: 'anim_pixel_art_arcade_stage',
    number: 842,
    name: '16-Bit Pixel Art Game Stage',
    descMy: '16-Bit Pixel ဂိမ်းစင်မြင့်နှင့် ရွှေဒင်္ဂါးကြယ်လေးများ မြင်ကွင်း',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['gadget', 'fashion', 'wellness', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food', 'skincare_beauty'],
    bestForLabelMy: 'Gaming Accessory၊ Retro Streetwear၊ Energy Snack နှင့် Nostalgic Collab များ',
    bestForLabelEn: 'Gaming Gear, Retro Apparel, Energy Snacks & Arcade Collabs',
    buildPrompt: () =>
      `Showcase the exact photorealistic product from the reference image floating like a legendary power-up item in front of a vibrant glowing 16-bit pixel-art arcade sky with animated spinning pixel gold coins, sparkling 8-bit stars, and crisp retro game-stage lighting, keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'anim_balloon_animal_carnival',
    number: 843,
    name: 'Glossy Balloon Toy Parade',
    descMy: 'ပြောင်လက်သော ပူဖောင်းအရုပ်လေးများနှင့် 3D ပွဲတော်စင်မြင့်',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['beauty', 'fashion', 'home', 'pet'],
    bestForProfiles: ['skincare_beauty', 'fashion_apparel', 'pet_care', 'fragrance_jewelry'],
    bestForLabelMy: 'Lip Gloss/Makeup၊ Fun Fashion၊ Birthday Gift နှင့် Playful Pet Brand များ',
    bestForLabelEn: 'Lip Gloss, Playful Fashion, Birthday Gifts & Fun Pet Goods',
    buildPrompt: () =>
      `Present a joyful 3D playful-art commercial where glossy chrome-pastel inflatable balloon dogs, floating balloon hearts, and bouncy iridescent spheres bob cheerfully behind the exact photorealistic product from the reference image on a crisp studio pedestal, keeping its original design, logo, colors, and packaging completely intact and unchanged.`,
  },
  {
    id: 'anim_domino_cascade_reveal',
    number: 844,
    name: 'Stop-Motion Domino Cascade',
    descMy: 'ရောင်စုံ Domino တုံးလေးများ တန်းစီလဲကျပြီး Product ဖော်ထုတ်မှု',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['gadget', 'beauty', 'home', 'wellness'],
    bestForProfiles: ['electronics_gadget', 'skincare_beauty', 'home_kitchen', 'beverage_food'],
    bestForLabelMy: 'Viral TikTok Hook၊ Daily Routine Product၊ Gadget နှင့် Satisfying Chain Ad များ',
    bestForLabelEn: 'Viral Hooks, Routine Essentials, Gadgets & Satisfying Chain Ads',
    buildPrompt: () =>
      `Capture a thrilling kinetic chain-reaction showcase where curved rows of sleek pastel-and-white matte dominoes topple swiftly in rhythmic waves across a minimalist studio floor, parting cleanly in a symmetrical arc to spotlight the exact photorealistic product from the reference image standing tall at the climax, keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'anim_pinball_neon_arena',
    number: 845,
    name: '3D Neon Pinball Machine Stage',
    descMy: 'ရောင်စုံ Pinball ဂိမ်းစက်ထဲက တက်ကြွသော 3D မြင်ကွင်း',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['gadget', 'fashion', 'wellness', 'beauty'],
    bestForProfiles: ['electronics_gadget', 'fashion_apparel', 'beverage_food', 'skincare_beauty'],
    bestForLabelMy: 'Gaming Tech၊ Bold Streetwear၊ Soda/Energy Drink နှင့် High-Energy Launch များ',
    bestForLabelEn: 'Gaming Gear, Streetwear, Energy Drinks & Arcade Launches',
    buildPrompt: () =>
      `Create an electric 3D stylized arcade commercial inside a gleaming neon pinball playfield where glowing bumpers flash in colorful pulses and polished chrome pinballs zoom past in kinetic motion around the exact photorealistic product from the reference image elevated on the center jackpot pedestal, preserving its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'anim_windmill_paper_garden',
    number: 846,
    name: 'Spinning Paper Pinwheel Garden',
    descMy: 'ရောင်စုံစက္ကူရဟတ်လေးများ လည်ပတ်နေသော 3D ဥယျာဉ်မြင်ကွင်း',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['beauty', 'home', 'wellness', 'fashion'],
    bestForProfiles: ['skincare_beauty', 'home_kitchen', 'beverage_food', 'fashion_apparel'],
    bestForLabelMy: 'Fresh Skincare/Mist၊ Air Purifier/Fan၊ Summer Drink နှင့် Spring Collection များ',
    bestForLabelEn: 'Fresh Skincare, Fans & Purifiers, Summer Drinks & Spring Drops',
    buildPrompt: () =>
      `Showcase the exact photorealistic product from the reference image resting on a crisp pastel studio podium surrounded by whimsical handcrafted paper pinwheels spinning cheerfully in a sunlit spring breeze with subtle stop-motion charm, keeping the original product design, logo, colors, and packaging completely crisp and unchanged.`,
  },
  {
    id: 'anim_music_box_ballet_stage',
    number: 847,
    name: 'Antique Wind-Up Music Box',
    descMy: 'ဂီတသေတ္တာလေး ဖွင့်လှည့်ပတ်ပြီး Product လှပစွာ လည်ပြမှု',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['beauty', 'fashion', 'home'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'home_kitchen'],
    bestForLabelMy: 'Luxury Perfume၊ Jewelry/Watch၊ Romantic Gift Box နှင့် Holiday Collectible များ',
    bestForLabelEn: 'Luxury Perfume, Jewelry, Romantic Gift Boxes & Collectibles',
    buildPrompt: () =>
      `Create an enchanting miniature showcase where an ornate pastel-and-gold antique wind-up music box opens its velvet-lined lid and gently rotates the exact photorealistic product from the reference image on a gleaming brass turntable surrounded by twinkling golden sparkles and tiny spinning gears, keeping the original product design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'anim_marionette_puppet_theater',
    number: 848,
    name: 'Velvet Marionette Stage Show',
    descMy: 'ကတ္တီပါလိုက်ကာနှင့် ရုပ်သေးပြဇာတ်စင် Stop-Motion ပြသမှု',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['beauty', 'fashion', 'home', 'wellness'],
    bestForProfiles: ['fragrance_jewelry', 'skincare_beauty', 'fashion_apparel', 'beverage_food'],
    bestForLabelMy: 'Storytelling Launch၊ Perfume၊ Artisan Chocolate/Tea နှင့် Boutique Gift များ',
    bestForLabelEn: 'Boutique Launches, Perfume, Artisan Treats & Theatrical Gifts',
    buildPrompt: () =>
      `Stage a whimsical miniature marionette theater reveal where plush crimson velvet curtains pull open on a carved wooden proscenium stage adorned with paper-moon props suspended on delicate threads, illuminating the exact photorealistic product from the reference image under a warm golden footlight glow while preserving its original design, logo, colors, and packaging unchanged.`,
  },
  {
    id: 'anim_bouncy_jelly_3d_world',
    number: 849,
    name: '3D Glossy Jelly Bounce Stage',
    descMy: 'အိစက်တုန်ခါသော 3D ဂျယ်လီတုံးလေးများနှင့် ချစ်စရာစင်မြင့်',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['beauty', 'wellness', 'fashion', 'gadget'],
    bestForProfiles: ['skincare_beauty', 'beverage_food', 'wellness_supplement', 'fashion_apparel'],
    bestForLabelMy: 'Collagen Jelly/Gummy၊ Plumping Gel/Lip Oil၊ Cute Phone Case နှင့် Glossy Beauty များ',
    bestForLabelEn: 'Collagen Jellies, Plumping Skincare, Lip Oils & Glossy Accessories',
    buildPrompt: () =>
      `Produce a delightfully tactile 3D stylized animation where translucent pastel peach, mint, and berry glossy jelly cubes wobble and bounce playfully in slow motion around a clean frosted podium displaying the exact photorealistic product from the reference image in razor-sharp focus, keeping its original design, logo, colors, and packaging completely unchanged.`,
  },
  {
    id: 'anim_stopmotion_grand_parade',
    number: 850,
    name: 'Stop-Motion Toybox Grand Finale',
    descMy: 'အရုပ်ကမ္ဘာစုံလင်စွာ ပါဝင်သော Stop-Motion Grand Finale ပြသမှု',
    styleCategory: 'animation_stopmotion',
    bestForCategories: ['beauty', 'fashion', 'gadget', 'home', 'wellness', 'pet'],
    bestForProfiles: [
      'skincare_beauty',
      'electronics_gadget',
      'fashion_apparel',
      'home_kitchen',
      'beverage_food',
      'pet_care',
    ],
    bestForLabelMy: 'Creative Hero Campaign၊ Gift Season၊ Viral Brand Video နှင့် Product အားလုံး',
    bestForLabelEn: 'Creative Hero Campaigns, Gift Seasons, Viral Ads & All Products',
    buildPrompt: () =>
      `Create a jubilant handcrafted stop-motion grand parade where colorful wooden toy blocks, fluttering origami stars, pastel clay confetti, and tiny pop-up paper arches animate joyfully frame by frame around the exact photorealistic product from the reference image raised high on a spotlighted center stage, preserving the original product design, logo, colors, and packaging completely intact and unchanged.`,
  },
];
