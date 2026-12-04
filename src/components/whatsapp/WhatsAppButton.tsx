import { waLink } from "@/data/site";
import { cn } from "@/lib/utils";

interface WhatsAppIconProps {
  className?: string;
}

export function WhatsAppIcon({ className = "h-5 w-5" }: WhatsAppIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.79-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.38 9.38 0 0 1-1.44-5.01c0-5.19 4.23-9.41 9.42-9.41 2.51 0 4.87.98 6.65 2.76a9.35 9.35 0 0 1 2.75 6.66c0 5.19-4.22 9.41-9.41 9.41M20.06 3.98A11.25 11.25 0 0 0 12.05.67C5.8.67.72 5.75.72 12c0 2 .52 3.95 1.52 5.66L.62 23.33l5.8-1.52a11.3 11.3 0 0 0 5.62 1.43h.01c6.24 0 11.33-5.08 11.33-11.33 0-3.03-1.18-5.87-3.32-8.01" />
    </svg>
  );
}

type ButtonSize = "sm" | "md" | "lg";
type ButtonVariant = "solid" | "ghost";

const SIZES: Record<ButtonSize, string> = {
  sm: "px-4 py-2.5 text-sm gap-2",
  md: "px-6 py-3.5 text-base gap-2.5",
  lg: "px-8 py-5 text-lg gap-3",
};

const VARIANTS: Record<ButtonVariant, string> = {
  solid:
    "bg-mint text-ink shadow-[0_0_0_rgba(61,255,139,0)] hover:shadow-[0_10px_40px_-8px_rgba(61,255,139,0.6)]",
  ghost: "border border-steel/30 text-white hover:border-mint hover:text-mint",
};

interface WhatsAppButtonProps {
  label?: string;
  message?: string;
  size?: ButtonSize;
  variant?: ButtonVariant;
  className?: string;
  testId?: string;
}

export function WhatsAppButton({
  label = "تواصل مع المهندس المختص",
  message,
  size = "md",
  variant = "solid",
  className,
  testId,
}: WhatsAppButtonProps) {
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      data-testid={testId}
      className={cn(
        "group inline-flex items-center justify-center rounded-full font-bold transition-[box-shadow,transform,color,border-color] duration-300 hover:-translate-y-0.5 active:translate-y-0",
        SIZES[size],
        VARIANTS[variant],
        className,
      )}
    >
      <WhatsAppIcon className={size === "lg" ? "h-6 w-6" : "h-5 w-5"} />
      <span>{label}</span>
    </a>
  );
}