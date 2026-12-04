import { Link } from "react-router-dom";
import { ROUTES } from "@/constants/routes";

interface LogoMarkProps {
  className?: string;
}

export function LogoMark({ className = "h-9 w-9" }: LogoMarkProps) {
  return (
    <img
      src="/spirit-logo.png"
      alt=""
      aria-hidden="true"
      className={`${className} object-cover object-left`}
    />
  );
}

interface LogoProps {
  testId?: string;
}

export function Logo({ testId = "header-logo" }: LogoProps) {
  return (
    <Link
      to={ROUTES.home}
      data-testid={testId}
      className="group flex items-center"
      dir="ltr"
    >
      <img
        src="/spirit-logo.png"
        alt="SPIRIT - Software and System Solutions"
        className="h-12 w-36 object-contain transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </Link>
  );
}