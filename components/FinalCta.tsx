import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  Calendar03Icon,
  Location01Icon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons";
import Reveal from "@/components/Reveal";
import { SCHOOL_ADDRESS, WHATSAPP_URL } from "@/lib/site";

/**
 * Final call to action, placed after the gallery and before the footer.
 * Layout is deliberately school-specific: a full-width campus photo with
 * the invitation anchored to the left and a visit-details card offset to
 * the lower right, rather than a centred band. Only the card animates
 * (Reveal); the heading, copy and buttons are never animated.
 */
export default function FinalCta() {
  return (
    <section
      aria-labelledby="final-cta-title"
      className="relative isolate overflow-hidden bg-navy text-white"
    >
      <Image
        src="/hero6.jpeg"
        alt=""
        fill
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-[#0a1f45]/92 via-[#123c82]/78 to-[#123c82]/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-[#0a1f45]/80 via-transparent to-[#0a1f45]/30"
      />

      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 sm:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:py-28">
        <div className="max-w-xl">
          <h2
            id="final-cta-title"
            className="text-4xl font-bold leading-[1.08] sm:text-5xl"
          >
            Come and see Fairview for yourself
          </h2>
          <p className="mt-5 max-w-md text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
            Admissions are open from nursery to SS3 in Warri. Book a visit,
            meet the teachers, and let your child sit the assessment before
            you decide.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="/admissions"
              className="inline-flex items-center gap-2 rounded-full border border-white bg-white px-6 py-3 text-sm font-semibold text-navy transition-colors hover:border-blue-light hover:bg-blue-light"
            >
              Apply for admission
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                size={18}
                className="text-blue"
              />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-transparent px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-transparent"
            >
              <HugeiconsIcon
                icon={WhatsappIcon}
                size={18}
                className="text-[#93c5fd]"
              />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <Reveal variant="scale" className="w-full max-w-sm lg:justify-self-end">
          <div className="rounded-3xl border border-white/25 bg-[#0a1f45]/55 p-6 backdrop-blur-sm">
            <p className="flex items-start gap-3 text-sm leading-6 text-white/90">
              <HugeiconsIcon
                icon={Location01Icon}
                size={20}
                className="mt-0.5 shrink-0 text-[#93c5fd]"
              />
              <span>{SCHOOL_ADDRESS}</span>
            </p>
            <p className="mt-4 flex items-start gap-3 text-sm leading-6 text-white/90">
              <HugeiconsIcon
                icon={Calendar03Icon}
                size={20}
                className="mt-0.5 shrink-0 text-[#93c5fd]"
              />
              <span>
                School tours run on weekday mornings during term. Sample fees
                start from ₦85,000 a term, with instalments for parents.
              </span>
            </p>
            <a
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-blue bg-blue px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-blue-700 hover:bg-blue-700"
            >
              Plan your visit
              <HugeiconsIcon icon={ArrowRight01Icon} size={17} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
