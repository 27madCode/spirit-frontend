import {
  Code2,
  Gamepad2,
  Headphones,
  KeyRound,
  Megaphone,
  QrCode,
} from "lucide-react";
import type {
  ContactInfo,
  Engineer,
  NavItem,
  ProcessStep,
  Service,
  ServiceSlug,
  WorkItem,
} from "@/types/site";

export const CONTACT: ContactInfo = {
  whatsapp: "963952146162",
  whatsappDisplay: "+963 952 146 162",
  email: "ahmadalsaleh03@outlook.com",
};

export const waLink = (
  text = "مرحباً SPIRIT، أود الاستفسار عن خدماتكم.",
): string =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;

const UNSPLASH = "?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=80&w=900";

export const ENGINEERS: Engineer[] = [
  {
    id: "eng-1",
    name: "م. [اسم المهندس ١]",
    specialty: "[تخصص المهندس] — تطوير الويب والتطبيقات",
    services: ["web-apps", "dynamic-qr"],
    photo: `https://images.unsplash.com/photo-1566753323558-f4e0952af115${UNSPLASH}`,
  },
  {
    id: "eng-2",
    name: "م. [اسم المهندس ٢]",
    specialty: "[تخصص المهندس] — الدعم الفني والأنظمة",
    services: ["tech-support", "digital-subscriptions"],
    photo: `https://images.unsplash.com/photo-1770510067230-1059f0776b3a${UNSPLASH}`,
  },
  {
    id: "eng-3",
    name: "م. [اسم المهندس ٣]",
    specialty: "[تخصص المهندس] — الإعلانات وأجهزة الألعاب",
    services: ["paid-ads", "playstation"],
    photo: `https://images.unsplash.com/photo-1580894908361-967195033215${UNSPLASH}`,
  },
];

export const SERVICES: Service[] = [
  {
    slug: "web-apps",
    title: "تصميم وتطوير مواقع الويب والتطبيقات",
    short: "مواقع ومتاجر وأنظمة ويب + تطبيقات موبايل بتصميم عصري متجاوب",
    icon: Code2,
    engineer: "eng-1",
    offers: [
      "مواقع تعريفية للشركات والأفراد",
      "متاجر إلكترونية",
      "أنظمة ويب حسب الطلب",
      "تطبيقات موبايل",
      "تصميم عصري متجاوب مع جميع الشاشات",
    ],
  },
  {
    slug: "tech-support",
    title: "الدعم الفني والاستشارات التقنية",
    short: "تنصيب أنظمة التشغيل والبرامج + دعم فني + استشارات تقنية",
    icon: Headphones,
    engineer: "eng-2",
    offers: [
      "تنصيب أنظمة التشغيل",
      "تنصيب البرامج وإعدادها",
      "دعم فني لحل المشاكل التقنية",
      "استشارات تقنية للأفراد والشركات",
    ],
  },
  {
    slug: "digital-subscriptions",
    title: "الاشتراكات الرقمية",
    short:
      "اشتراكات برامج الحاسوب وأنظمة التشغيل وحزم الأوفيس ونماذج الذكاء الاصطناعي",
    icon: KeyRound,
    engineer: "eng-2",
    offers: [
      "اشتراكات برامج الحاسوب",
      "اشتراكات أنظمة التشغيل",
      "حزم الأوفيس",
      "اشتراكات نماذج الذكاء الاصطناعي",
    ],
  },
  {
    slug: "paid-ads",
    title: "الإعلانات الممولة",
    short:
      "إعداد وإدارة الحملات الإعلانية الممولة على منصات التواصل ومحركات البحث",
    icon: Megaphone,
    engineer: "eng-3",
    offers: [
      "إعداد الحملات الإعلانية الممولة",
      "إدارة الحملات ومتابعتها",
      "إعلانات منصات التواصل الاجتماعي",
      "إعلانات محركات البحث",
    ],
  },
  {
    slug: "playstation",
    title: "قسم PlayStation",
    short: "صيانة وتعديلات وبرمجيات وتحميل ألعاب لأجهزة PlayStation",
    icon: Gamepad2,
    engineer: "eng-3",
    offers: [
      "صيانة أجهزة PlayStation",
      "تعديلات الأجهزة",
      "برمجيات PlayStation",
      "تحميل الألعاب",
    ],
  },
  {
    slug: "dynamic-qr",
    title: "خدمة رموز QR الديناميكية",
    short:
      "رمز QR ثابت يفتح صفحة رقمية قابلة للتحديث (قوائم طعام أو صفحات براند)",
    icon: QrCode,
    engineer: "eng-1",
    offers: [
      "رمز QR ثابت لا يتغير بعد الطباعة",
      "صفحة رقمية قابلة للتحديث في أي وقت",
      "قوائم طعام رقمية للمطاعم والمقاهي",
      "صفحات تعريفية للبراند",
    ],
  },
];

export const WORKS: WorkItem[] = [
  {
    id: "w1",
    name: "[اسم المشروع ١]",
    service: "web-apps",
    image: `https://images.unsplash.com/photo-1760553120312-2821bf54e767${UNSPLASH}`,
  },
  {
    id: "w2",
    name: "[اسم المشروع ٢]",
    service: "paid-ads",
    image: `https://images.unsplash.com/photo-1753715613651-749ef230482c${UNSPLASH}`,
  },
  {
    id: "w3",
    name: "[اسم المشروع ٣]",
    service: "web-apps",
    image: `https://images.unsplash.com/photo-1627542557169-5ed71c66ed85${UNSPLASH}`,
  },
  {
    id: "w4",
    name: "[اسم المشروع ٤]",
    service: "dynamic-qr",
    image: `https://images.unsplash.com/photo-1760553120324-d3d2bf53852b${UNSPLASH}`,
  },
];

export const STEPS: ProcessStep[] = [
  {
    n: "01",
    title: "اختر خدمتك",
    desc: "تصفّح الخدمات الست واختر ما تحتاجه.",
  },
  {
    n: "02",
    title: "تواصل عبر واتساب",
    desc: "زر واحد يفتح محادثة مباشرة مع المهندس المختص.",
  },
  {
    n: "03",
    title: "ابدأ التنفيذ",
    desc: "بدون تسجيل وبدون انتظار — اتفق مباشرة مع المهندس.",
  },
];

export const NAV: NavItem[] = [
  { label: "الرئيسية", to: "/" },
  { label: "الخدمات", to: "/#services" },
  { label: "فريقنا", to: "/#team" },
  { label: "أعمالنا", to: "/#works" },
  { label: "من نحن", to: "/about" },
  { label: "تواصل معنا", to: "/contact" },
];

export function getService(slug: string | undefined): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function isServiceSlug(slug: string): slug is ServiceSlug {
  return SERVICES.some((s) => s.slug === slug);
}

export function getEngineer(id: string | undefined): Engineer | undefined {
  return ENGINEERS.find((e) => e.id === id);
}

export function serviceTitle(slug: ServiceSlug | string): string {
  return getService(slug)?.title ?? "";
}