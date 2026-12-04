import { FinalCTA } from "@/components/sections/FinalCTA";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal, SectionHeading } from "@/components/shared/Reveal";
import { Section } from "@/components/shared/Section";
import { ServicesGrid } from "@/components/shared/ServicesGrid";
import { TeamGrid } from "@/components/shared/TeamGrid";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const ABOUT_MODEL = [
  ["تختار الخدمة", "من بين ست خدمات تقنية واضحة."],
  ["نوصلك بالمهندس", "زر واتساب يفتح محادثة مباشرة مع المختص."],
  ["تتفق معه مباشرة", "بدون تسجيل وبدون انتظار."],
] as const;

export default function AboutPage() {
  useDocumentTitle("من نحن");

  return (
    <main data-testid="about-page">
      <PageHero
        eyebrow="/ about"
        title="SPIRIT شبكة مهندسين متخصصين تحت هوية واحدة."
        testId="about-title"
      />
      <section className="mx-auto max-w-7xl px-5 pb-8 sm:px-8">
        <Reveal className="grid gap-6 rounded-3xl border border-steel/15 bg-ink-panel/60 p-7 sm:p-10 md:grid-cols-3">
          {ABOUT_MODEL.map(([title, desc], index) => (
            <div key={title} data-testid={`about-model-${index}`}>
              <span className="text-sm text-mint">0{index + 1}</span>
              <h3 className="mt-3 text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-base text-steel">{desc}</p>
            </div>
          ))}
        </Reveal>
      </section>
      <Section id="team">
        <SectionHeading
          index="01"
          eyebrow="فريقنا"
          title="المهندسون خلف SPIRIT"
          testId="about-team-title"
        />
        <TeamGrid />
      </Section>
      <Section className="!pt-0">
        <SectionHeading
          index="02"
          eyebrow="أقسامنا وخدماتنا"
          title="ست خدمات تحت هوية واحدة"
          testId="about-services-title"
        />
        <ServicesGrid />
      </Section>
      <FinalCTA title="تواصل معنا" testId="about-final-cta" />
    </main>
  );
}