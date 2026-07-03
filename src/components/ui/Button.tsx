import Link from "next/link";
import { ComponentPropsWithoutRef } from "react";

type Variant = "dark" | "outline" | "burgundy" | "gold" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center font-jost tracking-[0.15em] uppercase text-xs transition-all duration-300 disabled:opacity-40 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  dark: "bg-pharma-ink text-pharma-cream hover:bg-black border border-pharma-ink",
  outline:
    "bg-transparent text-pharma-ink border border-pharma-ink hover:bg-pharma-ink hover:text-pharma-cream",
  burgundy:
    "bg-pharma-burgundy text-white border border-pharma-burgundy hover:bg-[#741d2b]",
  gold: "bg-transparent text-white border border-pharma-gold hover:bg-pharma-gold hover:text-pharma-ink",
  ghost:
    "bg-transparent text-pharma-ink-soft hover:text-pharma-ink underline underline-offset-4 decoration-pharma-line",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2",
  md: "px-7 py-3.5",
  lg: "px-9 py-4",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  className?: string;
}

type ButtonAsButton = CommonProps &
  ComponentPropsWithoutRef<"button"> & { href?: undefined };
type ButtonAsLink = CommonProps & { href: string; children: React.ReactNode };

export default function Button(props: ButtonAsButton | ButtonAsLink) {
  const {
    variant = "dark",
    size = "md",
    fullWidth = false,
    className = "",
    ...rest
  } = props;

  const cls = `${base} ${variants[variant]} ${sizes[size]} ${
    fullWidth ? "w-full" : ""
  } ${className}`;

  if ("href" in props && props.href) {
    const { href, children } = props as ButtonAsLink;
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }

  return <button className={cls} {...(rest as ComponentPropsWithoutRef<"button">)} />;
}
