import Link from "next/link";
import { cn } from "@/lib/cn";

export const buttonStyles = {
  base: "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.9375rem] font-semibold transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.98]",
  primary: "bg-aurora text-ink hover:bg-[#c48aff]",
  secondary: "border border-line-strong text-ice hover:border-aurora hover:bg-white/[0.04]",
};

type Props = React.ComponentProps<typeof Link> & { variant?: "primary" | "secondary" };

export function ButtonLink({ variant = "primary", className, ...props }: Props) {
  return <Link className={cn(buttonStyles.base, buttonStyles[variant], className)} {...props} />;
}

/** Inline text link with an underline that grows on hover. */
export function TextLink({ className, ...props }: React.ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        "t-label inline-flex rounded-sm text-aurora underline decoration-aurora/40 underline-offset-[6px] transition-[text-decoration-color] hover:decoration-aurora",
        className,
      )}
      {...props}
    />
  );
}
