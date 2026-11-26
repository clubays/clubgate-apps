import {
  BusinessActivityGuidance,
  LifeCategoryRecommendation,
  TaraNumber,
  TaraRecommendations,
} from '../types/astrology';

interface BusinessTemplate {
  id: string;
  activityBn: string;
  activityEn: string;
}

const BUSINESS_ACTIVITIES_LIST: BusinessTemplate[] = [
  { id: 'starting_business', activityBn: 'নতুন ব্যবসা শুরু করা', activityEn: 'Starting a business' },
  { id: 'signing_contract', activityBn: 'চুক্তি স্বাক্ষর করা', activityEn: 'Signing a contract' },
  { id: 'acquiring_customers', activityBn: 'নতুন গ্রাহক অর্জন', activityEn: 'Acquiring customers' },
  { id: 'meeting_investors', activityBn: 'বিনিয়োগকারীদের সাথে সাক্ষাৎ', activityEn: 'Meeting investors' },
  { id: 'raising_funding', activityBn: 'তহবিল সংগ্রহ', activityEn: 'Raising funding' },
  { id: 'launching_products', activityBn: 'নতুন পণ্য বা সেবা উন্মোচন', activityEn: 'Launching products' },
  { id: 'hiring_employees', activityBn: 'কর্মী নিয়োগ', activityEn: 'Hiring employees' },
  { id: 'financial_commitments', activityBn: 'বড় আর্থিক প্রতিশ্রুতি ও বিনিয়োগ', activityEn: 'Making financial commitments' },
  { id: 'marketing_campaigns', activityBn: 'বিপণন ও প্রচারণা অভিযান', activityEn: 'Marketing campaigns' },
  { id: 'strategic_planning', activityBn: 'কৌশলগত পরিকল্পনা', activityEn: 'Strategic planning' },
  { id: 'business_partnerships', activityBn: 'ব্যবসায়িক অংশীদারিত্ব', activityEn: 'Business partnerships' },
];

type ActivityRuleMap = Record<
  string,
  {
    favourable: boolean;
    statusBn: string;
    statusEn: string;
    reasonBn: string;
    reasonEn: string;
    precautionsBn: string;
    precautionsEn: string;
    alternativeBn: string;
    alternativeEn: string;
  }
>;

function buildBusinessActivities(rules: ActivityRuleMap): BusinessActivityGuidance[] {
  return BUSINESS_ACTIVITIES_LIST.map((tpl) => {
    const r = rules[tpl.id];
    return {
      id: tpl.id,
      activityBn: tpl.activityBn,
      activityEn: tpl.activityEn,
      isFavourable: r.favourable,
      statusLabelBn: r.statusBn,
      statusLabelEn: r.statusEn,
      reasonBn: r.reasonBn,
      reasonEn: r.reasonEn,
      precautionsBn: r.precautionsBn,
      precautionsEn: r.precautionsEn,
      alternativeBn: r.alternativeBn,
      alternativeEn: r.alternativeEn,
    };
  });
}

function makeStandardBusinessMatrix(
  tara: TaraNumber,
  tone: 'extremely_favourable' | 'favourable' | 'mixed' | 'caution' | 'high_caution'
): BusinessActivityGuidance[] {
  const isFavourableMap: Record<typeof tone, Record<string, boolean>> = {
    extremely_favourable: {
      starting_business: true,
      signing_contract: true,
      acquiring_customers: true,
      meeting_investors: true,
      raising_funding: true,
      launching_products: true,
      hiring_employees: true,
      financial_commitments: true,
      marketing_campaigns: true,
      strategic_planning: true,
      business_partnerships: true,
    },
    favourable: {
      starting_business: tara === 4 || tara === 8,
      signing_contract: true,
      acquiring_customers: true,
      meeting_investors: true,
      raising_funding: tara === 8,
      launching_products: tara === 4,
      hiring_employees: true,
      financial_commitments: false,
      marketing_campaigns: true,
      strategic_planning: true,
      business_partnerships: tara === 8,
    },
    mixed: {
      starting_business: false,
      signing_contract: false,
      acquiring_customers: true,
      meeting_investors: false,
      raising_funding: false,
      launching_products: false,
      hiring_employees: true,
      financial_commitments: false,
      marketing_campaigns: true,
      strategic_planning: true,
      business_partnerships: false,
    },
    caution: {
      starting_business: false,
      signing_contract: false,
      acquiring_customers: false,
      meeting_investors: false,
      raising_funding: false,
      launching_products: false,
      hiring_employees: false,
      financial_commitments: false,
      marketing_campaigns: false,
      strategic_planning: true,
      business_partnerships: false,
    },
    high_caution: {
      starting_business: false,
      signing_contract: false,
      acquiring_customers: false,
      meeting_investors: false,
      raising_funding: false,
      launching_products: false,
      hiring_employees: false,
      financial_commitments: false,
      marketing_campaigns: false,
      strategic_planning: true,
      business_partnerships: false,
    },
  };

  const favs = isFavourableMap[tone];

  const taraContextBn: Record<TaraNumber, string> = {
    1: 'জন্ম তারায় মন ও চিন্তা নিজের ভেতরে কেন্দ্রীভূত থাকে, তাই বড় বাহ্যিক ঝুঁকির চেয়ে প্রস্তুতি ও পর্যালোচনা বেশি ফলদায়ক।',
    2: 'সম্পৎ তারা অর্থনৈতিক প্রবাহ, সম্পদ সঞ্চয় এবং লাভজনক সমঝোতার জন্য ঐতিহ্যগতভাবে অত্যন্ত শুভ।',
    3: 'বিপৎ তারায় আকস্মিক বাধা বা ভুল বোঝাবুঝির সম্ভাবনা থাকে বলে বড় সিদ্ধান্ত স্থগিত রেখে যাচাই-বাছাই করা শ্রেয়।',
    4: 'ক্ষেম তারা স্থায়িত্ব, নিরাপত্তা ও দীর্ঘমেয়াদি সুফল বয়ে আনে; ধীরস্থির উন্নতির জন্য এটি অনুকূল।',
    5: 'প্রত্যরি তারায় মতভেদ বা প্রতিবন্ধকতা দেখা দিতে পারে, তাই আক্রমণাত্মক সিদ্ধান্তের চেয়ে নথিপত্র ঠিক রাখা উচিত।',
    6: 'সাধক তারা কর্মসিদ্ধি, নতুন সূচনা ও কঠিন লক্ষ্য জয়ের জন্য সর্বাধিক শক্তিশালী অনুকূল যোগ।',
    7: 'নিধন তারায় অপ্রয়োজনীয় ঝুঁকি ও তাড়াহুড়ো ক্ষতি ডেকে আনতে পারে, তাই রক্ষণাবেক্ষণ ও পরিকল্পনায় সীমাবদ্ধ থাকাই ভালো।',
    8: 'মিত্র তারা পারস্পরিক বিশ্বাস, দলগত সমন্বয় ও সম্পর্কভিত্তিক ব্যবসার জন্য অত্যন্ত সহায়ক।',
    9: 'পরম মিত্র তারা শক্তিশালী সমর্থন, বড় সুযোগ গ্রহণ ও দীর্ঘদিনের আটকে থাকা কাজ এগিয়ে নেওয়ার জন্য অসাধারণ।',
  };

  const taraContextEn: Record<TaraNumber, string> = {
    1: 'Janma Tara focuses energy inward; internal preparation and review outperform high-risk external moves.',
    2: 'Sampat Tara traditionally supports wealth creation, commercial stability, and mutually beneficial agreements.',
    3: 'Vipat Tara calls for heightened prudence to avoid preventable delays, miscommunication, or rushed commitments.',
    4: 'Kshema Tara nurtures steady growth, operational security, and reliable long-term outcomes.',
    5: 'Pratyari Tara can bring friction in negotiations; calm documentation and internal alignment work better.',
    6: 'Sadhaka Tara is one of the strongest alignments for initiative, execution, and overcoming challenges.',
    7: 'Naidhana Tara advises against speculative moves; routine consolidation and careful review protect momentum.',
    8: 'Mitra Tara strengthens trust, collaborative outreach, and relationship-driven business progress.',
    9: 'Parama Mitra Tara brings supportive momentum for decisive proposals, partnerships, and breakthroughs.',
  };

  const details: Record<
    string,
    {
      precautionFavBn: string;
      precautionFavEn: string;
      precautionAvoidBn: string;
      precautionAvoidEn: string;
      altBn: string;
      altEn: string;
    }
  > = {
    starting_business: {
      precautionFavBn: 'ব্যবসায়িক নিবন্ধন, মূলধন বাজেট ও আইনি নথি দ্বিগুণ যাচাই করে এগোন।',
      precautionFavEn: 'Verify business registration, cash-flow runway, and legal filings carefully.',
      precautionAvoidBn: 'আজ চূড়ান্ত উদ্বোধন না করে বাজার গবেষণা ও খসড়া ব্যবসায়িক পরিকল্পনা চূড়ান্ত করুন।',
      precautionAvoidEn: 'Avoid formal launch today; refine your business plan and unit economics instead.',
      altBn: 'ব্যবসায়িক মডেল পর্যালোচনা, নাম বা ডোমেইন গবেষণা ও খরচ তালিকা তৈরি করুন।',
      altEn: 'Review business model assumptions, domain research, and startup cost sheets.',
    },
    signing_contract: {
      precautionFavBn: 'প্রতিটি শর্ত, সময়সীমা ও অর্থপ্রদানের ধারা স্পষ্টভাবে পড়ে স্বাক্ষর করুন।',
      precautionFavEn: 'Read all payment terms, exit clauses, and deliverables thoroughly before signing.',
      precautionAvoidBn: 'চূড়ান্ত স্বাক্ষর পিছিয়ে দিয়ে আইনি পরামর্শদাতার সাথে খসড়া পর্যালোচনা করুন।',
      precautionAvoidEn: 'Defer final signatures and conduct a detailed legal and risk review of the draft.',
      altBn: 'পুরোনো চুক্তির নবায়ন শর্তাবলি যাচাই ও খসড়া সংশোধনের কাজ করুন।',
      altEn: 'Audit existing contract renewals and prepare redlines or questions for counsel.',
    },
    acquiring_customers: {
      precautionFavBn: 'গ্রাহকের প্রকৃত সমস্যার সমাধানে মনোযোগ দিন এবং স্পষ্ট প্রতিশ্রুতি দিন।',
      precautionFavEn: 'Focus on measurable client value and set realistic delivery expectations.',
      precautionAvoidBn: 'চাপ প্রয়োগ করে বিক্রয়ের চেষ্টা করবেন না; ফলো-আপ ও সম্পর্ক রক্ষায় মন দিন।',
      precautionAvoidEn: 'Avoid hard-selling tactics; focus on gentle follow-ups and service quality.',
      altBn: 'বর্তমান গ্রাহকদের মতামত সংগ্রহ ও পোর্টফোলিও কেস-স্টাডি সাজান।',
      altEn: 'Collect feedback from current clients and organize case studies or testimonials.',
    },
    meeting_investors: {
      precautionFavBn: 'বাস্তবসম্মত আর্থিক পরিসংখ্যান, বাজারের আকার ও ঝুঁকি-পরিকল্পনা প্রস্তুত রাখুন।',
      precautionFavEn: 'Bring grounded financial metrics, unit economics, and clear risk mitigation.',
      precautionAvoidBn: 'চূড়ান্ত পিচ আজ না করে অভ্যন্তরীণ প্রশ্নোত্তর অনুশীলন ও ডেটা রুম আপডেট করুন।',
      precautionAvoidEn: 'Postpone high-stakes pitches; polish your pitch deck and financial data room.',
      altBn: 'পিচ ডেক সংশোধন, সম্ভাব্য বিনিয়োগকারীদের তালিকা তৈরি ও গবেষণা করুন।',
      altEn: 'Refine pitch slides, update financial projections, and research target investors.',
    },
    raising_funding: {
      precautionFavBn: 'মূল্যায়ন (valuation) ও ইক্যুইটি শর্তাবলি দীর্ঘমেয়াদি স্বার্থ বিবেচনায় যাচাই করুন।',
      precautionFavEn: 'Evaluate valuation, dilution, and governance covenants for long-term health.',
      precautionAvoidBn: 'আবেগপ্রবণ হয়ে অসন্তোষজনক শর্তে তহবিল গ্রহণে সম্মত হবেন না।',
      precautionAvoidEn: 'Avoid committing to unfavourable term sheets or rushed debt obligations.',
      altBn: 'অভ্যন্তরীণ নগদ প্রবাহ (cash flow) উন্নয়ন ও অপ্রয়োজনীয় ব্যয় সংকোচন পরিকল্পনা করুন।',
      altEn: 'Optimize internal cash runway and explore non-dilutive revenue streams.',
    },
    launching_products: {
      precautionFavBn: 'সার্ভার সক্ষমতা, গ্রাহক সহায়তা ও মান নিয়ন্ত্রণ নিশ্চিত করে উন্মোচন করুন।',
      precautionFavEn: 'Confirm QA testing, support readiness, and rollback plans before release.',
      precautionAvoidBn: 'পাবলিক লঞ্চ স্থগিত রেখে ক্লোজড বিটা টেস্টিং ও বাগ ফিক্সিং সম্পন্ন করুন।',
      precautionAvoidEn: 'Hold public rollout; run internal QA, staging checks, and bug fixes.',
      altBn: 'পণ্যের ডকুমেন্টেশন, সহায়িকা ও বিপণন উপকরণ চূড়ান্ত করুন।',
      altEn: 'Finalize product documentation, onboarding guides, and launch assets.',
    },
    hiring_employees: {
      precautionFavBn: 'পদের দায়িত্ব স্পষ্টভাবে উল্লেখ করুন এবং রেফারেন্স যাচাই নিশ্চিত করুন।',
      precautionFavEn: 'Define clear role KPIs, cultural fit, and verify background references.',
      precautionAvoidBn: 'তাড়াহুড়োয় চূড়ান্ত নিয়োগপত্র না দিয়ে প্রাথমিক সাক্ষাৎকার ও দক্ষতা যাচাই করুন।',
      precautionAvoidEn: 'Delay final job offers; conduct structured technical or portfolio screenings.',
      altBn: 'পদের বিবরণ (JD) পরিমার্জন ও বর্তমান দলের কাজের চাপ পর্যালোচনা করুন।',
      altEn: 'Refine job descriptions and assess current team capacity and skill gaps.',
    },
    financial_commitments: {
      precautionFavBn: 'জরুরি তহবিল অক্ষুণ্ণ রেখে বিনিয়োগের ঝুঁকি-সুরক্ষা যাচাই করুন।',
      precautionFavEn: 'Keep liquidity buffers intact and diversify exposure before committing capital.',
      precautionAvoidBn: 'বড় মূলধন ব্যয় বা ফটকা বিনিয়োগ থেকে সম্পূর্ণ বিরত থাকুন।',
      precautionAvoidEn: 'Avoid speculative investments, large capital lock-ins, or unhedged outlays.',
      altBn: 'খরচের হিসাব মিলিয়ে দেখা, বকেয়া চালান যাচাই ও বাজেট সমন্বয় করুন।',
      altEn: 'Reconcile accounts, audit recurring subscriptions, and update quarterly budgets.',
    },
    marketing_campaigns: {
      precautionFavBn: 'সঠিক লক্ষ্যভিত্তিক দর্শক নির্বাচন করুন এবং বার্তায় স্বচ্ছতা রাখুন।',
      precautionFavEn: 'Target well-defined audience segments and track conversion attribution.',
      precautionAvoidBn: 'বিভ্রান্তিকর বা অতিশয়োক্তিপূর্ণ দাবি পরিহার করুন; ছোট পরীক্ষামূলক বাজেট রাখুন।',
      precautionAvoidEn: 'Avoid large ad spends or bold claims; run small A/B creative tests if needed.',
      altBn: 'কন্টেন্ট ক্যালেন্ডার তৈরি, এসইও অডিট ও পুরোনো প্রচারণার ফলাফল বিশ্লেষণ করুন।',
      altEn: 'Build your content calendar, run SEO audits, and analyze past campaign metrics.',
    },
    strategic_planning: {
      precautionFavBn: 'তথ্য-উপাত্তের ভিত্তিতে ত্রৈমাসিক ও বার্ষিক লক্ষ্য নির্ধারণ করুন।',
      precautionFavEn: 'Anchor strategic milestones to concrete data, timelines, and ownership.',
      precautionAvoidBn: 'অতিরিক্ত উচ্চাভিলাষী বা অবাস্তব সময়সীমা নির্ধারণ করবেন না।',
      precautionAvoidEn: 'Avoid overly rigid assumptions; build contingency buffers into roadmaps.',
      altBn: 'প্রতিযোগী বিশ্লেষণ ও পূর্ববর্তী ত্রৈমাসিকের কাজের মূল্যায়ন সম্পন্ন করুন।',
      altEn: 'Conduct competitor benchmarking and retrospective reviews of last quarter.',
    },
    business_partnerships: {
      precautionFavBn: 'অংশীদারদের ভূমিকা, দায়িত্ব ও প্রস্থান নীতি লিখিতভাবে স্পষ্ট রাখুন।',
      precautionFavEn: 'Document roles, equity splits, decision rights, and exit terms clearly.',
      precautionAvoidBn: 'নতুন যৌথ উদ্যোগে মৌখিক প্রতিশ্রুতি বা তাৎক্ষণিক চুক্তি করবেন না।',
      precautionAvoidEn: 'Avoid verbal partnership promises or rushed joint-venture commitments.',
      altBn: 'সম্ভাব্য অংশীদারের পূর্ব-অভিজ্ঞতা ও মূল্যবোধের সামঞ্জস্য নীরবে যাচাই করুন।',
      altEn: 'Perform quiet due diligence and align on long-term values before formalizing.',
    },
  };

  const rules: ActivityRuleMap = {};
  for (const tpl of BUSINESS_ACTIVITIES_LIST) {
    const favourable = favs[tpl.id];
    const d = details[tpl.id];
    rules[tpl.id] = {
      favourable,
      statusBn: favourable ? 'ঐতিহ্যগতভাবে অনুকূল' : 'সতর্কতা / স্থগিত রাখুন',
      statusEn: favourable ? 'Traditionally Favourable' : 'Caution / Defer if Possible',
      reasonBn: favourable
        ? `${taraContextBn[tara]} ফলে "${tpl.activityBn}" কার্যক্রমে ইতিবাচক গতি ও স্পষ্টতা পাওয়ার সম্ভাবনা বেশি।`
        : `${taraContextBn[tara]} তাই "${tpl.activityBn}"-এর মতো গুরুত্বপূর্ণ পদক্ষেপে অতিরিক্ত যাচাই ও ধৈর্য প্রয়োজন।`,
      reasonEn: favourable
        ? `${taraContextEn[tara]} This supports clarity and constructive momentum for ${tpl.activityEn.toLowerCase()}.`
        : `${taraContextEn[tara]} Extra verification and patience are advised before proceeding with ${tpl.activityEn.toLowerCase()}.`,
      precautionsBn: favourable ? d.precautionFavBn : d.precautionAvoidBn,
      precautionsEn: favourable ? d.precautionFavEn : d.precautionAvoidEn,
      alternativeBn: d.altBn,
      alternativeEn: d.altEn,
    };
  }

  return buildBusinessActivities(rules);
}

function buildCategories(
  entries: Record<LifeCategoryRecommendation['id'], Omit<LifeCategoryRecommendation, 'id' | 'titleBn' | 'titleEn'>>
): LifeCategoryRecommendation[] {
  const titles: Record<LifeCategoryRecommendation['id'], { bn: string; en: string }> = {
    business_finance: { bn: 'ব্যবসা ও অর্থনীতি', en: 'Business & Finance' },
    career_productivity: { bn: 'কর্মজীবন ও উৎপাদনশীলতা', en: 'Career & Productivity' },
    relationships: { bn: 'সম্পর্ক ও পরিবার', en: 'Relationships' },
    health_wellness: { bn: 'স্বাস্থ্য ও সুস্থতা', en: 'Health & Wellness' },
    travel: { bn: 'ভ্রমণ', en: 'Travel' },
    education_learning: { bn: 'শিক্ষা ও জ্ঞানার্জন', en: 'Education & Learning' },
    personal_development: { bn: 'ব্যক্তিগত উন্নয়ন', en: 'Personal Development' },
  };
  return (Object.keys(titles) as LifeCategoryRecommendation['id'][]).map((id) => ({
    id,
    titleBn: titles[id].bn,
    titleEn: titles[id].en,
    ...entries[id],
  }));
}

export const TARA_RECOMMENDATIONS: Record<TaraNumber, TaraRecommendations> = {
  1: {
    taraNumber: 1,
    recommendedBn: [
      'চলমান ও অসমাপ্ত কাজগুলো পর্যালোচনা এবং সুশৃঙ্খলভাবে শেষ করা।',
      'আগামী সপ্তাহ বা মাসের কাজের সুস্পষ্ট পরিকল্পনা তৈরি করা।',
      'আত্মপর্যালোচনা, ডায়েরি লেখা ও নিজের লক্ষ্য পুনর্মূল্যায়ন করা।',
      'ব্যক্তিগত ও কর্মক্ষেত্রের ফাইল, নথিপত্র এবং হিসাব গুছিয়ে রাখা।',
    ],
    recommendedEn: [
      'Reviewing existing work and completing pending tasks methodically.',
      'Structured planning for upcoming weekly or monthly milestones.',
      'Self-reflection, journaling, and reassessing personal priorities.',
      'Organizing personal records, files, and ongoing project checklists.',
    ],
    avoidBn: [
      'অপ্রয়োজনীয় ঝুঁকি নেওয়া বা তাড়াহুড়ো করে বড় সিদ্ধান্ত গ্রহণ।',
      'যথাযথ প্রস্তুতি ছাড়া নতুন ও উচ্চ-ঝুঁকিপূর্ণ উদ্যোগ শুরু করা।',
      'আবেগের বশে কারও সাথে তর্কে জড়ানো বা বড় আর্থিক বাজি ধরা।',
    ],
    avoidEn: [
      'Taking unnecessary risks or making impulsive major decisions.',
      'Starting high-risk ventures without thorough preparation.',
      'Emotional debates or speculative financial commitments.',
    ],
    specialAdviceBn:
      'জন্ম তারায় নিজের শক্তি সংরক্ষণ ও পরিষ্কার চিন্তা সবচেয়ে জরুরি। আজ বাইরে দৌড়ঝাঁপের চেয়ে ভেতরের প্রস্তুতি মজবুত করলে পরবর্তী দিনগুলোতে বড় সাফল্য সহজ হবে।',
    specialAdviceEn:
      'Janma Tara rewards mental clarity and energy conservation. Strengthening your internal preparation today sets up stronger execution in upcoming phases.',
    businessFinanceSummaryBn:
      'চলমান প্রকল্প, নগদ প্রবাহ ও বাজেট পর্যালোচনার জন্য ভালো দিন; নতুন বড় বিনিয়োগ বা ঝুঁকিপূর্ণ চুক্তি আজ পরিহার করে যাচাই-বাছাই করুন।',
    businessFinanceSummaryEn:
      'Good for auditing ongoing operations, cash flow, and budgets; defer large risky investments until terms are verified.',
    categories: buildCategories({
      business_finance: {
        summaryBn: 'নতুন ঝুঁকির বদলে চলমান হিসাব-নিকাশ ও পরিকল্পনা পরিমার্জন করুন।',
        summaryEn: 'Focus on budget audits and refining current plans rather than new risks.',
        actionsBn: ['বকেয়া বিল ও চালান যাচাই করুন', 'আগামী মাসের বাজেট খসড়া তৈরি করুন'],
        actionsEn: ['Verify pending invoices', 'Draft next month’s budget'],
      },
      career_productivity: {
        summaryBn: 'জমে থাকা কাজ শেষ করে ডেস্কে শৃঙ্খলা ফিরিয়ে আনার আদর্শ সময়।',
        summaryEn: 'Ideal for clearing backlogs and restoring workflow order.',
        actionsBn: ['পেন্ডিং ইমেইল ও রিপোর্ট শেষ করুন', 'কাজের অগ্রাধিকার তালিকা হালনাগাদ করুন'],
        actionsEn: ['Close pending emails and reports', 'Update priority task lists'],
      },
      relationships: {
        summaryBn: 'সংবেদনশীল আলোচনায় ধৈর্য ধরুন এবং অপরের কথা মনোযোগ দিয়ে শুনুন।',
        summaryEn: 'Practice patience in sensitive conversations and listen attentively.',
        actionsBn: ['পরিবারের সাথে শান্ত সময় কাটান', 'অপ্রয়োজনীয় সমালোচনা এড়িয়ে চলুন'],
        actionsEn: ['Spend quiet time with family', 'Avoid unnecessary criticism'],
      },
      health_wellness: {
        summaryBn: 'শারীরিক ও মানসিক বিশ্রামের ভারসাম্য রক্ষা করুন; পর্যাপ্ত জল পান করুন।',
        summaryEn: 'Balance physical rest and hydration; avoid overexertion.',
        actionsBn: ['হালকা স্ট্রেচিং বা হাঁটাহাঁটি করুন', 'সময়মতো ঘুম ও পুষ্টিকর খাবার নিশ্চিত করুন'],
        actionsEn: ['Light stretching or walking', 'Prioritize sleep and hydration'],
      },
      travel: {
        summaryBn: 'অত্যাবশ্যক ভ্রমণ নিরাপদে ও পর্যাপ্ত সময় হাতে নিয়ে করুন।',
        summaryEn: 'Keep essential travel well-buffered and avoid tight schedules.',
        actionsBn: ['যাত্রার নথি ও টিকেট আগে যাচাই করুন', 'নিরাপত্তা নির্দেশিকা মেনে চলুন'],
        actionsEn: ['Double-check travel documents', 'Leave with extra buffer time'],
      },
      education_learning: {
        summaryBn: 'পূর্বের পড়া বা দক্ষতা ঝালিয়ে নেওয়ার (revision) জন্য দারুণ দিন।',
        summaryEn: 'Great for revising previously learned material and consolidating notes.',
        actionsBn: ['পুরোনো নোটস রিভিশন দিন', 'কঠিন বিষয়গুলো লিখে অনুশীলন করুন'],
        actionsEn: ['Revise older study notes', 'Practice key concepts in writing'],
      },
      personal_development: {
        summaryBn: 'আত্মনিরীক্ষণ ও দীর্ঘমেয়াদি ব্যক্তিগত অভ্যাস গঠনের দিকে নজর দিন।',
        summaryEn: 'Reflect on personal habits and refine long-term self-improvement goals.',
        actionsBn: ['১৫ মিনিট ধ্যান বা নীরব চিন্তা করুন', 'অপ্রয়োজনীয় ডিজিটাল আসক্তি কমান'],
        actionsEn: ['15 minutes of quiet mindfulness', 'Reduce unnecessary screen time'],
      },
    }),
    businessActivities: makeStandardBusinessMatrix(1, 'mixed'),
  },

  2: {
    taraNumber: 2,
    recommendedBn: [
      'আর্থিক পরিকল্পনা, সঞ্চয় ও বিনিয়োগ সংক্রান্ত গবেষণা করা।',
      'ব্যবসায়িক চুক্তি স্বাক্ষর ও লাভজনক সমঝোতা এগিয়ে নেওয়া।',
      'নতুন গ্রাহক অর্জন ও রাজস্ব বৃদ্ধিমূলক কাজে সক্রিয় হওয়া।',
      'বকেয়া অর্থ আদায়, মূল্য নির্ধারণ ও বাণিজ্যিক প্রস্তাব পাঠানো।',
    ],
    recommendedEn: [
      'Financial planning, budgeting, and thorough investment research.',
      'Business agreements and signing well-vetted contracts.',
      'Client acquisition and revenue-generating outreach.',
      'Sending commercial proposals and following up on receivables.',
    ],
    avoidBn: [
      'অহেতুক দ্বিধা বা অকারণ বিলম্বের কারণে ভালো আর্থিক সুযোগ হাতছাড়া করা।',
      'অপরিকল্পিত ও অপব্যয়ী কেনাকাটায় অর্থ নষ্ট করা।',
    ],
    avoidEn: [
      'Missing genuine financial opportunities through unnecessary hesitation.',
      'Wasting resources on impulsive, unplanned spending.',
    ],
    specialAdviceBn:
      'সম্পৎ তারা সমৃদ্ধি ও সুসংহত আর্থিক প্রবাহের প্রতীক। আজ স্পষ্ট হিসাব ও সঠিক গবেষণার ভিত্তিতে নেওয়া বাণিজ্যিক পদক্ষেপ দীর্ঘমেয়াদে সুফল বয়ে আনতে পারে।',
    specialAdviceEn:
      'Sampat Tara symbolizes prosperity and steady resource growth. Well-researched commercial decisions taken with clear numbers today carry strong upside.',
    businessFinanceSummaryBn:
      'ব্যবসা সম্প্রসারণ, গ্রাহক চুক্তি, মূল্য নির্ধারণ ও বিনিয়োগ গবেষণার জন্য অত্যন্ত শুভ দিন। প্রস্তুত থাকলে সিদ্ধান্ত বাস্তবায়নে দ্বিধা করবেন না।',
    businessFinanceSummaryEn:
      'Extremely auspicious for business expansion, client contracts, pricing, and vetted investments. Act decisively when research is solid.',
    categories: buildCategories({
      business_finance: {
        summaryBn: 'চুক্তি স্বাক্ষর, ক্লায়েন্ট অনবোর্ডিং ও আর্থিক পরিকল্পনার শ্রেষ্ঠ সময়।',
        summaryEn: 'Prime day for contracts, client onboarding, and wealth planning.',
        actionsBn: ['গুরুত্বপূর্ণ বাণিজ্যিক প্রস্তাব পাঠান', 'দীর্ঘমেয়াদি সঞ্চয় ও বিনিয়োগ পোর্টফোলিও সাজান'],
        actionsEn: ['Send key commercial proposals', 'Organize long-term investment plans'],
      },
      career_productivity: {
        summaryBn: 'বেতন আলোচনা, পদোন্নতি সংক্রান্ত উপস্থাপনা ও লক্ষ্য পূরণে অনুকূল।',
        summaryEn: 'Favourable for compensation discussions, deliverables, and high-value output.',
        actionsBn: ['মূল কর্মক্ষমতা মেট্রিক উপস্থাপন করুন', 'উচ্চ-প্রভাবশালী প্রকল্প এগিয়ে নিন'],
        actionsEn: ['Present key performance results', 'Push high-impact deliverables'],
      },
      relationships: {
        summaryBn: 'পারিবারিক সমৃদ্ধি ও পারস্পরিক উপহার বা সৌজন্য বিনিময়ের আনন্দময় দিন।',
        summaryEn: 'Warm energy for family harmony, generosity, and shared celebrations.',
        actionsBn: ['প্রিয়জনদের সাথে ভবিষ্যৎ পরিকল্পনা ভাগ করুন', 'সৌহার্দ্যপূর্ণ আচরণ বজায় রাখুন'],
        actionsEn: ['Share future plans with loved ones', 'Express appreciation warmly'],
      },
      health_wellness: {
        summaryBn: 'শক্তি ও প্রাণবন্ততা ভালো থাকবে; পুষ্টিকর খাদ্য ও নিয়মিত ব্যায়াম করুন।',
        summaryEn: 'Vitality is supportive; invest in nutritious food and consistent exercise.',
        actionsBn: ['সুষম খাদ্যাভ্যাস বজায় রাখুন', 'সকালের রোদে হালকা ব্যায়াম করুন'],
        actionsEn: ['Maintain balanced nutrition', 'Morning walk or structured workout'],
      },
      travel: {
        summaryBn: 'ব্যবসায়িক বা পারিবারিক উদ্দেশ্যে ভ্রমণ লাভজনক ও সুখকর হতে পারে।',
        summaryEn: 'Business or family travel tends to be productive and smooth.',
        actionsBn: ['ভ্রমণের সময় ক্লায়েন্ট মিটিং গুছিয়ে নিন', 'আরামদায়ক ও নিরাপদ রুট বেছে নিন'],
        actionsEn: ['Schedule client meetings on trips', 'Choose reliable travel routes'],
      },
      education_learning: {
        summaryBn: 'অর্থনীতি, প্রযুক্তি বা পেশাগত দক্ষতা বৃদ্ধির কোর্সে যুক্ত হওয়ার শুভ সময়।',
        summaryEn: 'Great day to start finance, technical, or career-advancing courses.',
        actionsBn: ['নতুন পেশাদার দক্ষতার পাঠ শুরু করুন', 'প্রয়োগমুখী কেস স্টাডি পড়ুন'],
        actionsEn: ['Enroll in skill-building courses', 'Study practical industry cases'],
      },
      personal_development: {
        summaryBn: 'আত্মবিশ্বাস বাড়বে; সম্পদ ও সময়ের মূল্যবোধ সুদৃঢ় করার দিন।',
        summaryEn: 'Confidence rises; cultivate disciplined stewardship of time and resources.',
        actionsBn: ['কৃতজ্ঞতা ও প্রাচুর্যের মানসিকতা চর্চা করুন', 'আর্থিক সাক্ষরতা বাড়ান'],
        actionsEn: ['Practice gratitude and clarity', 'Expand financial literacy'],
      },
    }),
    businessActivities: makeStandardBusinessMatrix(2, 'extremely_favourable'),
  },

  3: {
    taraNumber: 3,
    recommendedBn: [
      'দৈনন্দিন রুটিন ও নির্ধারিত নিয়মিত কাজ শান্তভাবে সম্পন্ন করা।',
      'গুরুত্বপূর্ণ নথিপত্র ও চুক্তির শর্তাবলি খুঁটিয়ে পর্যালোচনা করা।',
      'সম্ভাব্য ঝুঁকি মূল্যায়ন ও বিকল্প সুরক্ষা পরিকল্পনা তৈরি করা।',
      'কথা ও লিখিত যোগাযোগে বাড়তি স্পষ্টতা ও ভদ্রতা বজায় রাখা।',
    ],
    recommendedEn: [
      'Handling routine tasks and standard daily responsibilities steadily.',
      'Carefully reviewing documents, drafts, and compliance details.',
      'Conducting risk assessments and building contingency safeguards.',
      'Practicing calm, clear, and unambiguous communication.',
    ],
    avoidBn: [
      'অপ্রয়োজনীয় ঝুঁকি নেওয়া বা অনিশ্চিত খাতে তাড়াহুড়োয় বিনিয়োগ।',
      'এড়ানো যায় এমন তর্ক-বিতর্ক বা ভুল বোঝাবুঝি বাড়ানো।',
      'তাড়াহুড়ো করে বড় কোনো আইনি বা ব্যক্তিগত সিদ্ধান্ত চূড়ান্ত করা।',
    ],
    avoidEn: [
      'Unnecessary risks and impulsive financial investments.',
      'Avoidable conflicts, heated debates, or reactive replies.',
      'Rushed major decisions without thorough verification.',
    ],
    specialAdviceBn:
      'বিপৎ তারা মানে ভয় পাওয়া নয়, বরং সতর্ক ও দূরদর্শী হওয়া। গুরুত্বপূর্ণ চিকিৎসা, আইনি বা নিরাপত্তাজনিত দায়িত্ব কখনোই অবহেলা করবেন না—শুধু অপ্রয়োজনীয় ঝুঁকি এড়িয়ে ধীরস্থির থাকুন।',
    specialAdviceEn:
      'Vipat Tara calls for prudence, not fear. Never neglect essential medical, legal, or safety duties—simply avoid needless risks and double-check details.',
    businessFinanceSummaryBn:
      'নতুন বিনিয়োগ বা বড় চুক্তি স্বাক্ষর আজ স্থগিত রেখে ঝুঁকি বিশ্লেষণ, ব্যাকআপ পরিকল্পনা এবং চলমান কাজের মান যাচাইয়ে মন দিন।',
    businessFinanceSummaryEn:
      'Pause speculative investments and major signings; focus on risk audits, backups, and quality assurance.',
    categories: buildCategories({
      business_finance: {
        summaryBn: 'নতুন অর্থলগ্নি থেকে বিরত থেকে খরচ ও ঝুঁকি পর্যালোচনা করুন।',
        summaryEn: 'Hold new capital outlays and focus on auditing expenses and risks.',
        actionsBn: ['লেনদেনের রসিদ ও হিসাব মিলিয়ে নিন', 'চুক্তির ঝুঁকিপূর্ণ ধারা চিহ্নিত করুন'],
        actionsEn: ['Reconcile transaction logs', 'Flag risky clauses in drafts'],
      },
      career_productivity: {
        summaryBn: 'জটিল পরীক্ষা-নিরীক্ষার বদলে নিয়মিত রুটিন কাজে মনোনিবেশ করুন।',
        summaryEn: 'Stick to well-defined routine tasks and avoid last-minute pivots.',
        actionsBn: ['কাজের ব্যাকআপ সংরক্ষণ করুন', 'ইমেইল পাঠানোর আগে প্রাপক ও তথ্য যাচাই করুন'],
        actionsEn: ['Back up important files', 'Double-check emails before sending'],
      },
      relationships: {
        summaryBn: 'কথা বলার সময় সংযত থাকুন; সামান্য বিষয়ে ভুল বোঝাবুঝি হতে পারে।',
        summaryEn: 'Choose words thoughtfully to prevent minor misunderstandings.',
        actionsBn: ['তাৎক্ষণিক প্রতিক্রিয়া না দিয়ে বিরতি নিন', 'বয়োজ্যেষ্ঠদের প্রতি যত্নশীল থাকুন'],
        actionsEn: ['Pause before reacting emotionally', 'Check in gently with loved ones'],
      },
      health_wellness: {
        summaryBn: 'যানবাহন চালনা, সিঁড়ি ও যন্ত্রপাতি ব্যবহারে বাড়তি সতর্কতা অবলম্বন করুন।',
        summaryEn: 'Exercise extra care while driving, commuting, or handling equipment.',
        actionsBn: ['নিয়মিত ওষুধ ও চিকিৎসকের পরামর্শ মেনে চলুন', 'হালকা ও সহজপাচ্য খাবার খান'],
        actionsEn: ['Follow prescribed medical routines', 'Eat light, easily digestible meals'],
      },
      travel: {
        summaryBn: 'অপ্রয়োজনীয় ভ্রমণ সম্ভব হলে পিছিয়ে দিন; জরুরি যাত্রায় অতিরিক্ত সময় রাখুন।',
        summaryEn: 'Defer non-essential trips if flexible; allow extra transit time for essential travel.',
        actionsBn: ['গাড়ির নিরাপত্তা ও আবহাওয়া যাচাই করুন', 'জরুরি যোগাযোগ নম্বর সাথে রাখুন'],
        actionsEn: ['Check vehicle & weather status', 'Keep emergency contacts handy'],
      },
      education_learning: {
        summaryBn: 'ত্রুটি সংশোধন, প্রুফরিডিং ও দুর্বল অধ্যায়গুলো ঝালিয়ে নেওয়ার উপযুক্ত দিন।',
        summaryEn: 'Good day for proofreading, debugging errors, and strengthening weak topics.',
        actionsBn: ['ভুলগুলো চিহ্নিত করে সংশোধন করুন', 'ধীরস্থিরভাবে মূল ধারণা পড়ুন'],
        actionsEn: ['Review and correct past mistakes', 'Read core concepts calmly'],
      },
      personal_development: {
        summaryBn: 'ধৈর্য, আবেগ নিয়ন্ত্রণ ও সংকট ব্যবস্থাপনা শেখার উত্তম অনুশীলন।',
        summaryEn: 'Practice patience, composure, and calm problem-solving under pressure.',
        actionsBn: ['গভীর শ্বাস-প্রশ্বাসের ব্যায়াম করুন', 'পরিস্থিতি নিরপেক্ষভাবে দেখুন'],
        actionsEn: ['Practice calm breathing exercises', 'View situations objectively'],
      },
    }),
    businessActivities: makeStandardBusinessMatrix(3, 'caution'),
  },

  4: {
    taraNumber: 4,
    recommendedBn: [
      'সুস্থ ও আনন্দদায়ক ভ্রমণ বা ভ্রমণের পরিকল্পনা করা।',
      'পরিবারের সদস্যদের সাথে সময় কাটানো ও ঘরোয়া কাজ সম্পন্ন করা।',
      'স্বাস্থ্য, যোগব্যায়াম ও সুস্থতার রুটিন শুরু বা জোরদার করা।',
      'দীর্ঘমেয়াদি স্থিতিশীলতার জন্য পরিকল্পনা ও ব্যবস্থা গ্রহণ করা।',
    ],
    recommendedEn: [
      'Safe travel and well-organized journeys.',
      'Family activities, home harmony, and strengthening bonds.',
      'Health, fitness, and restorative wellness routines.',
      'Long-term planning aimed at lasting stability.',
    ],
    avoidBn: [
      'অতিরিক্ত কাজের চাপ নেওয়া বা ক্ষমতার বাইরে প্রতিশ্রুতি দেওয়া।',
      'অযথা মানসিক অস্থিরতা তৈরি করা।',
    ],
    avoidEn: [
      'Unnecessary stress and overcommitting your schedule.',
      'Creating needless anxiety over minor delays.',
    ],
    specialAdviceBn:
      'ক্ষেম তারা মানে নিরাপত্তা, স্বস্তি ও স্থায়িত্ব। আজকের দিনটি জীবনের ভিত্তি মজবুত করার, নিজের ও পরিবারের সুস্থতা নিশ্চিত করার এবং স্থায়ী উন্নতির পরিকল্পনা করার জন্য চমৎকার।',
    specialAdviceEn:
      'Kshema Tara brings safety, comfort, and steady growth. Use today to reinforce stability, nurture health, and build durable foundations.',
    businessFinanceSummaryBn:
      'দীর্ঘমেয়াদি স্থায়িত্ব, গ্রাহক সেবা উন্নয়ন, কর্মী কল্যাণ এবং নিরাপদ সঞ্চয়ের জন্য শুভ। ঝুঁকিপূর্ণ ফটকা কারবার এড়িয়ে টেকসই উন্নতিতে মন দিন।',
    businessFinanceSummaryEn:
      'Auspicious for sustainable growth, customer retention, team well-being, and stable savings over speculative bets.',
    categories: buildCategories({
      business_finance: {
        summaryBn: 'স্থিতিশীল আয়, গ্রাহক সম্পর্ক রক্ষা ও দীর্ঘমেয়াদি পরিকল্পনার জন্য অনুকূল।',
        summaryEn: 'Supportive for steady revenue, client retention, and stable planning.',
        actionsBn: ['পুরোনো গ্রাহকদের সাথে সম্পর্ক ঝালিয়ে নিন', 'দীর্ঘমেয়াদি নিরাপত্তা তহবিল গড়ুন'],
        actionsEn: ['Reconnect with loyal clients', 'Strengthen reserve funds'],
      },
      career_productivity: {
        summaryBn: 'সহকর্মীদের সাথে সুসম্পর্ক ও স্থির গতিতে কাজ এগিয়ে নেওয়ার দিন।',
        summaryEn: 'Steady pace, constructive teamwork, and reliable delivery.',
        actionsBn: ['দীর্ঘমেয়াদি প্রকল্পের ভিত্তি সাজান', 'দলের সাথে সহানুভূতিশীল সমন্বয় রাখুন'],
        actionsEn: ['Lay foundations for long-term projects', 'Collaborate calmly with peers'],
      },
      relationships: {
        summaryBn: 'পারিবারিক শান্তি, পারস্পরিক যত্ন ও আন্তরিক কথোপকথনের জন্য শুভ।',
        summaryEn: 'Warm, harmonious atmosphere for family bonding and sincere talks.',
        actionsBn: ['পরিবারের সাথে একসাথে আহার বা আড্ডা দিন', 'পুরোনো বন্ধুর খোঁজ নিন'],
        actionsEn: ['Share a meal with family', 'Check in on a trusted friend'],
      },
      health_wellness: {
        summaryBn: 'নতুন স্বাস্থ্য রুটিন, চিকিৎসা পরামর্শ বা ফিটনেস পরিকল্পনা শুরুর উত্তম দিন।',
        summaryEn: 'Excellent day for wellness checkups, fitness routines, and recovery.',
        actionsBn: ['নতুন ব্যায়াম বা হাঁটার অভ্যাস গড়ুন', 'মানসিক প্রশান্তির জন্য প্রকৃতির কাছাকাছি থাকুন'],
        actionsEn: ['Start a consistent exercise routine', 'Spend time outdoors in fresh air'],
      },
      travel: {
        summaryBn: 'ভ্রমণের জন্য অত্যন্ত শুভ সময়; যাত্রা স্বস্তিদায়ক ও নিরাপদ হওয়ার যোগ।',
        summaryEn: 'Very favourable for travel, offering smooth and comfortable journeys.',
        actionsBn: ['পারিবারিক বা কর্মক্ষেত্রের ভ্রমণ সম্পন্ন করুন', 'ভ্রমণ পরিকল্পনা চূড়ান্ত করুন'],
        actionsEn: ['Take planned family or work trips', 'Finalize upcoming itineraries'],
      },
      education_learning: {
        summaryBn: 'শান্ত মনে গভীর অধ্যয়ন ও দীর্ঘমেয়াদি পাঠ্যক্রম সাজানোর উপযুক্ত দিন।',
        summaryEn: 'Peaceful focus for deep study and structuring long-term learning.',
        actionsBn: ['নীরব পরিবেশে গভীরভাবে পড়ুন', 'অধ্যয়নের স্থায়ী রুটিন তৈরি করুন'],
        actionsEn: ['Study in a quiet environment', 'Build a sustainable study schedule'],
      },
      personal_development: {
        summaryBn: 'মানসিক শান্তি, সন্তুষ্টি ও জীবনের ভারসাম্য গড়ে তোলার সুন্দর দিন।',
        summaryEn: 'Cultivate inner calm, gratitude, and healthy work-life balance.',
        actionsBn: ['জীবনের ইতিবাচক দিকগুলো লিখে রাখুন', 'ঘরের পরিবেশ পরিচ্ছন্ন রাখুন'],
        actionsEn: ['Journal positive milestones', 'Declutter your living space'],
      },
    }),
    businessActivities: makeStandardBusinessMatrix(4, 'favourable'),
  },

  5: {
    taraNumber: 5,
    recommendedBn: [
      'আইনি নথিপত্র, নীতিমালা ও চুক্তি খুঁটিয়ে পর্যালোচনা করা।',
      'বকেয়া বা অমীমাংসিত সমস্যা শান্তভাবে ও যুক্তিসঙ্গতভাবে সমাধান করা।',
      'বাহ্যিক প্রচারণার বদলে অভ্যন্তরীণ পরিকল্পনা ও প্রক্রিয়া ঠিক করা।',
      'যেকোনো আলোচনায় নম্র, ধীরস্থির ও তথ্যভিত্তিক অবস্থান নেওয়া।',
    ],
    recommendedEn: [
      'Reviewing legal documents, policies, and compliance terms.',
      'Resolving pending issues calmly with factual documentation.',
      'Internal operational planning rather than external confrontation.',
      'Approaching negotiations carefully with patience and clarity.',
    ],
    avoidBn: [
      'অপ্রয়োজনীয় তর্ক-বিতর্ক বা ব্যক্তিগত অহংকারজনিত সংঘাত।',
      'আক্রমণাত্মক দরকষাকষি বা প্রতিপক্ষকে চাপে ফেলার চেষ্টা।',
      'হুট করে নেওয়া বড় আইনি বা ব্যবসায়িক সিদ্ধান্ত।',
    ],
    avoidEn: [
      'Unnecessary arguments or ego-driven disputes.',
      'Aggressive negotiations or confrontational demands.',
      'Impulsive legal, contractual, or business commitments.',
    ],
    specialAdviceBn:
      'প্রত্যরি তারায় সামান্য বিষয়ে মতবিরোধ বা বাধার সম্মুখীন হওয়ার প্রবণতা থাকে। আজ যুক্তি ও ধৈর্য ধরে নিজের নথিপত্র ও অভ্যন্তরীণ প্রস্তুতি ঠিক রাখলে যেকোনো বাধা সহজেই কাটিয়ে ওঠা যায়।',
    specialAdviceEn:
      'Pratyari Tara can surface friction or opposing viewpoints. Keep discussions factual, calm, and well-documented rather than forcing outcomes.',
    businessFinanceSummaryBn:
      'আক্রমণাত্মক চুক্তি বা তহবিল আলোচনা স্থগিত রেখে কমপ্লায়েন্স, ট্যাক্স, আইনি কাগজপত্র ও অভ্যন্তরীণ কাজের ত্রুটি সংশোধনে মনোযোগ দিন।',
    businessFinanceSummaryEn:
      'Pause aggressive deals; focus on legal compliance, internal audits, and resolving existing operational bottlenecks.',
    categories: buildCategories({
      business_finance: {
        summaryBn: 'আইনি, হিসাব ও চুক্তিভিত্তিক নথিপত্র যাচাই করার উপযুক্ত সময়।',
        summaryEn: 'Review compliance, tax records, and contract terms carefully.',
        actionsBn: ['বকেয়া বিরোধ শান্তভাবে মিটিয়ে নিন', 'চুক্তির সূক্ষ্ম শর্তগুলো পড়ুন'],
        actionsEn: ['Settle pending disputes amicably', 'Audit fine print on agreements'],
      },
      career_productivity: {
        summaryBn: 'অফিস রাজনীতি বা মতবিরোধ এড়িয়ে নিজ দায়িত্ব নিখুঁতভাবে পালন করুন।',
        summaryEn: 'Steer clear of workplace friction and focus on precise execution.',
        actionsBn: ['সব সিদ্ধান্ত লিখিত ইমেইলে নিশ্চিত করুন', 'একাকী গভীর মনোযোগের কাজ বেছে নিন'],
        actionsEn: ['Document agreements in writing', 'Prioritize solo deep-work tasks'],
      },
      relationships: {
        summaryBn: 'পুরোনো অভিমান বা মতপার্থক্য আলোচনার সময় কণ্ঠস্বর নরম রাখুন।',
        summaryEn: 'Keep tone gentle when addressing sensitive differences or past friction.',
        actionsBn: ['বিরোধ এড়িয়ে গঠনমূলক সংলাপ করুন', 'দোষারোপের বদলে সমাধান খুঁজুন'],
        actionsEn: ['Focus on solutions over blame', 'Avoid escalating minor disagreements'],
      },
      health_wellness: {
        summaryBn: 'মানসিক চাপ রক্তচাপ বা ঘুমে প্রভাব ফেলতে পারে; রিল্যাক্সেশন চর্চা করুন।',
        summaryEn: 'Manage stress intentionally to protect sleep and blood pressure.',
        actionsBn: ['ক্যাফেইন বা অতিরিক্ত উত্তেজক পানীয় কমান', 'হালকা প্রাণায়াম বা মেডিটেশন করুন'],
        actionsEn: ['Limit excess caffeine', 'Practice calming breathwork'],
      },
      travel: {
        summaryBn: 'যাত্রাপথে সময়সূচি বা ট্রাফিক বিলম্বের জন্য মানসিক প্রস্তুতি রাখুন।',
        summaryEn: 'Prepare for minor transit delays and keep itineraries flexible.',
        actionsBn: ['বিকল্প রুট জেনে বের হোন', 'গুরুত্বপূর্ণ মিটিংয়ের আগে হাতে সময় রাখুন'],
        actionsEn: ['Check alternate routes', 'Build buffer time before meetings'],
      },
      education_learning: {
        summaryBn: 'সমালোচনামূলক বিশ্লেষণ, গবেষণা ও বিতর্কের প্রস্তুতির জন্য ভালো দিন।',
        summaryEn: 'Strong for critical analysis, research verification, and counter-arguments.',
        actionsBn: ['গবেষণাপত্র ও তথ্যের উৎস যাচাই করুন', 'জটিল প্রশ্নের উত্তর তৈরি করুন'],
        actionsEn: ['Verify research sources', 'Prepare structured answers for reviews'],
      },
      personal_development: {
        summaryBn: 'আত্মনিয়ন্ত্রণ ও ভিন্ন মতের প্রতি সহনশীলতা বাড়ানোর চমৎকার সুযোগ।',
        summaryEn: 'Strengthen emotional regulation and patience toward differing viewpoints.',
        actionsBn: ['তাৎক্ষণিক রাগ বা বিরক্তি সংযত করুন', 'নীরব পর্যবেক্ষণ চর্চা করুন'],
        actionsEn: ['Practice pausing before reacting', 'Observe situations with detachment'],
      },
    }),
    businessActivities: makeStandardBusinessMatrix(5, 'caution'),
  },

  6: {
    taraNumber: 6,
    recommendedBn: [
      'নতুন প্রকল্প, ব্যবসা বা গুরুত্বপূর্ণ উদ্যোগ শুরু করা।',
      'গুরুত্বপূর্ণ মিটিং, উপস্থাপনা ও সিদ্ধান্তমূলক আলোচনা করা।',
      'ব্যবসায়িক লক্ষ্য অর্জন ও কঠিন সমস্যার কার্যকর সমাধান বের করা।',
      'কর্মজীবনে উন্নতি, পদোন্নতি বা নতুন দায়িত্ব গ্রহণের উদ্যোগ নেওয়া।',
    ],
    recommendedEn: [
      'Starting new projects and launching meaningful initiatives.',
      'Conducting important meetings and high-impact presentations.',
      'Achieving key business goals and solving difficult problems.',
      'Pursuing career advancement and leadership milestones.',
    ],
    avoidBn: [
      'গড়িমসি (procrastination) করে সুবর্ণ সময় নষ্ট করা।',
      'মনোযোগ হারিয়ে অপ্রয়োজনীয় কাজে সময় ব্যয় করা।',
    ],
    avoidEn: [
      'Procrastination and delaying prepared action.',
      'Losing focus on scattered, low-priority distractions.',
    ],
    specialAdviceBn:
      'সাধক তারা মানেই কর্মসিদ্ধি ও সাফল্য। আজ আপনার উদ্যম ও পরিশ্রম সঠিক পথে পরিচালিত হলে বড় বাধা অতিক্রম করে দৃশ্যমান অর্জন সম্ভব। সুযোগের সদ্ব্যবহার করুন।',
    specialAdviceEn:
      'Sadhaka Tara represents accomplishment and mastery. Channel your focus directly into high-priority goals today—decisive effort yields tangible results.',
    businessFinanceSummaryBn:
      'নতুন পণ্য উন্মোচন, বিনিয়োগকারী মিটিং, বড় চুক্তি ও কৌশলগত সম্প্রসারণের জন্য বছরের অন্যতম সেরা সময়। আত্মবিশ্বাসের সাথে পদক্ষেপ নিন।',
    businessFinanceSummaryEn:
      'One of the strongest days for product launches, investor meetings, strategic deals, and expansion.',
    categories: buildCategories({
      business_finance: {
        summaryBn: 'নতুন উদ্যোগ, চুক্তি স্বাক্ষর ও ব্যবসায়িক সম্প্রসারণের শ্রেষ্ঠ দিন।',
        summaryEn: 'Peak day for launching initiatives, signing deals, and scaling revenue.',
        actionsBn: ['নতুন প্রকল্পের আনুষ্ঠানিক সূচনা করুন', 'বিনিয়োগকারী বা মূল ক্লায়েন্টের সাথে বসুন'],
        actionsEn: ['Kick off key initiatives', 'Meet high-priority clients or investors'],
      },
      career_productivity: {
        summaryBn: 'জটিল কাজ সম্পন্ন করা এবং নেতৃত্বের দক্ষতা দেখানোর অসাধারণ সুযোগ।',
        summaryEn: 'Exceptional focus for solving tough problems and leading key deliverables.',
        actionsBn: ['সবচেয়ে কঠিন কাজটি সবার আগে শেষ করুন', 'নতুন আইডিয়া উর্ধ্বতনদের সামনে রাখুন'],
        actionsEn: ['Tackle your hardest task first', 'Pitch constructive proposals at work'],
      },
      relationships: {
        summaryBn: 'উদ্দেশ্যমূলক ও ইতিবাচক আলোচনায় সম্পর্ক আরও মজবুত হবে।',
        summaryEn: 'Goal-oriented, supportive conversations strengthen mutual respect.',
        actionsBn: ['একসাথে নতুন কোনো পারিবারিক লক্ষ্য ঠিক করুন', 'প্রিয়জনদের উৎসাহ দিন'],
        actionsEn: ['Set shared family goals', 'Encourage loved ones’ ambitions'],
      },
      health_wellness: {
        summaryBn: 'শারীরিক কর্মক্ষমতা ও ইচ্ছাশক্তি তুঙ্গে থাকবে; চ্যালেঞ্জিং ওয়ার্কআউট করতে পারেন।',
        summaryEn: 'Strong willpower and energy—great for disciplined fitness goals.',
        actionsBn: ['নতুন ফিটনেস চ্যালেঞ্জ বা স্বাস্থ্য অভ্যাস শুরু করুন', 'শক্তির সঠিক ব্যবহার করুন'],
        actionsEn: ['Start a disciplined workout plan', 'Maintain steady hydration'],
      },
      travel: {
        summaryBn: 'কাজের উদ্দেশ্যে ভ্রমণ ও লক্ষ্যভিত্তিক সফর অত্যন্ত সফল হওয়ার যোগ।',
        summaryEn: 'Purposeful business and goal-oriented travel brings strong outcomes.',
        actionsBn: ['গুরুত্বপূর্ণ মিটিং বা মাঠপর্যায়ের সফরে বের হতে পারেন', 'সময়সূচি সুবিন্যস্ত রাখুন'],
        actionsEn: ['Undertake important work trips', 'Keep schedules crisp and purposeful'],
      },
      education_learning: {
        summaryBn: 'কঠিন বিষয় আয়ত্ত করা, পরীক্ষা দেওয়া বা নতুন গবেষণা শুরুর চমৎকার সময়।',
        summaryEn: 'Ideal for mastering complex subjects, exams, and starting research.',
        actionsBn: ['দুরূহ অধ্যায়গুলো আজই পড়ে ফেলুন', 'প্রজেক্ট বা থিসিসের কাজ শুরু করুন'],
        actionsEn: ['Master challenging topics today', 'Begin new research or projects'],
      },
      personal_development: {
        summaryBn: 'দৃঢ় সংকল্প গ্রহণ ও নিজের দক্ষতা প্রমাণ করার এক অনন্য দিন।',
        summaryEn: 'Commit to bold personal milestones and disciplined execution.',
        actionsBn: ['৯০ দিনের ব্যক্তিগত লক্ষ্য নির্ধারণ করুন', 'অলসতা ঝেড়ে কাজে নামুন'],
        actionsEn: ['Define a 90-day personal milestone', 'Take immediate action on priorities'],
      },
    }),
    businessActivities: makeStandardBusinessMatrix(6, 'extremely_favourable'),
  },

  7: {
    taraNumber: 7,
    recommendedBn: [
      'দৈনন্দিন নির্ধারিত ও রুটিন দায়িত্ব নিষ্ঠার সাথে পালন করা।',
      'চলমান প্রকল্পগুলো ধীরস্থিরভাবে পর্যালোচনা ও ত্রুটি যাচাই করা।',
      'অফিস, ঘর ও কর্মক্ষেত্র পরিষ্কার-পরিচ্ছন্ন ও সুশৃঙ্খল করা।',
      'শারীরিক বিশ্রাম নেওয়া, নীরব থাকা ও আত্মসমীক্ষা করা।',
    ],
    recommendedEn: [
      'Fulfilling routine responsibilities steadily and carefully.',
      'Reviewing existing projects and checking for hidden flaws.',
      'Organizing workspace, archives, and clearing digital clutter.',
      'Prioritizing rest, quiet reflection, and energy preservation.',
    ],
    avoidBn: [
      'অপ্রয়োজনীয় ঝুঁকি নেওয়া ও ফটকা বা অনিশ্চিত বিনিয়োগ।',
      'তাড়াহুড়ো করে বড় কোনো প্রতিশ্রুতি বা চুক্তি স্বাক্ষর করা।',
      'যথাযথ প্রস্তুতি ছাড়া নতুন কোনো ব্যবসা বা অভিযান শুরু করা।',
    ],
    avoidEn: [
      'Unnecessary risks and speculative financial investments.',
      'Rushed major commitments or high-stakes contracts.',
      'Starting new ventures without thorough preparation.',
    ],
    specialAdviceBn:
      'নিধন তারা ঐতিহ্যগতভাবে বড় নতুন সূচনা বা ঝুঁকির পরিবর্তে পুরোনো কাজ গুছিয়ে নেওয়া ও বিশ্রামের নির্দেশ দেয়। জরুরি স্বাস্থ্যসেবা, আইনি দায়িত্ব ও নিরাপত্তা নিয়ম যথাযথভাবে মেনে চলুন; অহেতুক ভয় না পেয়ে শান্ত ও সতর্ক থাকুন।',
    specialAdviceEn:
      'Naidhana Tara traditionally favours consolidation, rest, and routine over bold new risks. Never neglect medical, legal, or safety responsibilities—stay calm, prudent, and grounded.',
    businessFinanceSummaryBn:
      'নতুন মূলধন বিনিয়োগ, চুক্তি স্বাক্ষর বা লঞ্চ আজ এড়িয়ে চলুন। পুরোনো ফাইল অডিট, ব্যাকআপ নেওয়া ও চলমান সেবা সচল রাখার ওপর জোর দিন।',
    businessFinanceSummaryEn:
      'Defer new capital outlays, signings, or launches today. Focus on internal audits, backups, and maintaining existing operations.',
    categories: buildCategories({
      business_finance: {
        summaryBn: 'সুরক্ষামূলক অবস্থান নিন; বড় লেনদেন ও ফটকা বিনিয়োগ স্থগিত রাখুন।',
        summaryEn: 'Adopt a defensive posture; defer major commitments and speculation.',
        actionsBn: ['সকল আর্থিক তথ্যের ব্যাকআপ রাখুন', 'অপ্রয়োজনীয় খরচ চিহ্নিত করে বন্ধ করুন'],
        actionsEn: ['Back up financial records', 'Identify and trim wasteful expenses'],
      },
      career_productivity: {
        summaryBn: 'নতুন কিছু প্রমাণের চেয়ে নির্ভুলভাবে রুটিন কাজ শেষ করাই বুদ্ধিমানের।',
        summaryEn: 'Prioritize accuracy in routine deliverables over ambitious pivots.',
        actionsBn: ['চলমান কাজের ভুল-ভ্রান্তি সংশোধন করুন', 'কাগজপত্র ও কোড আর্কাইভ গুছিয়ে রাখুন'],
        actionsEn: ['Fix bugs and polish existing work', 'Organize documentation and archives'],
      },
      relationships: {
        summaryBn: 'শান্ত ও সহানুভূতিশীল থাকুন; গুরুতর পারিবারিক সিদ্ধান্ত আজ না নেওয়াই ভালো।',
        summaryEn: 'Keep interactions gentle; defer heavy relationship decisions.',
        actionsBn: ['কথা বলার চেয়ে মনোযোগ দিয়ে শুনুন', 'পরিবারের প্রবীণ ও শিশুদের যত্ন নিন'],
        actionsEn: ['Listen more than you speak', 'Care gently for family members'],
      },
      health_wellness: {
        summaryBn: 'পর্যাপ্ত ঘুম, বিশ্রাম ও নিয়মিত চিকিৎসা/ওষুধ গ্রহণে কোনো ছাড় দেবেন না।',
        summaryEn: 'Prioritize rest, sleep, and strict adherence to medical advice.',
        actionsBn: ['অতিরিক্ত শারীরিক ধকল এড়িয়ে চলুন', 'সুষম খাবার ও পর্যাপ্ত বিশ্রাম নিন'],
        actionsEn: ['Avoid exhausting physical strain', 'Prioritize restorative sleep'],
      },
      travel: {
        summaryBn: 'জরুরি না হলে দীর্ঘ ভ্রমণ স্থগিত রাখুন; বের হলে নিরাপত্তা শতভাগ নিশ্চিত করুন।',
        summaryEn: 'Postpone non-essential long trips; ensure strict safety checks if travelling.',
        actionsBn: ['যাত্রাপথের আবহাওয়া ও যানবাহন পরীক্ষা করুন', 'রাতের ভ্রমণ যথাসম্ভব এড়ান'],
        actionsEn: ['Verify route and vehicle safety', 'Avoid rushed late-night travel'],
      },
      education_learning: {
        summaryBn: 'পুরোনো পড়া ঝালিয়ে নেওয়া ও নোটস গুছিয়ে রাখার জন্য শান্ত দিন।',
        summaryEn: 'Quietly organize study materials and review foundational concepts.',
        actionsBn: ['অসম্পূর্ণ অ্যাসাইনমেন্ট গুছিয়ে নিন', 'হালকা পাঠ্যবই পড়ুন'],
        actionsEn: ['Organize incomplete notes', 'Do light, steady review reading'],
      },
      personal_development: {
        summaryBn: 'বিরতি নেওয়া, মানসিক ক্লান্তি দূর করা ও জীবনযাত্রা সহজ করার দিন।',
        summaryEn: 'Step back, release mental fatigue, and simplify your daily routine.',
        actionsBn: ['ডিজিটাল ডিটক্স ও তাড়াতাড়ি ঘুমের অভ্যাস করুন', 'শান্ত সংগীত বা ধ্যান করুন'],
        actionsEn: ['Practice digital detox before bed', 'Reflect calmly without self-pressure'],
      },
    }),
    businessActivities: makeStandardBusinessMatrix(7, 'high_caution'),
  },

  8: {
    taraNumber: 8,
    recommendedBn: [
      'পেশাগত নেটওয়ার্কিং ও নতুন মানুষের সাথে সুসম্পর্ক গড়ে তোলা।',
      'দলীয় মিটিং, ব্রেইনস্টর্মিং ও পারস্পরিক সহযোগিতামূলক কাজ করা।',
      'গ্রাহক ও অংশীদারদের সাথে আন্তরিক যোগাযোগ রক্ষা করা।',
      'সামাজিক অনুষ্ঠান ও দলগত কর্মকাণ্ডে অংশগ্রহণ করা।',
    ],
    recommendedEn: [
      'Professional networking and strengthening key relationships.',
      'Productive team meetings and collaborative brainstorming.',
      'Warm, proactive client communication and community outreach.',
      'Engaging in social events and cooperative partnerships.',
    ],
    avoidBn: [
      'পারস্পরিক ভুল বোঝাবুঝি বা অকারণ ব্যক্তিগত দ্বন্দ্বে জড়ানো।',
      'দলীয় কাজের কৃতিত্ব এককভাবে নেওয়ার প্রবণতা।',
    ],
    avoidEn: [
      'Unnecessary interpersonal conflicts or guardedness.',
      'Working in isolation when collaboration multiplies impact.',
    ],
    specialAdviceBn:
      'মিত্র তারা সহযোগিতা, বন্ধুত্ব ও আস্থার সেতু তৈরি করে। আজ একা লড়াই করার বদলে দল, মেন্টর এবং শুভাকাঙ্ক্ষীদের সাথে সমন্বয় করলে কাজ অনেক সহজ ও আনন্দময় হবে।',
    specialAdviceEn:
      'Mitra Tara builds trust, goodwill, and teamwork. Lean into collaboration, transparent dialogue, and shared wins today.',
    businessFinanceSummaryBn:
      'ক্লায়েন্ট সম্পর্ক উন্নয়ন, দল গঠন, অংশীদারিত্ব আলোচনা ও যৌথ বিপণন অভিযানের জন্য শুভ। বড় একক ঝুঁকির চেয়ে সহযোগিতামূলক প্রবৃদ্ধি ভালো ফল দেবে।',
    businessFinanceSummaryEn:
      'Auspicious for client outreach, hiring, partnership talks, and collaborative campaigns.',
    categories: buildCategories({
      business_finance: {
        summaryBn: 'গ্রাহক যোগাযোগ, নেটওয়ার্কিং ও যৌথ ব্যবসার আলোচনা এগিয়ে নিন।',
        summaryEn: 'Advance client relations, networking, and collaborative deals.',
        actionsBn: ['পুরোনো ও নতুন ক্লায়েন্টকে শুভেচ্ছা/আপডেট জানান', 'অংশীদারদের সাথে সমন্বয় সভা করুন'],
        actionsEn: ['Send warm updates to clients', 'Hold alignment syncs with partners'],
      },
      career_productivity: {
        summaryBn: 'দলীয় প্রজেক্টে সমন্বয় ও সহকর্মীদের সহায়তায় চমৎকার অগ্রগতি হবে।',
        summaryEn: 'Team projects and cross-functional collaboration flow smoothly.',
        actionsBn: ['ব্রেইনস্টর্মিং সেশন আয়োজন করুন', 'সহকর্মীদের গঠনমূলক সহায়তা দিন'],
        actionsEn: ['Host team brainstorming sessions', 'Support colleagues constructively'],
      },
      relationships: {
        summaryBn: 'বন্ধু, জীবনসঙ্গী ও পরিবারের সাথে আন্তরিকতা ও হাসি-আনন্দের দিন।',
        summaryEn: 'Joyful, trusting energy for friendships, romance, and family.',
        actionsBn: ['পুরোনো অভিমান ভুলে কথা বলুন', 'বন্ধু বা প্রিয়জনের সাথে দেখা করুন'],
        actionsEn: ['Clear up past misunderstandings warmly', 'Meet friends or loved ones'],
      },
      health_wellness: {
        summaryBn: 'দলগত ব্যায়াম, ইয়োগা ক্লাস বা প্রিয়জনের সাথে হাঁটা মানসিক সতেজতা দেবে।',
        summaryEn: 'Group fitness, walking with a friend, or social wellness boosts mood.',
        actionsBn: ['সঙ্গীসহ সকালের হাঁটা বা ব্যায়াম করুন', 'প্রফুল্ল মানসিকতা বজায় রাখুন'],
        actionsEn: ['Walk or work out with a partner', 'Nurture uplifting social connections'],
      },
      travel: {
        summaryBn: 'বন্ধু বা সহকর্মীদের সাথে ভ্রমণ এবং সামাজিক/কনফারেন্স সফর শুভ।',
        summaryEn: 'Group travel, conferences, and visits to friends are favoured.',
        actionsBn: ['সহকর্মীদের সাথে কনফারেন্স বা মিটিং সফরে যান', 'দলগত যাত্রা উপভোগ করুন'],
        actionsEn: ['Attend conferences or team offsites', 'Travel with trusted companions'],
      },
      education_learning: {
        summaryBn: 'গ্রুপ স্টাডি, ওয়ার্কশপ ও মেন্টরের কাছ থেকে শেখার শ্রেষ্ঠ সময়।',
        summaryEn: 'Great for study groups, workshops, and learning from mentors.',
        actionsBn: ['সহপাঠীদের সাথে আলোচনা করে পড়ুন', 'অভিজ্ঞ মেন্টরের পরামর্শ নিন'],
        actionsEn: ['Join peer study discussions', 'Seek guidance from a mentor'],
      },
      personal_development: {
        summaryBn: 'সহমর্মিতা, যোগাযোগ দক্ষতা ও কৃতজ্ঞতা প্রকাশের মাধ্যমে নিজেকে সমৃদ্ধ করুন।',
        summaryEn: 'Grow through empathy, active listening, and meaningful connection.',
        actionsBn: ['উপকারী মানুষদের ধন্যবাদ জানান', 'ইতিবাচক কমিউনিটিতে যুক্ত হন'],
        actionsEn: ['Thank people who helped you', 'Engage with supportive communities'],
      },
    }),
    businessActivities: makeStandardBusinessMatrix(8, 'favourable'),
  },

  9: {
    taraNumber: 9,
    recommendedBn: [
      'গুরুত্বপূর্ণ ও উচ্চাকাঙ্ক্ষী উদ্যোগ গ্রহণ করা।',
      'শক্তিশালী ব্যবসায়িক অংশীদারিত্ব খোঁজা ও ব্যবসায়িক প্রস্তাব উপস্থাপন করা।',
      'অভিজ্ঞ ব্যক্তি বা প্রতিষ্ঠানের সহায়তা ও পরামর্শ চাওয়া।',
      'দীর্ঘদিন আটকে থাকা কাজ গতিশীল করা এবং নতুন সুযোগ অন্বেষণ করা।',
    ],
    recommendedEn: [
      'Taking on important initiatives and high-value opportunities.',
      'Seeking strategic partnerships and presenting business proposals.',
      'Asking for support, endorsements, or mentorship.',
      'Advancing stalled projects and exploring new growth avenues.',
    ],
    avoidBn: [
      'প্রকৃত সুযোগ সামনে থাকা সত্ত্বেও অহেতুক দ্বিধা বা কালক্ষেপণ করা।',
      'সহযোগীদের অবদানকে খাটো করে দেখা।',
    ],
    avoidEn: [
      'Unnecessary delays when a genuine, well-prepared opportunity exists.',
      'Overlooking the value of trusted allies and advisors.',
    ],
    specialAdviceBn:
      'পরম মিত্র তারা নয় তারার চক্রের চূড়ান্ত অনুকূল ও আশীর্বাদপূর্ণ পর্যায়। আজ আটকে থাকা বড় কাজ সচল করতে এবং শক্তিশালী মানুষের সাথে যুক্ত হয়ে নতুন দিগন্ত খুলতে নির্ভয়ে এগিয়ে যান।',
    specialAdviceEn:
      'Parama Mitra Tara crowns the 9-Tara cycle with auspicious support and momentum. Move boldly on well-prepared proposals and revive stalled initiatives.',
    businessFinanceSummaryBn:
      'বড় বিনিয়োগ প্রস্তাব, যৌথ অংশীদারিত্ব, তহবিল সংগ্রহ ও নতুন বাজার সম্প্রসারণের জন্য অসাধারণ শুভ দিন। সুযোগ কাজে লাগান।',
    businessFinanceSummaryEn:
      'Outstanding day for major proposals, strategic partnerships, fundraising, and market expansion.',
    categories: buildCategories({
      business_finance: {
        summaryBn: 'বড় অংশীদারিত্ব, বিনিয়োগ উপস্থাপনা ও আটকে থাকা চুক্তি চূড়ান্ত করার শ্রেষ্ঠ দিন।',
        summaryEn: 'Prime alignment for partnerships, investor pitches, and closing stalled deals.',
        actionsBn: ['গুরুত্বপূর্ণ ব্যবসায়িক প্রস্তাব উপস্থাপন করুন', 'অংশীদারিত্বের চুক্তি এগিয়ে নিন'],
        actionsEn: ['Present major business proposals', 'Advance strategic partnerships'],
      },
      career_productivity: {
        summaryBn: 'দীর্ঘদিনের অমীমাংসিত প্রজেক্ট অনুমোদন ও উচ্চপর্যায়ের সহায়তা পাওয়ার যোগ।',
        summaryEn: 'Strong backing from leadership and breakthroughs on stalled tasks.',
        actionsBn: ['আটকে থাকা প্রজেক্টের ফাইনাল রিভিউ চান', 'বড় দায়িত্বের জন্য উদ্যোগী হোন'],
        actionsEn: ['Request sign-off on stalled projects', 'Step up for high-visibility roles'],
      },
      relationships: {
        summaryBn: 'গভীর বিশ্বাস, পারস্পরিক শ্রদ্ধা ও শুভাকাঙ্ক্ষীদের ভালোবাসা পাওয়ার দিন।',
        summaryEn: 'Deep trust, mutual respect, and generous support from loved ones.',
        actionsBn: ['গুরুত্বপূর্ণ পারিবারিক মাইলফলক উদযাপন করুন', 'প্রিয়জনদের পাশে দাঁড়ান'],
        actionsEn: ['Celebrate meaningful milestones', 'Support loved ones wholeheartedly'],
      },
      health_wellness: {
        summaryBn: 'প্রাণশক্তি ও ইতিবাচক মানসিকতা স্বাস্থ্য পুনরুদ্ধারে দারুণ সহায়ক হবে।',
        summaryEn: 'Uplifting energy supports physical recovery and overall vitality.',
        actionsBn: ['সুস্থ জীবনধারার প্রতিশ্রুতি নবায়ন করুন', 'সক্রিয় ও প্রাণবন্ত থাকুন'],
        actionsEn: ['Renew healthy lifestyle habits', 'Stay active and optimistic'],
      },
      travel: {
        summaryBn: 'উচ্চ-গুরুত্বপূর্ণ সফর ও সুযোগ-সন্ধানী ভ্রমণ অত্যন্ত ফলপ্রসূ হবে।',
        summaryEn: 'High-value business trips and opportunity-driven travel are strongly blessed.',
        actionsBn: ['গুরুত্বপূর্ণ অংশীদার বা ক্লায়েন্টের শহরে সফর করুন', 'ভ্রমণে আত্মবিশ্বাসী থাকুন'],
        actionsEn: ['Travel for key partner meetings', 'Pursue high-impact outreach trips'],
      },
      education_learning: {
        summaryBn: 'বৃত্তি, উচ্চশিক্ষার আবেদন বা গবেষণার অনুমোদন পাওয়ার অনুকূল সময়।',
        summaryEn: 'Favourable for scholarship applications, admissions, and expert guidance.',
        actionsBn: ['গুরুত্বপূর্ণ আবেদন বা প্রবন্ধ জমা দিন', 'বিশেষজ্ঞ শিক্ষকের সাথে পরামর্শ করুন'],
        actionsEn: ['Submit important applications', 'Consult with senior subject experts'],
      },
      personal_development: {
        summaryBn: 'নতুন দিগন্ত উন্মোচন ও নিজের বৃহত্তর সামর্থ্যে বিশ্বাস রাখার দিন।',
        summaryEn: 'Expand your horizons and step confidently into bigger opportunities.',
        actionsBn: ['বড় স্বপ্নের প্রথম বাস্তব পদক্ষেপ নিন', 'শুভাকাঙ্ক্ষী নেটওয়ার্কের সাথে সংযোগ বাড়ান'],
        actionsEn: ['Take the first concrete step on big goals', 'Deepen ties with trusted allies'],
      },
    }),
    businessActivities: makeStandardBusinessMatrix(9, 'extremely_favourable'),
  },
};
