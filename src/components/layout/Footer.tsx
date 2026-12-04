import { Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { Logo } from "@/components/branding/Logo";
import { WhatsAppIcon } from "@/components/whatsapp/WhatsAppButton";
import { ROUTES } from "@/constants/routes";
import { CONTACT, NAV, SERVICES, waLink } from "@/data/site";

export function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="relative border-t border-steel/15 bg-ink-deep pb-28 pt-20 md:pb-10"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo testId="footer-logo" />
          <p className="mt-5 max-w-xs text-base text-steel">
            شبكة مهندسين متخصصين تحت هوية واحدة.
          </p>
        </div>
        <div className="md:col-span-2">
          <h4 className="mb-5 text-sm font-bold text-white">روابط</h4>
          <ul className="space-y-3">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-steel transition-colors hover:text-mint"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <h4 className="mb-5 text-sm font-bold text-white">الخدمات</h4>
          <ul className="space-y-3">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <Link
                  to={ROUTES.service(service.slug)}
                  className="text-steel transition-colors hover:text-mint"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <h4 className="mb-5 text-sm font-bold text-white">تواصل</h4>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="footer-whatsapp-number"
            className="flex items-center gap-3 text-white transition-colors hover:text-mint"
          >
            <WhatsAppIcon className="h-5 w-5 text-mint" />
            <span dir="ltr">
              {CONTACT.whatsappDisplay}
            </span>
          </a>
          <a
            href={`mailto:${CONTACT.email}`}
            data-testid="footer-email"
            className="mt-4 flex items-center gap-3 break-all text-white transition-colors hover:text-mint"
          >
            <Mail className="h-5 w-5 shrink-0 text-mint" />
            <span className="text-sm">{CONTACT.email}</span>
          </a>
        </div>
      </div>
      <div className="mx-auto mt-16 flex max-w-7xl flex-col gap-3 border-t border-steel/10 px-5 pt-8 text-sm text-steel sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p data-testid="footer-credit">تم تطوير الموقع من قبل فريق SPIRIT</p>
        <p dir="ltr">
          © {new Date().getFullYear()} SPIRIT
        </p>
      </div>
    </footer>
  );
}