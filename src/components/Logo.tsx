import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

/** The official Infinitica mark (cropped, geometry untouched) with the wordmark set in Manrope. */
export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn("inline-flex items-center gap-2.5 rounded-md", className)}
    >
      <Image src="/assets/infinitica-mark.png" alt="" width={414} height={250} className="h-auto w-9" priority />
      <span className="text-[1.0625rem] font-bold tracking-[-0.01em]">Infinitica</span>
    </Link>
  );
}
