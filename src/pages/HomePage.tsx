import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { WorkCard } from "@/components/cards/WorkCard";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Marquee } from "@/components/sections/Marquee";
import { Reveal, SectionHeading } from "@/components/shared/Reveal";
import { Section } from "@/components/shared/Section";
import { ServicesGrid } from "@/components/shared/ServicesGrid";
import { TeamGrid } from "@/components/shared/TeamGrid";
import { ROUTES } from "@/constants/routes";
import { WORKS } from "@/data/site";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function HomePage() {
  useDocumentTitle();

  return (
    <main data-testid="home-page">
      <Hero />
      <Marquee />
      <Section id="services">
        <SectionHeading
          index="01"
          eyebrow="خدماتنا"
          title="ست خدمات. مهندس مختص لكل واحدة."
          testId="services-title"
        />
        <ServicesGrid />
      </Section>
      <HowItWorks />
      <Section id="team">
        <SectionHeading
          index="03"
          eyebrow="فريقنا"
          title="المهندسون خلف SPIRIT"
          desc="كل مهندس مسؤول عن تخصصه، وتتواصل معه مباشرة."
          testId="team-title"
        />
        <TeamGrid />
      </Section>
      <Section id="works" className="!pt-0">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            index="04"
            eyebrow="أعمالنا"
            title="مختارات من أعمالنا"
            testId="works-title"
          />
          <Reveal className="mb-12 sm:mb-16">
            <Link
              to={ROUTES.works}
              data-testid="works-view-more-btn"
              className="group inline-flex items-center gap-2 rounded-full border border-steel/25 px-5 py-3 text-lg text-white transition-colors hover:border-mint hover:text-mint"
            >
              عرض المزيد
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            </Link>
          </Reveal>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {WORKS.map((work, index) => (
            <Reveal
              key={work.id}
              delay={(index % 2) * 0.1}
              className={index % 2 ? "sm:translate-y-16" : ""}
            >
              <WorkCard work={work} />
            </Reveal>
          ))}
        </div>
      </Section>
      <FinalCTA />
    </main>
  );
}