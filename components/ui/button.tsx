import * as React from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/** Chunky pill buttons: black outline, flat fill, a hard edge underneath. */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-ink text-center font-display font-bold uppercase tracking-[0.06em] shadow-[0_3px_0_var(--color-ink)] transition-transform duration-100 active:translate-y-[3px] active:shadow-none disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        primary: "bg-blue text-white hover:bg-blue-dark",
        secondary: "bg-white text-ink hover:bg-sky-light",
        yellow: "bg-yellow text-ink hover:bg-white",
      },
      size: {
        sm: "min-h-9 px-4 py-1 text-sm",
        md: "min-h-11 px-5 py-1.5 text-[0.9375rem]",
        lg: "min-h-12 px-7 py-2 text-lg",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

type ButtonBaseProps = VariantProps<typeof buttonVariants> & {
  className?: string;
  children: React.ReactNode;
};

type ButtonProps = ButtonBaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children">;

type ButtonLinkProps = ButtonBaseProps &
  Omit<React.ComponentProps<typeof Link>, "children">;

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button className={cn(buttonVariants({ variant, size }), className)} {...props} />
  );
}

export function ButtonLink({
  className,
  variant,
  size,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={cn(buttonVariants({ variant, size }), className)} {...props} />
  );
}

export { buttonVariants };
