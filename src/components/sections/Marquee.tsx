import { SERVICES } from "@/data/site";

export function Marquee() {
  const items = [...SERVICES, ...SERVICES];

  return (
    <div
      data-testid="services-marquee"
      className="relative overflow-hidden border-y border-steel/15 bg-ink-deep py-6"
      dir="ltr"
    >
      <div className="marquee-track flex w-max">
        {items.map((service, index) => (
          <span
            key={`${service.slug}-${index}`}
            dir="rtl"
            className="flex items-center gap-8 px-8 text-2xl text-steel"
          >
            {service.title}
            <span className="h-2 w-2 rotate-45 bg-mint" />
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink-deep to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink-deep to-transparent" />
    </div>
  );
}