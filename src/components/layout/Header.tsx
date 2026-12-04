import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Logo } from "@/components/branding/Logo";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { EASE } from "@/constants/motion";
import { NAV } from "@/data/site";
import { cn } from "@/lib/utils";

function navTestId(to: string): string {
  return to.replace(/[/#]/g, "") || "home";
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname, hash]);

  return (
    <header
      data-testid="site-header"
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500",
        scrolled || open
          ? "border-b border-steel/15 bg-ink/80 backdrop-blur-xl"
          : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" data-testid="desktop-nav">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              data-testid={`nav-link-${navTestId(item.to)}`}
              className="rounded-full px-4 py-2 text-base text-steel transition-colors duration-300 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <WhatsAppButton
            size="sm"
            label="واتساب"
            testId="header-whatsapp-btn"
            className="hidden sm:inline-flex"
          />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            data-testid="mobile-menu-toggle"
            aria-label="القائمة"
            aria-expanded={open}
            className="grid h-11 w-11 place-items-center rounded-full border border-steel/25 text-white lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            data-testid="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="overflow-hidden lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 pb-8 pt-2">
              {NAV.map((item, index) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * index }}
                >
                  <Link
                    to={item.to}
                    data-testid={`mobile-nav-link-${navTestId(item.to)}`}
                    className="block border-b border-steel/10 py-4 text-base font-semibold text-white"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <WhatsAppButton
                label="تواصل عبر واتساب"
                testId="mobile-nav-whatsapp-btn"
                className="mt-6 w-full"
              />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}