import type {
  CaseStudy,
  Feature,
  Industry,
  Localized,
  NavItem,
  PricingPlan,
  Testimonial,
  TimelineMilestone
} from "@/types/content";

export const slogan: Localized = {
  th: "คลาวด์อัจฉริยะสำหรับเทศกาลคริสต์มาส",
  en: "Holiday-ready cloud intelligence"
};

export const navItems: NavItem[] = [
  { id: "home", href: "#home", label: { th: "หน้าแรก", en: "Home" } },
  { id: "solutions", href: "#solutions", label: { th: "โซลูชัน", en: "Solutions" } },
  { id: "industries", href: "#industries", label: { th: "อุตสาหกรรม", en: "Industries" } },
  { id: "cases", href: "#cases", label: { th: "กรณีศึกษา", en: "Case Studies" } },
  { id: "about", href: "#about", label: { th: "เกี่ยวกับ", en: "About" } },
  { id: "careers", href: "#careers", label: { th: "ร่วมงาน", en: "Careers" } },
  { id: "contact", href: "#contact", label: { th: "ติดต่อ", en: "Contact" } }
];

export const heroContent = {
  eyebrow: {
    th: "เวิร์กช็อปแคมเปญคริสต์มาส - ที่นั่งจำกัด",
    en: "Christmas campaign lab – limited seats"
  },
  heading: {
    th: "LeafBox ช่วยทีมมาร์เก็ตติ้งมอบประสบการณ์ฤดูหนาวทั่วโลก",
    en: "LeafBox keeps marketing teams shipping winter magic globally"
  },
  body: {
    th: "ระบบ cloud observability + AI copilot พร้อมสำรองฐานะการเงินและความสวยงามของแบรนด์แบบ real-time ตลอด 24/7.",
    en: "Cloud observability plus AI copilots keeping finances, governance, and brand craft aligned in real time."
  },
  ctaPrimary: {
    th: "จอง Holiday Lab",
    en: "Book the Holiday Lab"
  },
  ctaSecondary: {
    th: "ดูแพลตฟอร์ม",
    en: "Explore the platform"
  }
};

export const features: Feature[] = [
  {
    id: "fabric",
    label: {
      th: "Polar Insight Fabric",
      en: "Polar Insight Fabric"
    },
    description: {
      th: "ไฮบริด data mesh ที่ผูก ESG + spend + สัญญาณแคมเปญในแดชบอร์ดเดียว.",
      en: "Hybrid data mesh blending ESG, spend, and campaign signals into one board."
    },
    badge: "Realtime",
    icon: "snowflake",
    fallbackIcon: "sparkles"
  },
  {
    id: "copilot",
    label: {
      th: "Glow Copilot",
      en: "Glow Copilot"
    },
    description: {
      th: "LLM ที่ออกแบบมาสำหรับทีมมาร์เก็ตติ้งองค์กรพร้อม guardrails SOC2.",
      en: "LLM specializing in enterprise marketing ops with SOC2-grade guardrails."
    },
    badge: "AI",
    icon: "candyCane",
    fallbackIcon: "bot"
  },
  {
    id: "studio",
    label: {
      th: "Experience Studio",
      en: "Experience Studio"
    },
    description: {
      th: "ออมนิแชนเนล CMS ที่ sync เฉดสีเทศกาลโดยไม่ทำลายแบรนด์หลัก.",
      en: "Omnichannel CMS syncing festive shades without compromising the core palette."
    },
    badge: "DX",
    icon: "gift",
    fallbackIcon: "palette"
  },
  {
    id: "ops",
    label: {
      th: "Northbound Ops",
      en: "Northbound Ops"
    },
    description: {
      th: "Runbook อัตโนมัติ + การตรวจจับเหตุการณ์ที่เชื่อมทีม SRE, SecOps และ Marketing.",
      en: "Automated runbooks linking SRE, SecOps, and Marketing incident signals."
    },
    badge: "Ops",
    icon: "bell",
    fallbackIcon: "shield"
  }
];

export const industries: Industry[] = [
  {
    name: { th: "ค้าปลีกหรู", en: "Luxury retail" },
    summary: {
      th: "สอดประสาน live CX data กับการจัดการร้าน flagship และ e-commerce.",
      en: "Sync live CX data with flagship store ops and e-commerce."
    }
  },
  {
    name: { th: "การเงิน", en: "Financial services" },
    summary: {
      th: "กำกับดูแลแคมเปญสินเชื่อ/บัตรของขวัญด้วย guardrails ด้านกฎระเบียบ.",
      en: "Govern credit + gift card pushes with compliant guardrails."
    }
  },
  {
    name: { th: "ท่องเที่ยว", en: "Travel & hospitality" },
    summary: {
      th: "ระบบ personalization header bidding + carbon insights สำหรับห่วงโซ่ซัพพลาย.",
      en: "Personalization plus carbon insights for travel supply chains."
    }
  }
];

export const caseStudies: CaseStudy[] = [
  {
    client: "Nordlys Stores",
    title: {
      th: "ยกระดับ NPS ฤดูหนาวจาก 48 → 71",
      en: "Winter NPS lifted from 48 → 71"
    },
    outcome: {
      th: "ลด LCP ในหน้าแคมเปญเหลือ 1.9s และเพิ่ม conversion 32%",
      en: "Cut campaign LCP to 1.9s and grew conversions by 32%."
    },
    metric: "+32%"
  },
  {
    client: "Siam Premier Bank",
    title: {
      th: "ปิดความเสี่ยงข้อมูลส่วนบุคคลภายใน 4 นาที",
      en: "Contained PII risk in under 4 minutes"
    },
    outcome: {
      th: "Copilot แจ้งเตือนภายใน 90 วินาทีและสร้างรายงานบอร์ดสองภาษาอัตโนมัติ.",
      en: "Copilot alerted in 90s and drafted bilingual board update automatically."
    },
    metric: "4m MTTR"
  }
];

export const milestones: TimelineMilestone[] = [
  {
    quarter: "Q1",
    label: {
      th: "Discovery Blueprint",
      en: "Discovery Blueprint"
    },
    detail: {
      th: "เวิร์กช็อปเชิงกลยุทธ์กับทีม C-suite และการตั้งค่า baseline observability.",
      en: "C-suite strategy lab plus baseline observability setup."
    }
  },
  {
    quarter: "Q2",
    label: {
      th: "Composable Build",
      en: "Composable Build"
    },
    detail: {
      th: "เชื่อมต่อ data mesh, theme systems และ automation playbooks.",
      en: "Connect the data mesh, theme system, and automation playbooks."
    }
  },
  {
    quarter: "Q3",
    label: {
      th: "Evergreen Ops",
      en: "Evergreen Ops"
    },
    detail: {
      th: "ฝึกซ้อม War room + A/B test ข้ามภาษา ก่อนเข้าสู่เทศกาล.",
      en: "War room rehearsals plus bilingual A/B testing ahead of peak."
    }
  }
];

export const pricingPlans: PricingPlan[] = [
  {
    name: { th: "Sleigh Start", en: "Sleigh Start" },
    ribbon: { th: "ของขวัญสำหรับทีมเล็ก", en: "Gift for lean teams" },
    price: "฿580k / ฤดูกาล",
    description: {
      th: "Observability + CMS starter พร้อม SLA 9x5.",
      en: "Observability + CMS starter with 9x5 SLA."
    },
    perks: [
      {
        th: "Dashboard สองภาษา",
        en: "Bilingual dashboards"
      },
      {
        th: "AI playbook 5 รายการ",
        en: "5 AI playbooks"
      }
    ]
  },
  {
    name: { th: "Aurora Suite", en: "Aurora Suite" },
    ribbon: { th: "ยอดนิยม", en: "Most requested" },
    price: "฿1.3M / ฤดูกาล",
    description: {
      th: "Holiday copilot + automation เต็มรูปแบบ เพื่อ LCP <2.5s.",
      en: "Full copilot + automation to keep LCP under 2.5s."
    },
    perks: [
      {
        th: "War room 24/7",
        en: "24/7 war room"
      },
      {
        th: "เคสศึกษา custom 3 ชิ้น",
        en: "3 tailored case studies"
      },
      {
        th: "การทดสอบ visual regression รายวัน",
        en: "Daily visual regression tests"
      }
    ],
    featured: true
  },
  {
    name: { th: "North Star+", en: "North Star+" },
    ribbon: { th: "เชื่อมต่อเครือข่าย", en: "Network-wide" },
    price: "พูดคุยเรา",
    description: {
      th: "โครงการหลายภูมิภาคพร้อม SLA 99.99% และศูนย์สังเกตการณ์.",
      en: "Multi-region program with 99.99% SLA and observability hub."
    },
    perks: [
      {
        th: "Blueprint เฉพาะอุตสาหกรรม",
        en: "Industry-specific blueprint"
      },
      {
        th: "ทีมที่ปรึกษา onsite",
        en: "Onsite advisory team"
      }
    ]
  }
];

export const testimonials: Testimonial[] = [
  {
    quote: {
      th: "LeafBox ทำให้เราสามารถปล่อยธีมคริสต์มาส 15 ภาษาภายในสัปดาห์เดียวโดยไม่เสียคะแนน Core Web Vitals.",
      en: "LeafBox let us launch 15 language Christmas themes in a week without losing Core Web Vitals."
    },
    person: "Nalinee Atthasit",
    role: { th: "Chief Experience Officer, Araya Travel", en: "Chief Experience Officer, Araya Travel" }
  },
  {
    quote: {
      th: "Copilot แจ้งเตือนค่าความหน่วง CDN ที่กรุงเทพก่อนยอดขายตก ทำให้เราขยาย CDN edge ล่วงหน้า.",
      en: "The copilot caught Bangkok CDN latency before revenue dipped, so we scaled edge capacity early."
    },
    person: "Thom Renner",
    role: { th: "VP Reliability, Nordlys", en: "VP Reliability, Nordlys" }
  }
];

export const careers = {
  intro: {
    th: "ทีม UX, AI safety และ SRE ของเรากำลังเปิดรับเพื่อนร่วมทีมที่รักฤดูหนาว",
    en: "Our UX, AI safety, and SRE crews are hiring winter-obsessed teammates."
  },
  roles: [
    {
      title: { th: "ผู้อำนวยการ Experience Strategy", en: "Director, Experience Strategy" },
      locale: "Bangkok / Remote",
      tag: { th: "Leadership", en: "Leadership" }
    },
    {
      title: { th: "AI Guardrail Engineer", en: "AI Guardrail Engineer" },
      locale: "Toronto / Hybrid",
      tag: { th: "Safety", en: "Safety" }
    }
  ]
};

export const footerModel = {
  name: "Solstice-GPT v3",
  link: "https://models.leafbox.tech/solstice-gpt"
};

export const footerCopy: Localized = {
  th: "พัฒนาและควบคุมโดยโมเดล Solstice-GPT v3",
  en: "Developed from Model Solstice-GPT v3"
};
