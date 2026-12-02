import { cn } from "@/lib/cn";

/**
 * A visible, honest gap: marks content Infinitica has not supplied yet,
 * so nothing on the site is invented. Search the code for <Placeholder to find them all.
 */
export function Placeholder({
  label,
  children,
  className,
}: {
  label: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-dashed border-line-strong bg-white/[0.015] p-5 sm:p-6",
        className,
      )}
    >
      <p className="t-label text-mist">
        <span className="mr-2 inline-block size-1.5 translate-y-[-2px] rounded-full bg-aurora align-middle" />
        Awaiting content: {label}
      </p>
      {children && <div className="mt-2 text-[0.9375rem] leading-relaxed text-dim">{children}</div>}
    </div>
  );
}
