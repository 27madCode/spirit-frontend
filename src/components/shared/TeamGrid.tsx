import { TeamCard } from "@/components/cards/TeamCard";
import { Reveal } from "@/components/shared/Reveal";
import { ENGINEERS } from "@/data/site";

export function TeamGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {ENGINEERS.map((engineer, index) => (
        <Reveal key={engineer.id} delay={index * 0.08} className="h-full">
          <TeamCard engineer={engineer} />
        </Reveal>
      ))}
    </div>
  );
}