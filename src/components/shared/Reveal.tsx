import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE } from "@/constants/motion";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, y = 28, className = "" }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  desc?: string;
  testId?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  desc,
  testId,
}: SectionHeadingProps) {
  return (
    <Reveal className="mb-12 max-w-2xl sm:mb-16">
      <div className="mb-5 flex items-center gap-3 text-sm text-steel">
        <span className="text-mint">{index}</span>
        <span className="h-px w-10 bg-steel/40" />
        <span>{eyebrow}</span>
      </div>
      <h2
        data-testid={testId}
        className="text-xl font-bold text-white"
      >
        {title}
      </h2>
      {desc && (
        <p className="mt-5 text-base text-steel">{desc}</p>
      )}
    </Reveal>
  );
}