import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Chart01Icon,
  Mortarboard01Icon,
  Wallet01Icon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons";
import Reveal from "@/components/Reveal";
import { WHATSAPP_URL } from "@/lib/site";

const proofPoints = [
  {
    icon: Wallet01Icon,
    title: "Fees from ₦85,000 a term",
    text: "Instalment options for parents, with the full fee sheet on the admissions page.",
  },
  {
    icon: Chart01Icon,
    title: "Parent portal included",
    text: "Results, fee balances, attendance and school notices on your phone.",
  },
  {
    icon: Mortarboard01Icon,
    title: "Nursery to SS3 in Warri",
    text: "One school from foundation years through senior secondary.",
  },
];

/**
 * Hero: full-bleed campus photograph with the admissions message anchored
 * over a navy gradient. No eyebrow/kicker — the headline leads. Only the
 * photograph (fade) and the proof-points card (scale) animate; headline,
 * copy and buttons are never animated. Everything wraps inside px-5 so
 * nothing overflows a 360px phone.
 */
export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <Reveal variant="fade" className="absolute inset-0 -z-20">
        <Image
          src="https://images.pexels.com/photos/40711345/pexels-photo-40711345.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Students at Fairview Academy in Warri"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </Reveal>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-[#0a1f45]/94 via-[#0a1f45]/78 to-[#123c82]/30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-[#0a1f45]/92 via-transparent to-[#0a1f45]/35"
      />

      <div className="mx-auto flex min-h-[88svh] w-full max-w-6xl flex-col justify-end px-5 pt-24 pb-10 sm:px-6 sm:pb-14 lg:min-h-[92svh] lg:pt-32 lg:pb-16">
        <div className="max-w-2xl">
          <h1 className="text-[2.55rem] leading-[1.04] font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Admissions open at Fairview Academy
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
            A nursery, primary and secondary school in Warri, Delta State,
            blending strong academics with practical learning. Book a visit,
            meet the teachers, and see the school before you decide.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="/admissions"
              className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-white bg-white py-2 pr-6 pl-2 text-sm font-semibold text-navy transition-colors hover:border-blue-light hover:bg-blue-light"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-400 text-navy">
                <HugeiconsIcon icon={Mortarboard01Icon} size={20} />
              </span>
              Apply for admission
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/60 bg-transparent px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white"
            >
              <HugeiconsIcon
                icon={WhatsappIcon}
                size={19}
                className="shrink-0 text-[#4ade80]"
              />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <Reveal variant="scale" className="mt-12 w-full lg:mt-16">
          <ul className="grid gap-px overflow-hidden rounded-3xl border border-white/20 bg-white/15 backdrop-blur-md sm:grid-cols-3">
            {proofPoints.map((point) => (
              <li key={point.title} className="bg-[#0a1f45]/45 p-5 sm:p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-400/20 text-amber-300">
                  <HugeiconsIcon icon={point.icon} size={21} />
                </span>
                <p className="mt-3 text-sm font-semibold text-white">
                  {point.title}
                </p>
                <p className="mt-1 text-sm leading-6 text-white/75">
                  {point.text}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
