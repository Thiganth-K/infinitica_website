import { Aurora } from "./Aurora";
import { ButtonLink } from "./ButtonLink";
import { CtaTicket } from "./CtaTicket";
import { cn } from "@/lib/cn";

export function ClosingCta({
  title = "Have a system in mind?",
  text = "Tell us what you are building, or where an existing system is holding you back.",
  action = "Start a conversation",
  ticket = false,
}: {
  title?: string;
  text?: string;
  action?: string;
  /** Show the tear-off ticket beside the text (home page). */
  ticket?: boolean;
}) {
  return (
    // content-visibility: the browser skips rendering (and the aurora animation) until it is near the viewport.
    <section className="relative overflow-hidden border-t border-line py-28 [contain-intrinsic-size:auto_40rem] [content-visibility:auto] sm:py-40">
      <Aurora direction="up" className="h-full" />
      <div
        className={cn(
          "wrap relative text-center",
          ticket && "grid items-center gap-16 lg:grid-cols-[minmax(0,1fr)_460px] lg:gap-20 lg:text-left",
        )}
      >
        <div>
          <h2 className={cn("reveal t-title mx-auto max-w-[16ch]", ticket && "lg:mx-0")}>{title}</h2>
          <p className={cn("t-lead mx-auto mt-6 max-w-xl text-mist", ticket && "lg:mx-0")}>{text}</p>
          <ButtonLink href="/contact" className="mt-10">
            {action}
          </ButtonLink>
        </div>
        {ticket && (
          <div className="mx-auto w-full max-w-[460px]">
            <CtaTicket />
          </div>
        )}
      </div>
    </section>
  );
}
