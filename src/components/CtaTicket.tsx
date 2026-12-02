"use client";

import { useRouter } from "next/navigation";
import TearTicket from "./TearTicket";

/** Closing-CTA ticket: tearing off the stub takes the visitor to the contact page. */
export function CtaTicket() {
  const router = useRouter();

  return (
    <TearTicket
      image="/assets/who-we-are.jpg"
      imageAlt=""
      ariaLabel="Tear off the stub to start a conversation"
      // Let the stub fall away before navigating.
      onTear={() => window.setTimeout(() => router.push("/contact"), 900)}
      stub={
        <div className="flex h-full flex-col justify-between p-5 text-left">
          <p className="t-label text-aurora">Admit one</p>
          <div>
            <p className="t-h3 leading-tight">Let’s talk</p>
            <p className="mt-2 text-sm text-mist">Tear to begin</p>
          </div>
          <span className="font-mono text-xs text-dim">No. 000001</span>
        </div>
      }
      orientation="horizontal"
      scrim
      imageRadius={8}
      width={460}
      height={250}
      stubSize={150}
      radius={16}
      holes={12}
      holeSize={6}
      notch={3}
      roughness={0}
      tearAngle={30}
      stretch={30}
      resistance={0.45}
      rotate={4}
      tilt
      tiltMax={9}
      tiltReach={260}
      parallax={6}
      perspective={1000}
      background="#161120"
      color="#f4f4f4"
      border
      borderWidth={1}
      recenter
    >
      <span className="absolute bottom-5 left-5 t-label uppercase tracking-[0.12em]">Infinitica</span>
    </TearTicket>
  );
}
