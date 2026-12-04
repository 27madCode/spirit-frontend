import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { serviceTitle } from "@/data/site";
import type { Engineer } from "@/types/site";

interface TeamCardProps {
  engineer: Engineer;
  compact?: boolean;
}

export function TeamCard({ engineer, compact = false }: TeamCardProps) {
  return (
    <article
      data-testid={`team-card-${engineer.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-steel/15 bg-ink-panel/70 transition-colors duration-500 hover:border-mint/40"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={engineer.photo}
          alt={engineer.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover grayscale transition-[filter,transform] duration-700 group-hover:scale-105 group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-panel via-ink-panel/10 to-transparent" />
        <span className="absolute right-4 top-4 rounded-full bg-ink/80 px-3 py-1 text-sm text-steel backdrop-blur">
          صورة مؤقتة
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-lg font-semibold text-white">{engineer.name}</h3>
        <p className="mt-1.5 text-sm text-mint">{engineer.specialty}</p>
        {!compact && (
          <ul className="mt-5 flex flex-wrap gap-2">
            {engineer.services.map((slug) => (
              <li
                key={slug}
                className="rounded-full border border-steel/20 px-3 py-1 text-sm text-steel"
              >
                {serviceTitle(slug)}
              </li>
            ))}
          </ul>
        )}
        <WhatsAppButton
          size="sm"
          label="راسل المهندس"
          message={`مرحباً ${engineer.name}، أود التواصل معك عبر SPIRIT.`}
          testId={`team-card-whatsapp-${engineer.id}`}
          className="mt-6 self-start"
        />
      </div>
    </article>
  );
}