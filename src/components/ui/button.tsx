import Link, { type LinkProps } from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "soft" | "success";
type ButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "border border-white/20 bg-[linear-gradient(135deg,var(--brand-violet),var(--brand-turquoise))] text-white shadow-[0_16px_34px_rgba(75,0,130,0.24)] hover:shadow-[0_20px_42px_rgba(64,224,208,0.22)]",
  secondary:
    "border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.94),rgba(166,203,211,0.12))] text-[var(--primary-dark)] shadow-[0_12px_28px_rgba(75,0,130,0.08)] hover:bg-white",
  outline:
    "border border-[rgba(138,43,226,0.24)] bg-white/66 text-[var(--primary-dark)] shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] hover:bg-[rgba(166,203,211,0.18)]",
  ghost: "bg-transparent text-[var(--primary-dark)] hover:bg-white/70",
  soft: "border border-white/50 bg-[linear-gradient(180deg,rgba(166,203,211,0.22),rgba(255,255,255,0.4))] text-[var(--primary-dark)] hover:bg-[rgba(166,203,211,0.26)]",
  success:
    "border border-[rgba(64,224,208,0.22)] bg-[linear-gradient(180deg,rgba(64,224,208,0.12),rgba(255,255,255,0.42))] text-[var(--brand-turquoise)] hover:bg-[rgba(64,224,208,0.18)]",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-5 text-sm sm:text-base",
  lg: "h-14 px-7 text-base",
};

type SharedProps = {
  children: ReactNode;
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
};

type ButtonProps = SharedProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof SharedProps> & {
    href?: never;
  };

type LinkButtonProps = SharedProps &
  Omit<LinkProps, keyof SharedProps> & {
    href: string;
  };

export function Button(props: ButtonProps | LinkButtonProps) {
  const {
    children,
    className,
    variant = "primary",
    size = "md",
    iconLeft,
    iconRight,
    ...rest
  } = props;

  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap backdrop-blur-sm",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );

  const content = (
    <>
      {iconLeft}
      <span>{children}</span>
      {iconRight}
    </>
  );

  if ("href" in props) {
    const linkProps = rest as Omit<LinkButtonProps, keyof SharedProps>;
    return (
      <Link className={classes} {...linkProps}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as Omit<ButtonProps, keyof SharedProps>)}>
      {content}
    </button>
  );
}
