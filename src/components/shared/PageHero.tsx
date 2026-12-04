import { motion } from "framer-motion";
import { EASE } from "@/constants/motion";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  desc?: string;
  testId?: string;
}

export function PageHero({ eyebrow, title, desc, testId }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pb-12 pt-36 sm:pt-44">
      <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <p className="mb-6 text-sm text-mint">{eyebrow}</p>
        <h1 className="max-w-4xl overflow-hidden pb-2 text-2xl font-bold text-white">
          <motion.span
            data-testid={testId}
            className="block"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease: EASE }}
          >
            {title}
          </motion.span>
        </h1>
        {desc && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: EASE }}
            className="mt-6 max-w-2xl text-base text-steel"
          >
            {desc}
          </motion.p>
        )}
      </div>
    </section>
  );
}