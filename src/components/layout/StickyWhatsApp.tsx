import { motion } from "framer-motion";
import { WhatsAppIcon } from "@/components/whatsapp/WhatsAppButton";
import { waLink } from "@/data/site";

export function StickyWhatsApp() {
  return (
    <motion.a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل عبر واتساب"
      data-testid="sticky-whatsapp-btn"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.4, type: "spring", stiffness: 260, damping: 18 }}
      className="fixed bottom-5 left-5 z-50 grid h-16 w-16 place-items-center rounded-full bg-mint text-ink shadow-[0_12px_40px_-8px_rgba(61,255,139,0.7)] md:hidden"
    >
      <span className="pulse-ring absolute inset-0 rounded-full bg-mint" />
      <WhatsAppIcon className="relative h-8 w-8" />
    </motion.a>
  );
}