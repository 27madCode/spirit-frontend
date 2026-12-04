import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useRef, type MouseEvent } from "react";
import { HeroCard } from "@/components/hero/HeroCard";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { EASE } from "@/constants/motion";

const HERO_LINES = ["اختر خدمتك", "وتواصل مع", "المهندس المختص"] as const;

function scrollToServices(): void {
  const target = document.getElementById("services");
  if (!target) return;
  if (window.__lenis) {
    window.__lenis.scrollTo(target, { offset: -80 });
  } else {
    target.scrollIntoView({ behavior: "smooth" });
  }
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), {
    stiffness: 120,
    damping: 18,
  });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), {
    stiffness: 120,
    damping: 18,
  });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const gridY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -120]);

  const onMove = (event: MouseEvent<HTMLElement>) => {
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    mx.set((event.clientX - rect.left) / rect.width - 0.5);
    my.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      ref={ref}
      onMouseMove={onMove}
      data-testid="hero-section"
      className="relative overflow-hidden pb-20 pt-32 sm:pt-40 lg:min-h-[100svh] lg:pb-28"
    >
      <motion.div
        style={{ y: gridY }}
        className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />
      <div className="absolute -left-40 top-20 h-[30rem] w-[30rem] rounded-full bg-mint/10 blur-[140px]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.1 }}
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-steel/20 bg-ink-panel/60 px-4 py-2 text-sm text-steel"
          >
            <span className="relative flex h-2 w-2">
              <span className="pulse-ring absolute inset-0 rounded-full bg-mint" />
              <span className="relative h-2 w-2 rounded-full bg-mint" />
            </span>
            شبكة مهندسين متخصصين تحت هوية واحدة
          </motion.div>
          <h1 data-testid="hero-title" className="text-2xl font-bold text-white">
            {HERO_LINES.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-2">
                <motion.span
                  className={`block ${index === 2 ? "text-mint" : ""}`}
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.1, ease: EASE, delay: 0.25 + index * 0.14 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.85 }}
            data-testid="hero-desc"
            className="mt-8 max-w-xl text-base text-steel"
          >
            شبكة مهندسين متخصصين تحت هوية واحدة. بدون تسجيل وبدون انتظار.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 1 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={scrollToServices}
              data-testid="hero-choose-service-btn"
              className="group inline-flex items-center gap-3 rounded-full bg-mint px-8 py-4 text-lg font-bold text-ink transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_44px_-10px_rgba(61,255,139,0.7)]"
            >
              اختر خدمتك الآن
              <ArrowDown className="h-5 w-5 transition-transform duration-300 group-hover:translate-y-1" />
            </button>
            <WhatsAppButton variant="ghost" testId="hero-whatsapp-btn" />
          </motion.div>
        </div>
        <motion.div style={{ y: cardY }} className="lg:col-span-5 [perspective:1400px]">
          <HeroCard rx={rx} ry={ry} />
        </motion.div>
      </div>
    </section>
  );
}