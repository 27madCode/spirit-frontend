import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Navigate, useParams } from "react-router-dom";
import { TeamCard } from "@/components/cards/TeamCard";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Reveal, SectionHeading } from "@/components/shared/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { EASE } from "@/constants/motion";
import { ROUTES } from "@/constants/routes";
import { getEngineer, getService, isServiceSlug, SERVICES } from "@/data/site";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

interface FaqItem {
  q: string;
  a: string;
}

function buildFaqs(title: string): FaqItem[] {
  return [
    {
      q: "كيف أطلب الخدمة؟",
      a: `اضغط على زر واتساب في هذه الصفحة وستصل مباشرة إلى المهندس المختص بخدمة ${title}.`,
    },
    {
      q: "هل أحتاج إلى إنشاء حساب أو تسجيل؟",
      a: "لا، لا يوجد أي تسجيل. التواصل يتم مباشرة عبر واتساب.",
    },
    {
      q: "مع من أتواصل بالضبط؟",
      a: "تتواصل مع المهندس المسؤول عن هذه الخدمة نفسه، دون وسطاء.",
    },
  ];
}

export default function ServicePage() {
  const { slug } = useParams<{ slug: string }>();
  const service = getService(slug);

  useDocumentTitle(service?.title);

  if (!slug || !service || !isServiceSlug(slug)) {
    return <Navigate to={ROUTES.home} replace />;
  }

  const engineer = getEngineer(service.engineer);
  const Icon = service.icon;
  const serviceIndex = SERVICES.indexOf(service) + 1;
  const whatsappMessage = `مرحباً، أود الاستفسار عن خدمة: ${service.title}`;

  if (!engineer) {
    return <Navigate to={ROUTES.home} replace />;
  }

  return (
    <main data-testid={`service-page-${slug}`}>
      <section className="relative overflow-hidden pb-20 pt-36 sm:pt-44">
        <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-6 top-24 select-none text-[11rem] font-semibold leading-none text-steel/[0.06] sm:text-[18rem]"
        >
          0{serviceIndex}
        </span>
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <motion.span
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="mb-8 grid h-16 w-16 place-items-center rounded-2xl border border-mint/30 bg-ink-panel text-mint"
          >
            <Icon className="h-7 w-7" strokeWidth={1.6} />
          </motion.span>
          <h1 className="max-w-4xl overflow-hidden pb-2 text-2xl font-bold text-white">
            <motion.span
              data-testid="service-title"
              className="block"
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 0.1 }}
            >
              {service.title}
            </motion.span>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
            className="mt-6 max-w-2xl text-base text-steel"
          >
            {service.short}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
            className="mt-10"
          >
            <WhatsAppButton message={whatsappMessage} testId="service-hero-whatsapp-btn" />
          </motion.div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-16 px-5 py-20 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionHeading
            index="01"
            eyebrow="ماذا نقدم"
            title="ما تشمله الخدمة"
            testId="service-offers-title"
          />
          <ul
            className="divide-y divide-steel/15 border-y border-steel/15"
            data-testid="service-offers-list"
          >
            {service.offers.map((offer, index) => (
              <Reveal key={offer} delay={index * 0.06}>
                <li className="flex items-center gap-4 py-5 text-base text-white">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-mint/15 text-mint">
                    <Check className="h-4 w-4" />
                  </span>
                  {offer}
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-5">
          <SectionHeading
            index="02"
            eyebrow="المهندس المختص"
            title="تواصل معه مباشرة"
            testId="service-engineer-title"
          />
          <Reveal>
            <TeamCard engineer={engineer} />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20 sm:px-8">
        <SectionHeading
          index="03"
          eyebrow="أسئلة شائعة"
          title="قبل أن تبدأ"
          testId="service-faq-title"
        />
        <Accordion
          type="single"
          collapsible
          className="border-t border-steel/15"
          data-testid="service-faq"
        >
          {buildFaqs(service.title).map((faq, index) => (
            <AccordionItem key={faq.q} value={`faq-${index}`} className="border-steel/15">
              <AccordionTrigger
                data-testid={`faq-trigger-${index}`}
                className="py-6 text-right text-lg font-semibold text-white hover:text-mint hover:no-underline"
              >
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-base text-steel">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <FinalCTA
        title="جاهز للبدء؟"
        desc={`تواصل الآن مع المهندس المختص بخدمة ${service.title}.`}
        message={whatsappMessage}
        testId="service-final-cta"
      />
    </main>
  );
}