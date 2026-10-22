import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

type Variant = "primary" | "outline" | "light" | "ghost-light" | "earth";

const styles: Record<Variant, string> = {
  primary: "bg-sage-deep text-cream hover:bg-sage-dark",
  earth: "bg-earth text-cream hover:bg-ink",
  outline: "border border-earth/70 text-earth hover:border-earth hover:bg-earth hover:text-cream",
  light: "bg-cream text-ink hover:bg-white",
  "ghost-light": "border border-cream/50 text-cream hover:bg-cream hover:text-ink",
};

type Props = {
  href: string;
  variant?: Variant;
  children: ReactNode;
  icon?: ReactNode | false;
  className?: string;
  external?: boolean;
} & Omit<ComponentProps<"a">, "href" | "children">;

export function Button({ href, variant = "primary", children, icon, className = "", external, ...rest }: Props) {
  const cls = `group label inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-3 transition-[background-color,color,border-color,transform] duration-300 ease-[var(--ease-soft)] hover:-translate-y-px active:translate-y-0 ${styles[variant]} ${className}`;
  const isExternal = external ?? /^(https?:|mailto:|tel:)/.test(href);
  // ↗ only for links that leave the site; → for pages on it.
  const iconEl =
    icon === false ? null : (
      <span
        aria-hidden="true"
        className={`transition-transform duration-300 ${isExternal ? "group-hover:translate-x-0.5 group-hover:-translate-y-0.5" : "group-hover:translate-x-0.5"}`}
      >
        {icon ?? (isExternal ? <ArrowUpRight className="size-4" strokeWidth={1.6} /> : <ArrowRight className="size-4" strokeWidth={1.6} />)}
      </span>
    );
  if (isExternal) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {children}
        {iconEl}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
      {iconEl}
    </Link>
  );
}
