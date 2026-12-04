import { motion } from "framer-motion";
import { SectionHeading } from "@/components/shared/Reveal";
import { EASE } from "@/constants/motion";
import { STEPS } from "@/data/site";

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      data-testid="how-it-works-section"
      className="scroll-mt-24 border-y border-steel/15 bg-ink-deep"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <SectionHeading
          index="02"
          eyebrow="كيف نعمل"
          title="ثلاث خطوات فقط"
          testId="how-title"
        />
        <div className="relative grid gap-12 md:grid-cols-3 md:gap-8">
          <motion.div
            aria-hidden="true"
            className="absolute right-0 top-[3.25rem] hidden h-px w-full origin-right bg-gradient-to-l from-mint via-mint/40 to-transparent md:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1.6, ease: EASE }}
          />
          {STEPS.map((step, index) => (
            <motion.div
              key={step.n}
              data-testid={`how-step-${step.n}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.2 + index * 0.18 }}
              className="relative"
            >
              <span className="relative z-10 inline-grid h-[6.5rem] w-[6.5rem] place-items-center rounded-full border border-steel/20 bg-ink text-2xl text-mint">
                {step.n}
              </span>
              <h3 className="mt-8 text-lg font-semibold text-white">{step.title}</h3>
              <p className="mt-3 max-w-xs text-base text-steel">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}