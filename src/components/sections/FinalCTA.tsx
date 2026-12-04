import { motion } from "framer-motion";
import { Reveal } from "@/components/shared/Reveal";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";

interface FinalCTAProps {
  title?: string;
  desc?: string;
  message?: string;
  testId?: string;
}

export function FinalCTA({
  title = "لديك سؤال عام؟ راسلنا",
  desc = "فريق SPIRIT جاهز للإجابة وتوجيهك للمهندس المناسب.",
  message,
  testId = "final-cta",
}: FinalCTAProps) {
  return (
    <section
      data-testid={testId}
      className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-mint/25 bg-ink-deep px-6 py-16 sm:px-14 sm:py-24">
        <div className="grid-bg absolute inset-0 opacity-60" />
        <motion.div
          aria-hidden="true"
          className="absolute -bottom-40 left-1/2 h-80 w-[46rem] -translate-x-1/2 rounded-full bg-mint/20 blur-[120px]"
          animate={{ opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <Reveal className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-xl font-bold text-white">
              {title}
            </h2>
            <p className="mt-5 text-base text-steel">{desc}</p>
          </div>
          <WhatsAppButton
            size="lg"
            label="راسلنا على واتساب"
            message={message}
            testId={`${testId}-whatsapp-btn`}
          />
        </Reveal>
      </div>
    </section>
  );
}