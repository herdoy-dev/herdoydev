import * as React from "react";
import { cn } from "@/lib/utils";

export function Label({
  children,
  htmlFor,
  required,
}: {
  children: React.ReactNode;
  htmlFor: string;
  required?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="mb-1 block font-display text-[0.9375rem] font-bold">
      {children}
      {required && <span className="ml-0.5 text-error">*</span>}
    </label>
  );
}

const fieldStyles =
  "w-full rounded-xl border-2 border-ink bg-white px-3.5 py-2.5 text-base text-ink placeholder:text-ink-soft focus:outline-3 focus:outline-offset-2 focus:outline-blue disabled:opacity-60";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & { error?: boolean }
>(({ className, error, ...props }, ref) => (
  <input
    ref={ref}
    aria-invalid={error || undefined}
    className={cn(fieldStyles, error && "border-error", className)}
    {...props}
  />
));
Input.displayName = "Input";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & { error?: boolean }
>(({ className, error, ...props }, ref) => (
  <textarea
    ref={ref}
    aria-invalid={error || undefined}
    className={cn(fieldStyles, "min-h-36 resize-y", error && "border-error", className)}
    {...props}
  />
));
Textarea.displayName = "Textarea";

export const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement> & { error?: boolean }
>(({ className, error, children, ...props }, ref) => (
  <select
    ref={ref}
    aria-invalid={error || undefined}
    className={cn(
      fieldStyles,
      "appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2024%2024%22%20fill=%22none%22%20stroke=%22%23121212%22%20stroke-width=%223%22%3E%3Cpath%20d=%22M6%209l6%206%206-6%22/%3E%3C/svg%3E')] bg-[length:18px] bg-[right_0.75rem_center] bg-no-repeat pr-10",
      error && "border-error",
      className
    )}
    {...props}
  >
    {children}
  </select>
));
Select.displayName = "Select";

export function FieldError({ children }: { children?: string }) {
  if (!children) return null;
  return (
    <p role="alert" className="mt-1.5 text-sm font-bold text-error">
      {children}
    </p>
  );
}
