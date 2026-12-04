import { motion, type MotionValue } from "framer-motion";
import { LogoMark } from "@/components/branding/Logo";
import { WhatsAppIcon } from "@/components/whatsapp/WhatsAppButton";
import { EASE } from "@/constants/motion";
import { SERVICES } from "@/data/site";

interface ChatBubbleProps {
  me?: boolean;
  delay: number;
  children: string;
}

function ChatBubble({ me = false, delay, children }: ChatBubbleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: EASE, delay }}
      className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${
        me ? "self-start rounded-tr-sm bg-mint text-ink" : "self-end rounded-tl-sm bg-ink-line text-white"
      }`}
    >
      {children}
    </motion.div>
  );
}

interface HeroCardProps {
  rx: MotionValue<number>;
  ry: MotionValue<number>;
}

export function HeroCard({ rx, ry }: HeroCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, rotateX: 25, y: 60 }}
      animate={{ opacity: 1, rotateX: 0, y: 0 }}
      transition={{ duration: 1.4, ease: EASE, delay: 0.5 }}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      data-testid="hero-3d-card"
      className="relative mx-auto w-full max-w-md"
    >
      <div className="absolute -inset-6 rounded-[2.5rem] border border-steel/10 [transform:translateZ(-60px)]" />
      <div className="relative rounded-[2rem] border border-steel/20 bg-ink-panel/90 p-5 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:p-6">
        <div className="flex items-center justify-between border-b border-steel/15 pb-4">
          <div className="flex items-center gap-3">
            <LogoMark className="h-10 w-10" />
            <div>
              <p className="text-sm font-bold text-white">المهندس المختص</p>
              <p className="flex items-center gap-1.5 text-sm text-mint">
                <span className="h-1.5 w-1.5 rounded-full bg-mint" />
                متصل الآن
              </p>
            </div>
          </div>
          <WhatsAppIcon className="h-6 w-6 text-mint" />
        </div>
        <div className="flex flex-col gap-3 py-5">
          <ChatBubble me delay={1.2}>
            مرحباً، أحتاج خدمة تصميم موقع لمتجري.
          </ChatBubble>
          <ChatBubble delay={1.7}>
            أهلاً بك! أنا المهندس المختص، أخبرني بتفاصيل مشروعك.
          </ChatBubble>
        </div>
        <div className="grid grid-cols-3 gap-2 [transform:translateZ(40px)]">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2 + index * 0.08, duration: 0.5, ease: EASE }}
                className="grid aspect-[4/3] place-items-center rounded-xl border border-steel/15 bg-ink text-steel"
              >
                <Icon className="h-5 w-5" strokeWidth={1.5} />
              </motion.div>
            );
          })}
        </div>
      </div>
      <div
        dir="ltr"
        className="absolute -bottom-5 -right-3 rounded-full border border-mint/40 bg-ink px-4 py-2 text-sm text-mint shadow-lg [transform:translateZ(80px)]"
      >
        6 services · 1 identity
      </div>
    </motion.div>
  );
}