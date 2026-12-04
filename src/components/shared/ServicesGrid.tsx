import { ServiceCard } from "@/components/cards/ServiceCard";
import { Reveal } from "@/components/shared/Reveal";
import { SERVICES } from "@/data/site";

export function ServicesGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {SERVICES.map((service, index) => (
        <Reveal key={service.slug} delay={(index % 3) * 0.08} className="h-full">
          <ServiceCard service={service} index={index} />
        </Reveal>
      ))}
    </div>
  );
}