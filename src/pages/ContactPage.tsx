import { ArrowLeft, Send } from "lucide-react";
import { type ChangeEvent, type FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { WhatsAppIcon } from "@/components/whatsapp/WhatsAppButton";
import { ROUTES } from "@/constants/routes";
import { SERVICES, waLink } from "@/data/site";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { cn } from "@/lib/utils";

interface ContactFormState {
  name: string;
  contact: string;
  message: string;
}

const INPUT_CLASS =
  "w-full rounded-2xl border border-steel/20 bg-ink-deep px-5 py-4 text-white placeholder:text-steel/70 outline-none transition-colors duration-300 focus:border-mint";

const INITIAL_FORM: ContactFormState = {
  name: "",
  contact: "",
  message: "",
};

export default function ContactPage() {
  useDocumentTitle("تواصل معنا");
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);

  const updateField =
    (key: keyof ContactFormState) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((current) => ({ ...current, [key]: event.target.value }));
    };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = `مرحباً SPIRIT\nالاسم: ${form.name}\nللتواصل: ${form.contact}\nالرسالة: ${form.message}`;
    window.open(waLink(text), "_blank", "noopener,noreferrer");
  };

  return (
    <main data-testid="contact-page">
      <PageHero
        eyebrow="/ contact"
        title="تواصل معنا"
        desc="للأسئلة العامة عن SPIRIT، اكتب رسالتك وسنرد عليك عبر واتساب."
        testId="contact-title"
      />
      <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-28 pt-8 sm:px-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <form
            onSubmit={submit}
            data-testid="contact-form"
            className="space-y-5 rounded-3xl border border-steel/15 bg-ink-panel/60 p-6 sm:p-10"
          >
            <label className="block">
              <span className="mb-2 block text-sm text-steel">الاسم</span>
              <input
                required
                value={form.name}
                onChange={updateField("name")}
                data-testid="contact-name-input"
                className={INPUT_CLASS}
                placeholder="اسمك الكامل"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-steel">
                رقم الجوال أو البريد الإلكتروني
              </span>
              <input
                required
                value={form.contact}
                onChange={updateField("contact")}
                data-testid="contact-info-input"
                className={INPUT_CLASS}
                placeholder="09xxxxxxxx أو name@email.com"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-steel">الرسالة</span>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={updateField("message")}
                data-testid="contact-message-input"
                className={cn(INPUT_CLASS, "resize-none")}
                placeholder="اكتب سؤالك هنا"
              />
            </label>
            <button
              type="submit"
              data-testid="contact-submit-btn"
              className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-mint px-8 py-4 text-lg font-bold text-ink transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_44px_-10px_rgba(61,255,139,0.7)] sm:w-auto"
            >
              <WhatsAppIcon className="h-5 w-5" />
              إرسال عبر واتساب
              <Send className="h-4 w-4 -scale-x-100" />
            </button>
          </form>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-5">
          <div
            data-testid="contact-service-reminder"
            className="rounded-3xl border border-mint/25 bg-ink-deep p-6 sm:p-8"
          >
            <h2 className="text-xl font-bold text-white">تريد خدمة محددة؟</h2>
            <p className="mt-3 text-base text-steel">
              اختر الخدمة للتواصل مباشرة مع المهندس المختص.
            </p>
            <ul className="mt-6 divide-y divide-steel/10">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={ROUTES.service(service.slug)}
                    data-testid={`contact-service-link-${service.slug}`}
                    className="group flex items-center justify-between gap-4 py-4 text-white transition-colors hover:text-mint"
                  >
                    {service.title}
                    <ArrowLeft className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>
    </main>
  );
}