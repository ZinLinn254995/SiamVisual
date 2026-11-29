import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { buildTikTokSeoSystemInstruction } from '../server/productService.ts';
import {
  buildVideoIdeasSystemInstruction,
  VIDEO_IDEAS_AI_ROLE,
  VIDEO_IDEAS_LESSONS,
} from '../server/videoIdeasCurriculum.ts';
import {
  buildAiProductionBalancedSystemInstruction,
  buildVisualArtistSystemInstruction,
  VISUAL_ARTIST_AI_ROLE,
  VISUAL_ARTIST_LESSONS,
} from '../server/visualArtistCurriculum.ts';
import {
  buildTikTokSeoFullCopyText,
  buildTikTokSeoPostCopyText,
} from '../src/components/TikTokSeoPackSection.tsx';
import { TopBar } from '../src/components/TopBar.tsx';
import { VideoStudioView } from '../src/components/VideoStudioView.tsx';
import { buildMasterProductionSheetCopyText } from '../src/components/VisualProductionSheetPanel.tsx';
import { TRANSLATIONS } from '../src/i18n.ts';
import { buildExternalAiChatPrompt } from '../src/lib/aiChatPromptBuilder.ts';
import {
  buildBackupPayload,
  getIdeaPlansForProduct,
  loadIdeaPlansCache,
  parseBackupFile,
  persistIdeaPlansCache,
  saveIdeaPlanForProduct,
  upsertHistoryEntry,
} from '../src/lib/storage.ts';
import type {
  AiVisualProductionSheet,
  DeepVideoIdeaBlueprint,
  ProductItem,
  ProductTikTokSeoPack,
  SavedHistoryEntry,
  VideoAdPlan,
  VideoIdeasStrategyPack,
} from '../src/types.ts';

function buildSampleVideoIdeasPack(): VideoIdeasStrategyPack {
  return {
    playbookCategory: 'problem_solving',
    playbookReason: {
      my: 'ပြဿနာဖြေရှင်းပစ္စည်းဖြစ်၍ Visual Proof နှင့် Contrast ကို ဦးစားပေးရမည်။',
      en: 'Problem-solving item requiring sharp Visual Proof and Before/After contrast.',
    },
    kalodataEvidenceSummary: {
      my: 'Kalodata 7-day Video Revenue 68% ရှိပြီး Video 42 ခုမှ ရောင်းအားမြင့်နေသောကြောင့် Problem-Solution Demo သည် အထိရောက်ဆုံးဖြစ်သည်။',
      en: 'Kalodata shows 68% 7-day Video Revenue share across 42 videos, confirming Problem-Solution Demo drives conversion.',
    },
    productAnalysis: {
      coreFeature: { my: 'အပူချိန် ၁၅ စက္ကန့်အတွင်း တက်သည်', en: 'Heats up in 15 seconds' },
      functionalBenefit: {
        my: 'မီးပူခုံမလိုဘဲ ချိတ်လျက်တိုက်နိုင်',
        en: 'Steams clothes on hanger without ironing board',
      },
      emotionalBenefit: {
        my: 'မနက်တိုင်း အချိန်မလုဘဲ ယုံကြည်မှုရှိရှိ ထွက်နိုင်',
        en: 'Leave home confident without morning rush',
      },
      coreUsp: {
        my: '၁၅ စက္ကန့်အမြန်အပူတက် + ရေစက်မကျ',
        en: '15s fast heat + zero water droplets',
      },
      visualProofIdea: {
        my: 'ကြေမွနေသောရှပ်အင်္ကျီကို တစ်ဆက်တည်း ဆွဲပြန့်ပြခြင်း',
        en: 'One-take steam glide over deeply wrinkled shirt',
      },
    },
    targetAudience: {
      primaryBuyer: {
        my: 'မနက်အလုပ်နောက်ကျတတ်သော ရုံးဝန်ထမ်းများ',
        en: 'Busy office workers rushing mornings',
      },
      painPointLadder: {
        my: 'အင်္ကျီကြေ -> မီးပူခုံထုတ်ရပင်ပန်း -> အလုပ်နောက်ကျစိတ်ဖိစီး',
        en: 'Wrinkled shirt -> board hassle -> morning stress',
      },
      buyerVoiceInsight: {
        my: 'ရေစက်ကျပြီး အင်္ကျီစိုမှာ စိုးရိမ်ကြသည်',
        en: 'Buyers worry about water spitting onto fabric',
      },
    },
    summaryStrategies: {
      executiveSummary: {
        my: 'မနက်ခင်းအလုပ်များသူများအတွက် ၁၅ စက္ကန့်အမြန်မီးပူတိုက်နိုင်မှုကို Visual Proof ဖြင့် ဦးစားပေးကြော်ငြာပါ။',
        en: 'Focus ad creative on 15-second wrinkle removal proof for rushed morning office workers.',
      },
      kalodataDataPlay: {
        my: 'Video Channel မှ ဝင်ငွေ 68% ရရှိနေ၍ Short-Form Demo Video များကို Creator များနှင့် ပူးပေါင်းတင်ရန် သင့်တော်သည်။',
        en: 'With 68% revenue coming from short videos, prioritize creator-style native product demo clips.',
      },
      creativeExecutionStrategy: {
        my: '0-3s တွင် ရှပ်အင်္ကျီအကြေနှင့် မီးပူခုံအခက်အခဲကိုပြပြီး 4-15s တွင် One-Take Steam Glide + Dry Tissue Test ကို ပြသပါ။',
        en: 'Open 0-3s on wrinkled collar struggle, then prove zero droplets with dry tissue test in 4-15s.',
      },
      testingAndFunnelStrategy: {
        my: 'Idea 1 (Problem Aware), Idea 2 (Product Proof), Idea 3 (Travel/Compact Angle) တို့ကို Hook 3 မျိုးစီဖြင့် A/B Test လုပ်ပါ။',
        en: 'A/B test Idea 1, Idea 2, and Idea 3 with 3 hook variants across awareness stages.',
      },
    },
    seoPack: {
      titlesTh: [
        'เตารีดไอน้ำพกพา รีดเรียบใน 15 วิ ไม่ต้องใช้โต๊ะรีด',
        'รีวิวเตารีดไอน้ำมินิ แก้ผ้าอับยับตอนเช้าทันเวลา',
      ],
      titlesMeaning: {
        my: '၁၅ စက္ကန့်အတွင်း ပြန့်စေသော မီးပူခုံမလို ခရီးဆောင်ရေနွေးငွေ့မီးပူ',
        en: 'Portable steamer smooths in 15s without an ironing board',
      },
      descriptionTh:
        'เตารีดไอน้ำพกพา Mini Steamer Pro ร้อนไว 15 วิ ไม่ต้องกางโต๊ะรีด พิกัดตะกร้าเหลืองเลย',
      descriptionMeaning: {
        my: 'မနက်အလုပ်သွားခါနီး မီးပူခုံထုတ်ဖို့ အချိန်မရှိသူများအတွက် ၁၅ စက္ကန့်အတွင်း ပြန့်ပေးမယ့် Mini Steamer Pro။',
        en: 'Mini Steamer Pro heats up in 15 seconds for effortless wrinkle removal before work without an ironing board.',
      },
      hashtags: ['#เตารีดไอน้ำพกพา', '#ของใช้ในบ้าน', '#tiktokshopth', '#รีวิวของดี'],
      keywords: ['เตารีดไอน้ำพกพา', 'mini steamer', 'รีดผ้าไม่ยับ'],
      postingTip: {
        my: 'ရုံးသွားချိန် 07:30-08:30 ICT နှင့် ညနေ 19:00-21:00 ICT တွင် တင်ပါ။',
        en: 'Post during 07:30-08:30 ICT morning rush or 19:00-21:00 ICT evening browse.',
      },
    },
    concepts: [
      {
        title: {
          my: 'မနက် ၁၀ မိနစ် ပိုအိပ်ရမယ့် နည်းလမ်း',
          en: 'Sleep 10 Minutes Longer Every Morning',
        },
        freeformText: {
          my: 'မနက်အလုပ်သွားခါနီး အင်္ကျီကြေနေတာကို မီးပူခုံမထုတ်ဘဲ ချိတ်လျက် ၁၅ စက္ကန့်အတွင်း ပြန့်သွားအောင် ဆွဲပြမယ့် လက်တွေ့ဗီဒီယိုလေးပါ။',
          en: 'Show a morning rush scene smoothing a wrinkled shirt right on the hanger in 15 seconds with no ironing board.',
        },
        targetSegment: { my: 'ရုံးဝန်ထမ်းများ', en: 'Office commuters' },
        awarenessLevel: 'problem_aware',
        framework: 'PAS',
        creativeAngle: { my: 'Old Way vs. New Way', en: 'Old Way vs. New Way' },
        ugcFormat: { my: 'POV / Hands-Only Demo', en: 'POV / Hands-Only Demo' },
        recommendedDuration: '30–40s',
        kalodataBasis: {
          my: 'Kalodata Video Revenue ฿180K နှင့် Daily Steady Trend ကြောင့် ရုံးဝန်ထမ်း Pain Point Demo ကို အဓိကထားသည်။',
          en: 'Backed by Kalodata ฿180K video revenue and steady 7d demand focusing on morning office pain point.',
        },
        visualShootingTips: {
          my: 'အနီးကပ် Macro Lighting ဖြင့် ရေနွေးငွေ့ထွက်ပုံနှင့် စက္ကူအဖြူပေါ် ရေစက်မကျပုံကို ရှင်းရှင်းလင်းလင်း ရိုက်ပါ။',
          en: 'Shoot close-up side light to capture crisp steam plume and dry tissue water-spot test.',
        },
        hook3Layer: {
          hookType: { my: 'Pain Point + Action in Motion', en: 'Pain Point + Action in Motion' },
          visualHook: {
            my: 'အင်္ကျီအကြေကြီးကို တစ်ချက်ဆွဲပြန့်ပြနေပုံ',
            en: 'Steaming deeply wrinkled shirt mid-action',
          },
          verbalHook: {
            my: 'မနက်အလုပ်နောက်ကျနေပြီဆိုမှ အင်္ကျီကကြေနေတာ ကြုံဖူးလား?',
            en: 'Ever late for work and your shirt is totally wrinkled?',
          },
          textHook: {
            my: 'မီးပူခုံမလိုဘဲ ၁၅ စက္ကန့်နဲ့ ပြန့်!',
            en: 'Wrinkle-free in 15s, no board!',
          },
        },
        bridgeHold: {
          my: 'မီးပူခုံထုတ်ရ အပူစောင့်ရနဲ့ ၁၅ မိနစ်ကုန်တယ်မလား?',
          en: 'Dragging out a heavy ironing board wastes 15 minutes.',
        },
        bodyPlan: {
          my: 'One-Take တိုက်ပြပြီး ရေစက်မကျကြောင်း စက္ကူပေါ်စမ်းပြပါ။',
          en: 'One-take glide demo plus dry-tissue test to crush wet-spot doubt.',
        },
        ctaAction: {
          my: 'မနက်တိုင်းအချိန်သက်သာချင်ရင် အောက်ကခြင်းတောင်းဝါထဲ ဝင်ကြည့်လိုက်ပါ။',
          en: 'Tap the yellow basket below to save time every morning.',
        },
        muteTestVisual: {
          my: 'အသံပိတ်ကြည့်ရင်တောင် အကြေကနေ ချက်ချင်းပြန့်သွားတာ မြင်သာသည်။',
          en: 'Before/After wrinkle removal is unmistakable on mute.',
        },
        extraHookVariations: {
          my: [
            'ဒီမီးပူလေးကို မဝယ်နဲ့... မနက်တိုင်း ၁၅ မိနစ်စောထချင်ရင်ပေါ့',
            'ရေစက်ကျလား စက္ကူအဖြူပေါ် တကယ်စမ်းပြမယ်',
          ],
          en: [
            'Do not buy this unless you hate ironing boards',
            'Testing if it spits water on dry tissue',
          ],
        },
        seo: {
          titleTh: 'เตารีดไอน้ำพกพา รีดง่ายใน 15 วิ ก่อนไปทำงาน',
          titleMeaning: {
            my: 'အလုပ်မသွားခင် ၁၅ စက္ကန့်အတွင်း လွယ်ကူစွာမီးပူတိုက်နည်း',
            en: 'Easy 15s steam before work',
          },
          descriptionTh:
            'เช้าเร่งรีบแค่ไหนเสื้อก็เรียบได้ ไม่ต้องกางโต๊ะรีด #เตารีดไอน้ำพกพา',
          descriptionMeaning: {
            my: 'မနက်အလျင်လိုနေလည်း မီးပူခုံမလိုဘဲ အင်္ကျီပြန့်စေမယ်',
            en: 'Smooth shirts in rushed mornings without an ironing board',
          },
          hashtags: ['#เตารีดไอน้ำพกพา', '#ชีวิตคนทำงาน'],
          keywords: ['เตารีดพกพา', 'รีดผ้าเร็ว'],
        },
      },
      {
        title: {
          my: 'အဆောင်နေမြန်မာလူငယ်တွေအတွက် နေရာမစားတဲ့ မီးပူ',
          en: 'Space-Saving Steamer for Myanmar Dorm & Condo Renters',
        },
        targetSegment: { my: 'ထိုင်းရောက်မြန်မာအဆောင်နေလူငယ်များ', en: 'Myanmar renters in Thailand' },
        awarenessLevel: 'solution_aware',
        framework: 'BAB',
        creativeAngle: { my: 'အခန်းကျဉ်းပေမယ့် သပ်ရပ်', en: 'Small room, crisp outfits' },
        ugcFormat: { my: 'Talking-Head + Demo', en: 'Talking-Head + Demo' },
        recommendedDuration: '25–35s',
        hook3Layer: {
          hookType: { my: 'Relatable Setup', en: 'Relatable Setup' },
          visualHook: {
            my: 'အခန်းကျဉ်းထဲ ချိတ်ထားတဲ့ရှပ်အင်္ကျီကို တစ်ခါတည်းဆွဲတိုက်ပြပုံ',
            en: 'Steaming a hanging shirt inside a compact condo room',
          },
          verbalHook: {
            my: 'အခန်းကျဉ်းထဲ မီးပူခုံထားစရာနေရာမရှိတဲ့သူတွေ ဒါလေးကြည့်ထား',
            en: 'If your room has no space for an ironing board, watch this',
          },
          textHook: {
            my: 'အခန်းကျဉ်းသူတွေအတွက် မီးပူအသေး',
            en: 'Compact steamer for small rooms',
          },
        },
        bridgeHold: { my: '', en: '' },
        bodyPlan: {
          my: 'အိတ်ထဲထည့်သိမ်းလို့ရတဲ့အရွယ်အစားကိုပြပြီး အင်္ကျီချိတ်လျက် ၂၀ စက္ကန့်အတွင်း ပြန့်သွားတာကို တစ်ဆက်တည်းရိုက်ပြပါ။',
          en: 'Show how compact it stores in a drawer, then glide over a hanging shirt in one continuous 20-second take.',
        },
        ctaAction: {
          my: 'အခန်းထဲနေရာသက်သာချင်ရင် အောက်ကခြင်းတောင်းလေးထဲ ဝင်ကြည့်လိုက်နော်။',
          en: 'Tap the basket below to save space in your room.',
        },
        muteTestVisual: { my: '', en: '' },
        extraHookVariations: { my: [], en: [] },
      },
      {
        title: {
          my: 'ရေစက်ကျမကျ စက္ကူအဖြူပေါ် တကယ်စမ်းပြမယ်',
          en: 'Dry-Tissue Proof: Does It Actually Spit Water?',
        },
        targetSegment: { my: 'ဝယ်ဖို့တွန့်ဆုတ်နေတဲ့ မြန်မာဝယ်သူများ', en: 'Skeptical Myanmar shoppers' },
        awarenessLevel: 'product_aware',
        framework: 'AIDA',
        creativeAngle: { my: 'သံသယရှင်း Visual Proof', en: 'Objection-Crushing Live Test' },
        ugcFormat: { my: 'Hands-Only Proof Test', en: 'Hands-Only Proof Test' },
        recommendedDuration: '20–30s',
        hook3Layer: {
          hookType: { my: 'Objection Test', en: 'Objection Test' },
          visualHook: {
            my: 'တစ်ရှူးအဖြူပေါ် ရေနွေးငွေ့တိုက်ရိုက်မှုတ်ပြနေပုံ',
            en: 'Steaming directly onto a dry white tissue up close',
          },
          verbalHook: {
            my: 'ရေနွေးငွေ့မီးပူတွေ ရေစက်ကျတတ်လို့ ဝယ်ရမှာကြောက်နေလား',
            en: 'Worried portable steamers will spit water spots on your shirt?',
          },
          textHook: {
            my: 'ရေစက်ကျမကျ လက်တွေ့စမ်းပြ!',
            en: 'Real water-spot test!',
          },
        },
        bridgeHold: { my: '', en: '' },
        bodyPlan: {
          my: 'တစ်ရှူးအဖြူပေါ် အနီးကပ်စမ်းပြပြီး ရေစိုကွက်မကျကြောင်း သက်သေပြပါ၊ ပြီးမှ ပိုးသား/ရှပ်အင်္ကျီပေါ် ဆွဲပြန့်ပြပါ။',
          en: 'Test steam closely against a dry white tissue to prove zero droplets, then immediately smooth a delicate shirt.',
        },
        ctaAction: {
          my: 'စိတ်ချလက်ချသုံးချင်ရင် အောက်ကလင့်ခ်လေးကနေ ဝင်မှာလိုက်တော့နော်။',
          en: 'Order with confidence using the basket link below.',
        },
        muteTestVisual: { my: '', en: '' },
        extraHookVariations: { my: [], en: [] },
      },
    ],
    scalingPlan: {
      commentMiningIdeas: {
        my: ['ပိုးသားအင်္ကျီ လောင်လားမေးတဲ့ Comment ကို လက်တွေ့ပြန်ရိုက်ပြရန်'],
        en: ['Reply to silk-fabric safety comments with live test'],
      },
      iterationRoadmap: {
        my: 'Step 1: Hook ၃ မျိုးပြောင်း -> Step 2: Talking-Head Review ပြောင်းရိုက် -> Step 3: ခရီးသွားသူများအတွက် ချဲ့ထွင်ပါ။',
        en: 'Step 1: Swap 3 Hooks -> Step 2: Talking-Head format -> Step 3: Expand to frequent travelers.',
      },
      watchOuts: {
        my: ['အကြေမရှိတဲ့ အင်္ကျီအပြန့်ပေါ် စမ်းမပြပါနဲ့'],
        en: ['Never demo on an already-flat shirt'],
      },
    },
  };
}

function buildSampleIdeaPlan(productId = 'test_vi_01'): VideoAdPlan {
  return {
    id: 'plan_idea_0',
    productId,
    ideaIndex: 0,
    createdAt: '2026-11-26T12:00:00.000Z',
    conceptTitle: { my: 'Idea 1 Master Plan', en: 'Idea 1 Master Plan' },
    conceptSummary: {
      my: 'မနက်ခင်း အင်္ကျီကြေပြဿနာကို ၁၅ စက္ကန့် Steam Proof ဖြင့် ဖြေရှင်းပြသည့် Video Plan။',
      en: 'Video Plan proving 15-second wrinkle removal for morning commuters.',
    },
    visualDirection: {
      my: 'Side-lit 9:16 macro steam contrast shot.',
      en: 'Side-lit 9:16 macro steam contrast shot.',
    },
    productionStrategy: {
      my: 'Kalodata Video Revenue 68% အပေါ်အခြေခံ၍ 30s Direct-to-Camera + Voiceover/Text pacing ဖြင့် ထုတ်လုပ်ပါ။',
      en: 'Grounded in 68% Kalodata Video Revenue share with 30s native demo + Thai on-screen captions.',
    },
    hooks: [
      {
        title: { my: 'Hook 1', en: 'Hook 1' },
        visualAction: { my: 'Wrinkled collar close-up', en: 'Wrinkled collar close-up' },
        onScreenTextTh: 'รีบแค่ไหนเสื้อก็เรียบใน 15 วิ',
        onScreenTextMeaning: { my: '15s smooth', en: 'Smooth in 15s' },
      },
    ],
    storyboard: [
      {
        timeRange: '0-3s',
        sceneVisual: { my: 'Steam blast over wrinkled linen', en: 'Steam blast over wrinkled linen' },
        cameraMove: { my: 'Push-in', en: 'Push-in' },
        soundDesign: {
          my: 'Crisp steam hiss + Thai voiceover hook',
          en: 'Crisp steam hiss + Thai voiceover hook',
        },
        onScreenTextTh: 'ไม่ต้องกางโต๊ะรีด!',
        onScreenTextMeaning: { my: 'No ironing board needed!', en: 'No ironing board needed!' },
      },
    ],
    aiVideoPrompts: [
      {
        label: { my: 'Shot 1 AI Video Prompt', en: 'Shot 1 AI Video Prompt' },
        prompt:
          'Vertical 9:16 realistic commercial shot of compact mini steamer smoothing linen shirt in warm morning window light.',
      },
    ],
    aiImagePrompts: [
      {
        label: { my: 'Thumbnail Keyframe Prompt', en: 'Thumbnail Keyframe Prompt' },
        prompt:
          'Split frame 9:16 studio photograph showing wrinkled vs steamed shirt collar with mini steamer.',
      },
    ],
    seo: {
      titlesTh: ['เตารีดไอน้ำพกพา 15 วิ เรียบกริบ'],
      titlesMeaning: { my: '၁၅ စက္ကန့်အတွင်း ပြန့်စေမည်', en: 'Smooth in 15s' },
      captionTh: 'ไม่ต้องง้อโต๊ะรีดผ้าแล้ว ตัวเดียวจบทุกเช้า #เตารีดไอน้ำพกพา',
      captionMeaning: { my: 'One device replaces ironing board', en: 'One device replaces ironing board' },
      hashtags: ['#เตารีดไอน้ำพกพา', '#tiktokshopth'],
      keywords: ['เตารีดไอน้ำพกพา', 'mini steamer'],
      postingTip: { my: 'Post 08:00 ICT', en: 'Post 08:00 ICT' },
    },
  };
}

function buildSampleDeepIdea(id = 'idea_deep_1'): DeepVideoIdeaBlueprint {
  return {
    id,
    createdAt: '2026-11-28T10:00:00.000Z',
    title: {
      my: 'မနက်အလုပ်နောက်ကျနေလည်း ၁၅ စက္ကန့်အတွင်း အင်္ကျီပြန့်စေမယ့် လက်တွေ့ပြကွက်',
      en: '15-Second Morning Rush Wrinkle-Free Demo for Myanmar Commuters',
    },
    creativeAngle: {
      my: 'မီးပူခုံမလို ၁၅ စက္ကန့်အမြန်ပြန့်',
      en: '15-Second Fast Steam Without Ironing Board',
    },
    targetMyanmarAudience: {
      my: 'ထိုင်းရောက် မြန်မာရုံးဝန်ထမ်းနှင့် အဆောင်နေလူငယ်များ',
      en: 'Myanmar office commuters & condo renters in Thailand',
    },
    awarenessLevel: 'problem_aware',
    framework: 'PAS',
    ugcFormat: { my: 'POV လက်တွေ့စမ်းပြ', en: 'POV Hands-On Demo' },
    recommendedDuration: '30–40s',
    blueprint: {
      conceptAndStrategy: {
        my: 'မီးပူခုံထုတ်ရပင်ပန်းတဲ့ ပြဿနာကို ၁၅ စက္ကန့်အတွင်း ပြန့်သွားတဲ့ Visual Proof နဲ့ ပြသမယ့် Problem-Solving ဗျူဟာဖြစ်ပါတယ်။',
        en: 'Problem-solving strategy proving 15-second wrinkle removal with zero ironing board setup.',
      },
      audiencePsychology: {
        my: 'အခန်းကျဉ်းထဲနေရပြီး မနက်အလုပ်သွားခါနီး အချိန်မလောက်တဲ့ မြန်မာဝန်ထမ်းတွေရဲ့ စိတ်ဖိစီးမှုကို ဦးစားပေးပြီး ရေစက်ကျမှာစိုးရိမ်တဲ့ သံသယကို ဖြေရှင်းပါမယ်။',
        en: 'Targets rushed Myanmar commuters in small rooms while addressing water-spitting skepticism.',
      },
      hookStrategy: {
        hookType: { my: 'Pain Point + Action in Motion', en: 'Pain Point + Action in Motion' },
        visualHook: {
          my: 'ကြေမွနေတဲ့ ရှပ်အင်္ကျီကော်လာပေါ် ရေနွေးငွေ့မီးပူနဲ့ တစ်ချက်တည်း ဆွဲပြန့်ပြနေတဲ့ အနီးကပ်မြင်ကွင်း။',
          en: 'Close-up shot gliding steam over a deeply wrinkled shirt collar in motion.',
        },
        verbalHook: {
          my: 'ဟဲ့ မနက်အလုပ်နောက်ကျနေပြီဆိုမှ အင်္ကျီကကြေနေတာ ကြုံဖူးတယ်မလား',
          en: 'Ever running late for work only to realize your shirt is totally wrinkled?',
        },
        textHook: {
          my: 'မီးပူခုံမလိုဘဲ ၁၅ စက္ကန့်နဲ့ ပြန့်!',
          en: 'Wrinkle-free in 15s, no board!',
        },
        extraHooks: {
          my: [
            'အခန်းကျဉ်းထဲ မီးပူခုံထားစရာနေရာမရှိတဲ့သူတွေ ဒါလေးကြည့်ထား',
            'ရေနွေးငွေ့မီးပူတွေ ရေစက်ကျလား တစ်ရှူးပေါ် တကယ်စမ်းပြမယ်',
          ],
          en: [
            'No room for an ironing board? Watch this 15s fix',
            'Testing if this mini steamer spits water on dry tissue',
          ],
        },
      },
      videoFlow: {
        bridgeHold: {
          my: 'မီးပူခုံကြီးဆွဲထုတ်ရ အပူစောင့်ရနဲ့ ၁၅ မိနစ်လောက် ကုန်သွားတတ်တာကို ၃ စက္ကန့်အတွင်း ပြန်ချိတ်ဆက်ပြပါ။',
          en: 'Connect immediately to the 15-minute hassle of pulling out a bulky ironing board.',
        },
        bodyAndVisualProof: {
          my: 'အင်္ကျီချိတ်လျက် တစ်ဆက်တည်း ဆွဲပြန့်ပြပြီး ဘေးချင်းယှဉ် Before/After ကွာခြားမှုကို မဖြတ်တောက်ဘဲ One-Take ပြသပါ။',
          en: 'Continuous one-take glide showing unmistakable before/after contrast on a hanging shirt.',
        },
        objectionHandling: {
          my: 'တစ်ရှူးအဖြူပေါ် အနီးကပ် ရေနွေးငွေ့မှုတ်ပြပြီး ရေစိုကွက်မကျကြောင်း လက်တွေ့သက်သေပြပါ။',
          en: 'Steam directly onto a dry white tissue up close to prove zero water droplets.',
        },
        closingCta: {
          my: 'မနက်တိုင်း အချိန် ၁၀ မိနစ်လောက် သက်သာချင်ရင် အောက်ကခြင်းတောင်းဝါလေးထဲ ဝင်ကြည့်လိုက်နော်။',
          en: 'Save 10 minutes every morning — tap the yellow basket below.',
        },
        muteTestNote: {
          my: 'အသံပိတ်ကြည့်ရင်တောင် အကြေကနေ ချက်ချင်းပြန့်သွားတာနဲ့ တစ်ရှူးအခြောက်စမ်းပြကွက်က ရှင်းလင်းစွာ မြင်သာပါတယ်။',
          en: 'Even on mute, the wrinkle contrast and dry-tissue test tell the whole story.',
        },
      },
      fullSpokenScript: {
        my: '[အနီးကပ် အင်္ကျီကြေနေတာပြ] ဟဲ့ မနက်အလုပ်နောက်ကျနေပြီဆိုမှ အင်္ကျီကကြေနေတာ ကြုံဖူးတယ်မလား။ [ချိတ်လျက်တိုက်ပြ] မီးပူခုံတွေထုတ်မနေနဲ့တော့ ဒီ Mini Steamer Pro လေးက ၁၅ စက္ကန့်နဲ့ အပူတက်ပြီး ချိတ်လျက်တစ်ခါတည်း ဆွဲတိုက်လို့ရတယ်။ [တစ်ရှူးအဖြူပေါ်စမ်းပြ] ရေစက်ကျမှာလည်း မပူနဲ့ တစ်ရှူးပေါ်စမ်းပြထားတယ် လုံးဝမစိုဘူး။ မနက်တိုင်း အချိန်သက်သာချင်ရင် အောက်ကခြင်းတောင်းဝါလေးထဲ ဝင်ကြည့်လိုက်နော်။',
        en: '[Close-up wrinkled shirt] Running late with a wrinkled shirt again? [Glide on hanger] Skip the ironing board — heats up in 15s and smooths right on the hanger. [Dry tissue test] Zero water spots proven right here. Tap the yellow basket below to save time every morning.',
      },
      productionAndTesting: {
        my: 'ပြတင်းပေါက်ဘေး သဘာဝအလင်းနဲ့ ရိုက်ပါ။ အကြေမရှိတဲ့အင်္ကျီပေါ် မစမ်းပါနဲ့။ Comment ထဲက ပိုးသားအင်္ကျီတိုက်လို့ရလား မေးခွန်းကို နောက်တစ်ပုဒ် Reply Video ပြန်ရိုက်ပါ။',
        en: 'Shoot in natural window side-light, never demo on an already-flat shirt, and turn fabric-safety comments into reply videos.',
      },
    },
  };
}

function makeProduct(withPack: boolean): ProductItem {
  const sampleDeepIdea = buildSampleDeepIdea('idea_deep_1');
  const savedIdea = buildSampleDeepIdea('idea_saved_2');
  savedIdea.title = {
    my: 'အခန်းကျဉ်းသူတွေအတွက် နေရာမစားတဲ့ မီးပူ',
    en: 'Space-Saving Steamer for Compact Rooms',
  };
  return {
    id: 'test_vi_01',
    thaiTitle: 'เตารีดไอน้ำพกพา Mini Steamer Pro',
    clearTitle: { my: 'Mini Steamer', en: 'Mini Steamer' },
    whatItIs: { my: 'Portable steamer', en: 'Portable steamer' },
    whySilentWorks: { my: 'Visual demo', en: 'Visual demo' },
    category: 'home',
    categoryLabel: { my: 'အိမ်သုံး', en: 'Home Supplies' },
    shopName: 'ThaiHome Official',
    priceThb: 299,
    commissionRate: 15,
    commissionThb: 45,
    visualTags: ['demo'],
    kalodataMetrics: {
      salesVolume7d: 920,
      revenueThb7d: 275080,
      videoRevenueThb7d: 187054,
      liveRevenueThb7d: 55000,
      shoppingMallRevenueThb7d: 33026,
      videoCount: 42,
      liveCount: 6,
      creatorCount: 19,
      revenueGrowthRate: 18.4,
      dateRange: 'last7Day',
      revenueTrendThb: [35000, 37000, 38500, 39000, 41000, 42000, 42580],
    },
    aiAnalysis: {
      analyzedAt: '2026-11-26T10:00:00.000Z',
      dataSnapshot: {
        hasSalesMetrics: true,
        hasDetails: true,
        hasSpecs: false,
        hasComments: false,
      },
      cleanName: {
        my: 'เตารีดไอน้ำพกพา Mini Steamer Pro',
        en: 'เตารีดไอน้ำพกพา Mini Steamer Pro',
      },
      ...(withPack
        ? {
            currentIdea: sampleDeepIdea,
            savedIdeas: [savedIdea],
            videoIdeasPack: buildSampleVideoIdeasPack(),
          }
        : {}),
      productOverview: { my: 'legacy', en: 'legacy' },
      salesAndPricingAudit: { my: 'legacy', en: 'legacy' },
      profitCalculation: { my: 'legacy', en: 'legacy' },
      silentVideoVerdict: { my: 'legacy', en: 'legacy' },
      visualAngles: { my: [], en: [] },
      deepDataSpecsAudit: { my: '', en: '' },
      deepDataBuyerAudit: { my: '', en: '' },
      risks: { my: [], en: [] },
      missingDataNotes: { my: [], en: [] },
      decision: 'strong_go',
      bottomLine: { my: 'legacy', en: 'legacy' },
    },
  };
}

test('VIDEO_IDEAS_LESSONS preserves all 13 lessons and builds ONE deep Myanmar-audience idea per generation with zero Thai ads', () => {
  assert.equal(VIDEO_IDEAS_LESSONS.length, 13);
  for (let i = 1; i <= 13; i++) {
    assert.equal(VIDEO_IDEAS_LESSONS[i - 1].lessonNumber, i);
    assert.ok(VIDEO_IDEAS_LESSONS[i - 1].corePrinciples.length >= 4);
  }
  const instruction = buildVideoIdeasSystemInstruction();
  assert.ok(instruction.includes(VIDEO_IDEAS_AI_ROLE));
  for (let i = 1; i <= 13; i++) {
    assert.ok(instruction.includes(`### Lesson ${i}:`), `Missing Lesson ${i} in system instruction`);
  }
  assert.ok(instruction.includes('Kalodata Deep Data'));
  assert.ok(instruction.includes('MYANMAR AUDIENCE ONLY'));
  assert.ok(instruction.includes('NEVER target Thai viewers'));
  assert.ok(instruction.includes('ZERO Thai captions'));
  assert.ok(instruction.includes('ONE DEEP, SYSTEMATICALLY ENGINEERED IDEA PER GENERATION'));
  assert.ok(instruction.includes('DISTINCT ANGLE EVERY TIME'));
});

test('VideoStudioView renders ONE deep 13-lesson Myanmar-audience Video Idea with Save Idea, Saved Ideas bar, Try Another Idea, and zero Thai ads', () => {
  const t = TRANSLATIONS.my;
  const productWithPack = makeProduct(true);

  assert.equal((t.studio.subpages as Record<string, string>).kit, undefined);
  assert.equal((t as unknown as Record<string, unknown>).styles, undefined);
  const studioSource = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/VideoStudioView.tsx'),
    'utf8'
  );
  assert.ok(!studioSource.includes("activeSubpage === 'kit'"));
  assert.ok(!studioSource.includes('VisualStyle'));
  assert.ok(!studioSource.includes('onSelectStyle'));
  assert.ok(studioSource.includes('<ProductImageGallery'));
  assert.ok(studioSource.includes('<VideoIdeasSection'));

  const commonProps = {
    isSaved: false,
    ideaPlans: {},
    generatingIdeaIndex: null,
    planErrorByIdea: {},
    isEnrichingProduct: false,
    isAnalyzingProduct: false,
    enrichError: null,
    analysisError: null,
    cameFromHistory: false,
    language: 'my' as const,
    kalodataStatus: { connected: false, keySource: 'none' as const, maskedKey: null, balance: null },
    kalodataLimits: { maxSpendCredits: null, minBalanceReserve: null, trackedSpentCredits: 0 },
    t,
    onBack: () => {},
    onToggleSave: () => {},
    onGenerateIdeaPlan: () => {},
    onFetchDeepInsights: async () => {},
    onAnalyzeProduct: async () => {},
    onToggleSaveIdea: () => {},
    onDeleteSavedIdea: () => {},
    onOpenScoreDetails: () => {},
  };

  // Ideas subpage shows ONE deeply engineered 13-lesson blueprint + Save Idea + Saved Ideas bar + Try Another Idea
  const withIdeaHtml = renderToStaticMarkup(
    React.createElement(VideoStudioView, {
      ...commonProps,
      product: productWithPack,
      initialSubpage: 'ideas',
    })
  );
  assert.ok(withIdeaHtml.includes('data-testid="video-idea-hint-input"'));
  assert.ok(withIdeaHtml.includes('rows="1"'));
  assert.ok(withIdeaHtml.includes('resize-none'));
  assert.ok(withIdeaHtml.includes('no-scrollbar'));
  assert.ok(withIdeaHtml.includes('max-h-[132px]'));
  assert.ok(withIdeaHtml.includes(t.studio.videoIdeas.audienceSubtitle));
  assert.ok(withIdeaHtml.includes(t.studio.analysisReBtn));
  assert.ok(withIdeaHtml.includes('data-testid="save-video-idea-btn"'));
  assert.ok(withIdeaHtml.includes('data-testid="saved-ideas-bar"'));
  assert.ok(withIdeaHtml.includes('data-testid="deep-video-idea-blueprint"'));
  assert.ok(withIdeaHtml.includes('data-testid="deep-idea-spoken-script"'));
  // All 6 structured template sections rendered
  assert.ok(withIdeaHtml.includes(t.studio.videoIdeas.secConceptTitle));
  assert.ok(withIdeaHtml.includes(t.studio.videoIdeas.secPsychologyTitle));
  assert.ok(withIdeaHtml.includes(t.studio.videoIdeas.secHookTitle));
  assert.ok(withIdeaHtml.includes(t.studio.videoIdeas.secFlowTitle));
  assert.ok(withIdeaHtml.includes(t.studio.videoIdeas.secScriptTitle));
  assert.ok(withIdeaHtml.includes(t.studio.videoIdeas.secProductionTitle));
  // Saved idea appears in the switcher bar
  assert.ok(withIdeaHtml.includes('အခန်းကျဉ်းသူတွေအတွက် နေရာမစားတဲ့ မီးပူ'));
  // Zero Thai basket CTAs or legacy Thai SEO bloat
  assert.ok(!withIdeaHtml.includes('ตะกร้าเหลือง'));
  assert.ok(!withIdeaHtml.includes(t.studio.videoIdeas.summaryStrategiesTab));
  assert.ok(!withIdeaHtml.includes(t.studio.videoIdeas.seoPackTab));
  assert.ok(!withIdeaHtml.includes('id="sec-script"'));
  assert.ok(!withIdeaHtml.includes('id="sec-seo"'));

  // Empty state before generating Video Idea still includes the Hint input box
  const emptyHtml = renderToStaticMarkup(
    React.createElement(VideoStudioView, {
      ...commonProps,
      product: makeProduct(false),
      initialSubpage: 'ideas',
    })
  );
  assert.ok(emptyHtml.includes('data-testid="video-idea-hint-input"'));
  assert.ok(emptyHtml.includes(t.studio.analysisBtn));
  assert.ok(emptyHtml.includes(t.studio.videoIdeas.emptyTitle));
});

test('buildExternalAiChatPrompt includes Kalodata deep grounding, Summary Strategies, TikTok SEO Pack, complete 13-Lesson Playbook, and stays paste-safe under 12500 chars', () => {
  const heavyProduct = makeProduct(true);
  heavyProduct.deepInsights = {
    description: 'รายละเอียดสินค้า '.repeat(80),
    highlights: Array.from({ length: 12 }, (_, i) => `Highlight ${i + 1} `.repeat(12)),
    painPoints: Array.from({ length: 12 }, (_, i) => `Pain point ${i + 1} `.repeat(12)),
    usageScenarios: Array.from({ length: 10 }, (_, i) => `Usage scenario ${i + 1} `.repeat(12)),
    fetchedAt: '2026-11-28T00:00:00.000Z',
  };
  const prompt = buildExternalAiChatPrompt(heavyProduct);
  assert.ok(prompt.includes('Saved SiamVisual AI Video Ideas Strategy'));
  assert.ok(prompt.includes('problem_solving'));
  assert.ok(prompt.includes('Video Concept 1'));
  assert.ok(prompt.includes('Kalodata Evidence Summary (EN)'));
  assert.ok(prompt.includes('Summary Strategy — Executive (EN)'));
  assert.ok(prompt.includes('Pack Thai SEO Titles:'));
  assert.ok(prompt.includes('Data Basis:'));
  assert.ok(prompt.includes('Thai SEO Title:'));
  assert.ok(prompt.includes('Saved SiamVisual Deep Video Ideas (Myanmar Audience):'));
  assert.ok(prompt.includes('# 4. 13-LESSON AD STRATEGY PLAYBOOK (COMPACT RULEBOOK)'));
  for (let i = 1; i <= 13; i++) {
    assert.ok(prompt.includes(`- Lesson ${i} (`), `Missing Lesson ${i} in compact playbook`);
  }
  assert.ok(prompt.includes('# 4B. PART 2 — 11-LESSON AI VISUAL ARTIST PLAYBOOK (COMPACT RULEBOOK)'));
  for (let i = 1; i <= 11; i++) {
    assert.ok(
      prompt.includes(`- Visual Lesson ${i} (`),
      `Missing Visual Lesson ${i} in compact Part 2 playbook`
    );
  }
  assert.ok(prompt.includes('# 5. INITIAL CONVERSATION BEHAVIOR'));
  assert.ok(
    prompt.length <= 12500,
    `Expected balanced paste-safe prompt <= 12500 chars even on heavy products, got ${prompt.length}`
  );
});

test('storage merges Idea 1/2/3 plans onto one history entry and round-trips ideaPlansCache in backups', () => {
  const storageMap = new Map<string, string>();
  const mockStorage = {
    getItem: (key: string) => storageMap.get(key) ?? null,
    setItem: (key: string, value: string) => {
      storageMap.set(key, value);
    },
    removeItem: (key: string) => {
      storageMap.delete(key);
    },
  };
  (globalThis as unknown as { localStorage: typeof mockStorage }).localStorage = mockStorage;

  const product = makeProduct(true);
  const plan0 = buildSampleIdeaPlan(product.id);
  const plan1: VideoAdPlan = { ...buildSampleIdeaPlan(product.id), id: 'plan_idea_1', ideaIndex: 1 };
  const plan2: VideoAdPlan = { ...buildSampleIdeaPlan(product.id), id: 'plan_idea_2', ideaIndex: 2 };

  saveIdeaPlanForProduct(product.id, 0, plan0);
  saveIdeaPlanForProduct(product.id, 1, plan1);
  const mergedForProduct = saveIdeaPlanForProduct(product.id, 2, plan2);
  assert.equal(Object.keys(mergedForProduct).length, 3);
  assert.equal(getIdeaPlansForProduct(product.id)[1]?.id, 'plan_idea_1');

  let entries: SavedHistoryEntry[] = [];
  entries = upsertHistoryEntry(entries, {
    id: `prod_${product.id}`,
    savedAt: plan0.createdAt,
    product,
    ideaPlans: { 0: plan0 },
  });
  entries = upsertHistoryEntry(entries, {
    id: `prod_${product.id}`,
    savedAt: plan1.createdAt,
    product,
    ideaPlans: { 1: plan1 },
  });
  assert.equal(entries.length, 1);
  assert.ok(entries[0].ideaPlans?.[0]);
  assert.ok(entries[0].ideaPlans?.[1]);

  const backupJson = JSON.stringify(buildBackupPayload({ entries }));
  persistIdeaPlansCache({});
  assert.deepEqual(loadIdeaPlansCache(), {});

  const parsed = parseBackupFile(backupJson);
  assert.ok(parsed);
  assert.ok(parsed.ideaPlansCache?.[product.id]?.[2]);
  assert.equal(parsed.entries.length, 1);
  assert.ok(parsed.entries[0].ideaPlans?.[1]);
});

test('TikTok SEO tab renders multi-language selector, auto-grow hint box, and complete 5-section SEO pack without filler tags', () => {
  const sysInstruction = buildTikTokSeoSystemInstruction();
  assert.ok(sysInstruction.includes('4-SIGNAL TIKTOK SEARCH INDEXING'));
  assert.ok(sysInstruction.includes('AFFILIATE YELLOW BASKET PRODUCT NAME'));
  assert.ok(sysInstruction.includes('ANY LANGUAGE ALLOWED'));
  assert.ok(sysInstruction.includes('ZERO FILLER SPAM'));

  const sampleSeoPack: ProductTikTokSeoPack = {
    id: 'seo_test_1',
    generatedAt: '2026-11-28T10:00:00.000Z',
    requestedLanguage: 'auto',
    chosenLanguageLabel: {
      my: 'Thai + English Search SEO (ထိုင်း TikTok Shop အကောင်းဆုံး)',
      en: 'Thai + English Search SEO (Optimal Thailand TikTok Shop)',
    },
    strategyRationale: {
      my: 'ထိုင်း TikTok Shop မှာ เตารีดไอน้ำพกพา ရှာဖွေမှုအများဆုံးဖြစ်လို့ ထိုင်း+အင်္ဂလိပ် Search Keywords ကို အဓိကထားထားပါတယ်။',
      en: 'Prioritizes Thai + English buyer search terms where TikTok Shop discovery volume is highest.',
    },
    basketProductNames: [
      'เตารีดไอน้ำพกพา ร้อนไว 15 วิ',
      'Mini Steamer รีดเรียบไม่หยด',
      'เตารีดไอน้ำมินิ พกพาสะดวก',
    ],
    basketProductNamesMeaning: {
      my: 'TikTok ခြင်းဝါချတဲ့အခါ စာလုံး ၃၀ အောက်နဲ့ ဝယ်သူချက်ချင်းနားလည်မယ့် ကုန်ပစ္စည်းနာမည် ၃ မျိုး။',
      en: 'Three concise under-30-char product link titles ready for TikTok Shop yellow basket anchors.',
    },
    titles: [
      'เตารีดไอน้ำพกพา 15 วิ รีดเรียบไม่ง้อโต๊ะรีด',
      'Mini Steamer Pro รีวิวจริง น้ำไม่หยดจริงไหม?',
      'ไอเท็มคนทำงาน รีดเสื้อเชิ้ตตอนเช้าใน 15 วินาที',
      'เตารีดไอน้ำมินิ พกไปเที่ยวหรืออยู่หอก็คุ้ม',
    ],
    titlesMeaning: {
      my: '၁၅ စက္ကန့်အတွင်း ပြန့်ပြီး ရေစက်မကျတဲ့ ခရီးဆောင်ရေနွေးငွေ့မီးပူ ခေါင်းစဉ် ၄ မျိုး။',
      en: 'Four search-indexed titles highlighting 15-second steaming and zero water droplets.',
    },
    caption:
      'เตารีดไอน้ำพกพา Mini Steamer Pro ร้อนไวใน 15 วิ รีดผ้าเรียบทั้งไม้แขวน ไม่ต้องกางโต๊ะรีด เหมาะกับคนอยู่หอและคนทำงานตอนเช้า กดดูรายละเอียดเพิ่มเติมที่ตะกร้าด้านล่างได้เลย',
    captionMeaning: {
      my: '၁၅ စက္ကန့်အတွင်း အပူတက်ပြီး မီးပူခုံမလိုဘဲ ချိတ်လျက်တိုက်နိုင်တဲ့ Mini Steamer Pro ကြော်ငြာစာသား။',
      en: 'Front-loaded search caption highlighting 15s fast heat and hanger steaming for busy mornings.',
    },
    hashtags: {
      broad: ['#ของใช้ในบ้าน', '#รีวิวของดี'],
      niche: ['#เตารีดไอน้ำพกพา', '#เตารีดไอน้ำมินิ', '#ministeamer'],
      buyerIntent: ['#รีวิวเตารีดไอน้ำ', '#ของมันต้องมี', '#ไอเท็มคนทำงาน'],
    },
    searchKeywords: {
      primary: ['เตารีดไอน้ำพกพา', 'mini steamer', 'เตารีดมินิ', 'รีดผ้าไม่ยับ'],
      longTailQueries: [
        'เตารีดไอน้ำพกพา ยี่ห้อไหนดี',
        'เตารีดไอน้ำไม่หยดน้ำ รีวิว',
        'เตารีดสำหรับคนอยู่หอ',
      ],
    },
    algorithmSignals: {
      coverTextOptions: ['เตารีดไอน้ำพกพา 15 วิ', 'รีดเรียบไม่ง้อโต๊ะรีด', 'ทดสอบน้ำหยดจริงไหม?'],
      spokenKeywords: ['เตารีดไอน้ำพกพา', 'ร้อนไว 15 วิ', 'ไม่ต้องกางโต๊ะรีด'],
      pinnedComment: 'ใครอยากดูทดสอบรีดผ้าลินินหรือเสื้อเชิ้ตหนาๆ คอมเมนต์บอกไว้ได้เลยนะคะ',
      postingTip: {
        my: 'မနက် 07:30–09:00 နှင့် ည 19:30–21:30 အတွင်း တင်ပြီး ပထမ ၁၀ မိနစ်အတွင်း Comment များကို ပြန်ဖြေပါ။',
        en: 'Post between 07:30–09:00 or 19:30–21:30 ICT and reply to early questions within 10 minutes.',
      },
    },
  };

  const postText = buildTikTokSeoPostCopyText(sampleSeoPack);
  assert.ok(postText.includes(sampleSeoPack.caption));
  assert.ok(postText.includes('#เตารีดไอน้ำพกพา'));
  assert.ok(postText.includes('#ของมันต้องมี'));

  const baseProduct = makeProduct(true);
  const productWithSeo: ProductItem = {
    ...baseProduct,
    aiAnalysis: {
      ...baseProduct.aiAnalysis!,
      tiktokSeoPack: sampleSeoPack,
    },
  };

  const tMy = TRANSLATIONS.my;
  const seoHtml = renderToStaticMarkup(
    React.createElement(VideoStudioView, {
      product: productWithSeo,
      isSaved: false,
      ideaPlans: {},
      generatingIdeaIndex: null,
      planErrorByIdea: {},
      isEnrichingProduct: false,
      isAnalyzingProduct: false,
      isGeneratingSeoPack: false,
      enrichError: null,
      analysisError: null,
      seoPackError: null,
      cameFromHistory: false,
      language: 'my',
      kalodataStatus: { connected: false, keySource: 'none', maskedKey: null, balance: null },
      kalodataLimits: { maxSpendCredits: null, minBalanceReserve: null, trackedSpentCredits: 0 },
      t: tMy,
      initialSubpage: 'seo',
      onBack: () => {},
      onToggleSave: () => {},
      onGenerateIdeaPlan: () => {},
      onFetchDeepInsights: async () => {},
      onAnalyzeProduct: async () => {},
      onGenerateSeoPack: async () => {},
      onOpenScoreDetails: () => {},
    })
  );

  const fullCopyText = buildTikTokSeoFullCopyText(sampleSeoPack, productWithSeo.thaiTitle, 'my', tMy);
  assert.ok(fullCopyText.includes(tMy.studio.seoTab.secBasketNames));
  assert.ok(fullCopyText.includes('เตารีดไอน้ำพกพา ร้อนไว 15 วิ'));

  assert.ok(seoHtml.includes(tMy.studio.subpages.seo));
  assert.ok(seoHtml.includes('data-testid="tiktok-seo-hint-input"'));
  assert.ok(seoHtml.includes('data-testid="generate-seo-pack-btn"'));
  assert.ok(seoHtml.includes('data-testid="tiktok-seo-pack-blueprint"'));
  assert.ok(seoHtml.includes('data-testid="tiktok-seo-basket-names"'));
  assert.ok(seoHtml.includes('เตารีดไอน้ำพกพา ร้อนไว 15 วิ'));
  assert.ok(seoHtml.includes('data-testid="tiktok-seo-caption-box"'));
  assert.ok(seoHtml.includes('data-testid="copy-seo-post-btn"'));
  assert.ok(seoHtml.includes(tMy.studio.seoTab.languageOptions.auto));
  assert.ok(seoHtml.includes(tMy.studio.seoTab.secBasketNames));
  assert.ok(seoHtml.includes(tMy.studio.seoTab.secTitles));
  assert.ok(seoHtml.includes(tMy.studio.seoTab.secCaption));
  assert.ok(seoHtml.includes(tMy.studio.seoTab.secHashtags));
  assert.ok(seoHtml.includes(tMy.studio.seoTab.secKeywords));
  assert.ok(seoHtml.includes(tMy.studio.seoTab.secSignals));
  assert.ok(seoHtml.includes('#เตารีดไอน้ำพกพา'));

  // Empty state renders cleanly before generation
  const emptySeoHtml = renderToStaticMarkup(
    React.createElement(VideoStudioView, {
      product: makeProduct(false),
      isSaved: false,
      ideaPlans: {},
      generatingIdeaIndex: null,
      planErrorByIdea: {},
      isEnrichingProduct: false,
      isAnalyzingProduct: false,
      isGeneratingSeoPack: false,
      enrichError: null,
      analysisError: null,
      seoPackError: null,
      cameFromHistory: false,
      language: 'en',
      kalodataStatus: { connected: false, keySource: 'none', maskedKey: null, balance: null },
      kalodataLimits: { maxSpendCredits: null, minBalanceReserve: null, trackedSpentCredits: 0 },
      t: TRANSLATIONS.en,
      initialSubpage: 'seo',
      onBack: () => {},
      onToggleSave: () => {},
      onGenerateIdeaPlan: () => {},
      onFetchDeepInsights: async () => {},
      onAnalyzeProduct: async () => {},
      onGenerateSeoPack: async () => {},
      onOpenScoreDetails: () => {},
    })
  );
  assert.ok(emptySeoHtml.includes(TRANSLATIONS.en.studio.seoTab.emptyTitle));
  assert.ok(emptySeoHtml.includes(TRANSLATIONS.en.studio.seoTab.generateBtn));
});

test('Deep Data tab clearly distinguishes fetched vs not-fetched layers and shows empty-result confirmations', () => {
  const partialDeepProduct: ProductItem = {
    ...makeProduct(false),
    deepInsights: {
      description: 'รายละเอียดสินค้าของแท้ 100%',
      fetchedDetails: true,
      fetchedSpecs: true,
      highlights: [],
      fetchedComments: false,
      fetchedAt: '2026-11-29T00:00:00.000Z',
    },
  };

  const tMy = TRANSLATIONS.my;
  const dataHtml = renderToStaticMarkup(
    React.createElement(VideoStudioView, {
      product: partialDeepProduct,
      isSaved: false,
      ideaPlans: {},
      generatingIdeaIndex: null,
      planErrorByIdea: {},
      isEnrichingProduct: false,
      isAnalyzingProduct: false,
      isGeneratingSeoPack: false,
      enrichError: null,
      analysisError: null,
      seoPackError: null,
      cameFromHistory: false,
      language: 'my',
      kalodataStatus: {
        connected: true,
        keySource: 'env',
        maskedKey: 'kd_***',
        balance: { available: 14.6, unit: 'credits', checkedAt: '2026-11-29T00:00:00.000Z' },
      },
      kalodataLimits: { maxSpendCredits: null, minBalanceReserve: null, trackedSpentCredits: 0 },
      t: tMy,
      initialSubpage: 'data',
      onBack: () => {},
      onToggleSave: () => {},
      onGenerateIdeaPlan: () => {},
      onFetchDeepInsights: async () => {},
      onAnalyzeProduct: async () => {},
      onGenerateSeoPack: async () => {},
      onOpenScoreDetails: () => {},
    })
  );

  assert.ok(dataHtml.includes('data-testid="deep-layer-summary"'));
  assert.ok(dataHtml.includes(tMy.studio.deepLayerSummary(2, 3)));
  assert.ok(dataHtml.includes('data-testid="deep-layer-checklist"'));
  assert.ok(dataHtml.includes(tMy.studio.deepLayerFetched));
  assert.ok(dataHtml.includes(tMy.studio.deepLayerFetchedEmpty));
  assert.ok(dataHtml.includes(tMy.studio.deepLayerNotFetched));
  assert.ok(dataHtml.includes(tMy.studio.deepNoSpecsReturned));
  assert.ok(dataHtml.includes(tMy.studio.chatPrompt.title));
  assert.ok(dataHtml.includes(tMy.studio.chatPrompt.copyBtn));
  assert.equal((tMy.studio.subpages as Record<string, string>).prompt, undefined);
});

test('Part 2 VISUAL_ARTIST_LESSONS preserves all 11 lessons and balances cleanly with Part 1 13-lesson Ad Strategy', () => {
  assert.equal(VISUAL_ARTIST_LESSONS.length, 11);
  for (let i = 1; i <= 11; i++) {
    assert.equal(VISUAL_ARTIST_LESSONS[i - 1].lessonNumber, i);
    assert.ok(VISUAL_ARTIST_LESSONS[i - 1].corePrinciples.length >= 4);
  }

  const visualOnlyInstruction = buildVisualArtistSystemInstruction();
  assert.ok(visualOnlyInstruction.includes(VISUAL_ARTIST_AI_ROLE));
  for (let i = 1; i <= 11; i++) {
    assert.ok(
      visualOnlyInstruction.includes(`### Visual Lesson ${i}:`),
      `Missing Part 2 Lesson ${i} in visual artist system instruction`
    );
  }
  assert.ok(visualOnlyInstruction.includes('8-Point'));
  assert.ok(visualOnlyInstruction.includes('9:16'));
  assert.ok(visualOnlyInstruction.includes('One-Plus-One'));

  const balancedInstruction = buildAiProductionBalancedSystemInstruction(
    buildVideoIdeasSystemInstruction()
  );
  // Part 1 (13 lessons) + Myanmar-only guardrails preserved
  for (let i = 1; i <= 13; i++) {
    assert.ok(
      balancedInstruction.includes(`### Lesson ${i}:`),
      `Missing Part 1 Lesson ${i} in balanced instruction`
    );
  }
  assert.ok(balancedInstruction.includes('MYANMAR AUDIENCE ONLY'));
  assert.ok(balancedInstruction.includes('ZERO Thai captions'));
  // Part 2 (11 Visual Artist lessons) harmoniously balanced
  assert.ok(balancedInstruction.includes('PART 2 — BALANCED AI VIDEO & IMAGE PRODUCTION LAYER'));
  assert.ok(balancedInstruction.includes('12–15'));
  assert.ok(balancedInstruction.includes('5–7'));
});

test('VideoStudioView renders 2-mode Production Mode selector and Master Production Sheet with copy-pasteable 9:16 Keyframe & I2V prompts', () => {
  const sampleSheet: AiVisualProductionSheet = {
    id: 'vp_sheet_1',
    generatedAt: '2026-11-29T10:00:00.000Z',
    ideaId: 'idea_deep_1',
    referenceImageMode: 'product_reference_attached',
    projectOverview: {
      productSummary: 'Compact cream-white portable garment steamer with matte rose-gold nozzle plate',
      targetDurationAndFormat: '14s · 6 Shots · 9:16 Vertical',
      visualVibe: 'Crisp Morning Sunlight Commercial UGC',
      referenceImageModeLabel: 'Product Reference Image Attached',
    },
    anchorSheet: {
      productAnchor:
        'Handheld compact matte cream-white garment steamer with smooth brushed metallic rose-gold steam plate, transparent aqua-tinted lower water tank, single circular power button on handle.',
      subjectAndHandAnchor:
        'Mid-20s Southeast Asian woman with natural warm olive skin tone, clean short natural-pink manicured nails, slender fingers.',
      wardrobeAnchor:
        'Relaxed oatmeal-beige linen button-up shirt with sleeves rolled to mid-forearm.',
      environmentAndSurfaceAnchor:
        'Bright minimalist Bangkok condo bedroom with warm white plaster wall and light oak wooden wardrobe rail.',
      globalLightingAndColorLock:
        'Soft diffused morning window side-light from camera-left with warm golden rim light; 60% warm alabaster, 30% light oak and oatmeal linen, 10% cream-white steamer with rose-gold highlight.',
    },
    shots: [
      {
        shotNumber: 1,
        timeRange: '0.0s – 2.2s',
        beatName: 'Visual Hook (Kinetic Impact)',
        syncedScriptBeat: 'ဟဲ့ မနက်အလုပ်နောက်ကျနေပြီဆိုမှ အင်္ကျီကကြေနေတာ ကြုံဖူးတယ်မလား',
        cameraAndSensoryDirection: 'Macro ECU · 45° Side Angle · Crisp Backlit Steam Plume',
        keyframeImagePrompt:
          'Vertical 9:16 commercial macro close-up at a 45-degree side angle capturing a handheld compact matte cream-white garment steamer with a brushed rose-gold steam plate poised millimeters from a deeply creased crisp white cotton shirt collar hanging on a light oak rail, fine sunlit vapor beginning to rise, soft morning window side-light from camera-left, shallow depth of field, natural film grain, clean negative space at top 25%.',
        referenceProductLock:
          'Use the exact product from the attached reference image; preserve shape, color, nozzle proportions, and branding verbatim.',
        i2vMotionPrompt:
          'Smooth downward glide of the steamer head along the wrinkled collar as thick backlit vapor billows outward and creases visibly relax into smooth cotton; subtle slow macro push-in camera move; steady grip with natural fabric physics.',
        transitionAndSfxCue: 'Hard Cut on peak steam burst · Crisp pressurized steam hiss (ASMR)',
        stabilityGuardrail: 'Preserve rigid matte cream housing and exact five-finger natural grip.',
      },
    ],
    qaStatus: '8/8 QA Passed — All anchors locked, 9:16 safe zones clear, single-action motion verified.',
  };

  const productWithVisualSheet = makeProduct(true);
  if (productWithVisualSheet.aiAnalysis?.currentIdea) {
    productWithVisualSheet.aiAnalysis.currentIdea = {
      ...productWithVisualSheet.aiAnalysis.currentIdea,
      productionMode: 'ai_production',
      visualProductionSheet: sampleSheet,
    };
  }

  const tMy = TRANSLATIONS.my;
  const html = renderToStaticMarkup(
    React.createElement(VideoStudioView, {
      product: productWithVisualSheet,
      isSaved: false,
      ideaPlans: {},
      generatingIdeaIndex: null,
      planErrorByIdea: {},
      isEnrichingProduct: false,
      isAnalyzingProduct: false,
      isGeneratingSeoPack: false,
      isGeneratingVisualPrompts: false,
      enrichError: null,
      analysisError: null,
      seoPackError: null,
      visualPromptsError: null,
      cameFromHistory: false,
      language: 'my',
      kalodataStatus: { connected: false, keySource: 'none', maskedKey: null, balance: null },
      kalodataLimits: { maxSpendCredits: null, minBalanceReserve: null, trackedSpentCredits: 0 },
      t: tMy,
      initialSubpage: 'ideas',
      onBack: () => {},
      onToggleSave: () => {},
      onGenerateIdeaPlan: () => {},
      onFetchDeepInsights: async () => {},
      onAnalyzeProduct: async () => {},
      onGenerateVisualPrompts: async () => {},
      onOpenScoreDetails: () => {},
    })
  );

  assert.ok(html.includes('data-testid="production-mode-human"'));
  assert.ok(html.includes('data-testid="production-mode-ai"'));
  assert.ok(html.includes(tMy.studio.videoIdeas.modeHumanLabel));
  assert.ok(html.includes(tMy.studio.videoIdeas.modeAiLabel));
  assert.ok(html.includes(tMy.studio.videoIdeas.modeAiTag));
  assert.ok(html.includes('data-testid="visual-production-sheet-panel"'));
  assert.ok(html.includes('data-testid="ref-mode-attached"'));
  assert.ok(html.includes('data-testid="ref-mode-concept"'));
  assert.ok(html.includes('data-testid="generate-visual-prompts-btn"'));
  assert.ok(html.includes('data-testid="master-production-sheet"'));
  assert.ok(html.includes('data-testid="visual-anchor-sheet"'));
  assert.ok(html.includes('data-testid="visual-shot-card-1"'));
  assert.ok(html.includes('data-testid="copy-keyframe-1"'));
  assert.ok(html.includes('data-testid="copy-motion-1"'));
  assert.ok(html.includes('data-testid="visual-qa-status"'));
  assert.ok(html.includes('8/8 QA Passed'));

  const copyText = buildMasterProductionSheetCopyText(
    sampleSheet,
    productWithVisualSheet.thaiTitle
  );
  assert.ok(copyText.includes('SECTION A: GLOBAL VISUAL ANCHOR SHEET'));
  assert.ok(copyText.includes('SECTION B: SHOT-BY-SHOT PRODUCTION BLOCKS'));
  assert.ok(copyText.includes('SECTION C: INTERNAL SELF-QA'));
  assert.ok(copyText.includes('Use the exact product from the attached reference image'));
  assert.ok(copyText.includes('Smooth downward glide of the steamer head'));
});

test('App-wide UI stays strictly English while Product Studio exposes the MY/EN switch for AI replies only', () => {
  const appSource = fs.readFileSync(path.resolve(process.cwd(), 'src/App.tsx'), 'utf8');
  assert.ok(appSource.includes('const t = TRANSLATIONS.en;'));
  assert.ok(appSource.includes('onToggleAiLanguage='));

  const topBarHtml = renderToStaticMarkup(
    React.createElement(TopBar, {
      activeTab: 'discover',
      onNavigate: () => {},
      theme: 'light',
      onToggleTheme: () => {},
      searchHistoryCount: 1,
      savedCount: 2,
      kalodataStatus: { connected: false, keySource: 'none', maskedKey: null, balance: null },
      kalodataLimits: { maxSpendCredits: null, minBalanceReserve: null, trackedSpentCredits: 0 },
      isKalodataPanelOpen: false,
      onToggleKalodataPanel: () => {},
      t: TRANSLATIONS.en,
    })
  );
  assert.ok(!topBarHtml.includes('data-testid="studio-ai-language-switch"'));
  assert.ok(topBarHtml.includes(TRANSLATIONS.en.nav.discover));

  const studioProduct = makeProduct(true);
  const studioCommonProps = {
    product: studioProduct,
    isSaved: false,
    ideaPlans: {},
    generatingIdeaIndex: null,
    planErrorByIdea: {},
    isEnrichingProduct: false,
    isAnalyzingProduct: false,
    enrichError: null,
    analysisError: null,
    cameFromHistory: false,
    kalodataStatus: { connected: false, keySource: 'none' as const, maskedKey: null, balance: null },
    kalodataLimits: { maxSpendCredits: null, minBalanceReserve: null, trackedSpentCredits: 0 },
    t: TRANSLATIONS.en,
    initialSubpage: 'ideas' as const,
    onBack: () => {},
    onToggleSave: () => {},
    onGenerateIdeaPlan: () => {},
    onFetchDeepInsights: async () => {},
    onAnalyzeProduct: async () => {},
    onOpenScoreDetails: () => {},
    onToggleAiLanguage: () => {},
  };

  // AI reply in Myanmar while Studio UI chrome stays English
  const studioMyAiHtml = renderToStaticMarkup(
    React.createElement(VideoStudioView, {
      ...studioCommonProps,
      language: 'my',
    })
  );
  assert.ok(studioMyAiHtml.includes('data-testid="studio-ai-language-switch"'));
  assert.ok(studioMyAiHtml.includes(TRANSLATIONS.en.studio.subpages.ideas));
  assert.ok(studioMyAiHtml.includes(TRANSLATIONS.en.studio.videoIdeas.secPsychologyTitle));
  assert.ok(studioMyAiHtml.includes(TRANSLATIONS.en.studio.videoIdeas.secScriptTitle));
  assert.ok(studioMyAiHtml.includes('lang="my"'));
  assert.ok(
    studioMyAiHtml.includes(
      'မနက်အလုပ်နောက်ကျနေလည်း ၁၅ စက္ကန့်အတွင်း အင်္ကျီပြန့်စေမယ့် လက်တွေ့ပြကွက်'
    )
  );

  // AI reply switched to English while Studio UI chrome stays English
  const studioEnAiHtml = renderToStaticMarkup(
    React.createElement(VideoStudioView, {
      ...studioCommonProps,
      language: 'en',
    })
  );
  assert.ok(studioEnAiHtml.includes('data-testid="studio-ai-language-switch"'));
  assert.ok(studioEnAiHtml.includes(TRANSLATIONS.en.studio.videoIdeas.secPsychologyTitle));
  assert.ok(studioEnAiHtml.includes(TRANSLATIONS.en.studio.videoIdeas.secScriptTitle));
  assert.ok(studioEnAiHtml.includes('lang="en"'));
  assert.ok(
    studioEnAiHtml.includes('15-Second Morning Rush Wrinkle-Free Demo for Myanmar Commuters')
  );
});




