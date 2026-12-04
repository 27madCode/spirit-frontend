import { serviceTitle } from "@/data/site";
import type { WorkItem } from "@/types/site";
import { cn } from "@/lib/utils";

interface WorkCardProps {
  work: WorkItem;
  className?: string;
}

export function WorkCard({ work, className }: WorkCardProps) {
  return (
    <article
      data-testid={`work-card-${work.id}`}
      className={cn(
        "group relative overflow-hidden rounded-3xl border border-steel/15 bg-ink-panel",
        className,
      )}
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={work.image}
          alt={work.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover opacity-80 transition-[transform,opacity] duration-[1200ms] ease-out group-hover:scale-110 group-hover:opacity-100"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6">
        <span className="mb-2 inline-block rounded-full bg-mint/15 px-3 py-1 text-sm font-semibold text-mint">
          {serviceTitle(work.service)}
        </span>
        <h3 className="text-lg font-semibold text-white">{work.name}</h3>
      </div>
    </article>
  );
}