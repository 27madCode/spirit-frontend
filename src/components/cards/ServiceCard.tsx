import { motion } from "framer-motion";
import { ArrowUpLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/constants/routes";
import type { Service } from "@/types/site";

interface ServiceCardProps {
  service: Service;
  index: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = service.icon;

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="h-full"
    >
      <Link
        to={ROUTES.service(service.slug)}
        data-testid={`service-card-${service.slug}`}
        className="group relative flex h-full min-h-[280px] flex-col overflow-hidden rounded-3xl border border-steel/15 bg-ink-panel/70 p-7 transition-colors duration-500 hover:border-mint/50 sm:p-8"
      >
        <span className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-mint/0 blur-3xl transition-colors duration-700 group-hover:bg-mint/15" />
        <div className="flex items-start justify-between">
          <span className="grid h-14 w-14 place-items-center rounded-2xl border border-steel/20 bg-ink text-mint transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-105">
            <Icon className="h-6 w-6" strokeWidth={1.6} />
          </span>
          <span className="text-sm text-steel">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <h3 className="mt-10 text-lg font-semibold text-white">
          {service.title}
        </h3>
        <p className="mt-3 flex-1 text-base text-steel">{service.short}</p>
        <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-mint">
          تفاصيل الخدمة
          <ArrowUpLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1" />
        </span>
      </Link>
    </motion.div>
  );
}