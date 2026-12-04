import { WorkCard } from "@/components/cards/WorkCard";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { WORKS } from "@/data/site";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function WorksPage() {
  useDocumentTitle("أعمالنا");

  return (
    <main data-testid="works-page">
      <PageHero
        eyebrow="/ works"
        title="أعمالنا"
        desc="نماذج من المشاريع التي نفّذها مهندسو SPIRIT."
        testId="works-page-title"
      />
      <section className="mx-auto grid max-w-7xl gap-5 px-5 pb-12 pt-8 sm:grid-cols-2 sm:px-8">
        {WORKS.map((work, index) => (
          <Reveal key={work.id} delay={(index % 2) * 0.1}>
            <WorkCard work={work} />
          </Reveal>
        ))}
      </section>
      <FinalCTA testId="works-final-cta" />
    </main>
  );
}