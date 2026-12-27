import type { CSSProperties } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CalendarCheck01Icon,
  Chart01Icon,
  Notification01Icon,
  Wallet01Icon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons";
import { whatsappUrl } from "@/lib/site";
import Reveal from "@/components/Reveal";

const features = [
  {
    icon: Chart01Icon,
    title: "Results",
    description:
      "Parents see term results as soon as teachers publish them, not weeks later on report card day.",
  },
  {
    icon: Wallet01Icon,
    title: "Fees",
    description:
      "Fee balance and payment history on the phone. No queue at the bursary to ask what is left to pay.",
  },
  {
    icon: CalendarCheck01Icon,
    title: "Attendance",
    description:
      "Present or absent, day by day, so parents know their child arrived at school.",
  },
  {
    icon: Notification01Icon,
    title: "Notices",
    description:
      "Announcements from the school office reach every parent. No lost letters at the bottom of a bag.",
  },
];

const mockRows = [
  { label: "Results", value: "First term results published" },
  { label: "Fees", value: "Balance ₦25,000 · due 12 January" },
  { label: "Notices", value: "PTA meeting, Saturday 10am" },
];

export default function ParentPortal() {
  return (
    <section id="parent-portal" className="bg-navy">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <div>
          <h2 className="text-3xl font-bold leading-tight text-white">
            Parents follow Fairview Academy from their phone
          </h2>
          <p className="mt-4 max-w-md text-base leading-7 text-white/70">
            Every Fairview Academy family gets a parent portal account.
            Teachers and office staff update it once, and parents in Warri see
            it straight away.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {features.map((feature, i) => (
              <Reveal key={feature.title} delay={i * 90}>
              <div>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white">
                  <HugeiconsIcon icon={feature.icon} size={22} />
                </span>
                <h3 className="mt-3 text-base font-medium text-white">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-white/65">
                  {feature.description}
                </p>
              </div>
              </Reveal>
            ))}
          </div>

          <a
            href={whatsappUrl(
              "Hi, I saw the school sample website. I want a website with a parent portal for my school.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-blue px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90 hover:shadow-lg hover:shadow-blue/30 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <HugeiconsIcon icon={WhatsappIcon} size={18} />
            Get this for your school
          </a>
        </div>

        <Reveal variant="scale">
        <div
          aria-label="Sample parent portal dashboard"
          className="rounded-3xl bg-white p-6 shadow-xl sm:p-8"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-blue">
                Parent portal
              </p>
              <p className="mt-2 text-lg font-semibold text-foreground">
                Good morning, Mrs Okonkwo
              </p>
              <p className="mt-1 text-sm text-foreground/60">
                Adaeze Okonkwo · SS2
              </p>
            </div>
            <span className="rounded-full bg-blue-light px-3 py-1 text-xs font-medium text-blue">
              Sample dashboard
            </span>
          </div>

          <div className="mt-6 rounded-2xl bg-blue-light/60 p-5">
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-sm font-medium text-foreground">
                Attendance this term
              </p>
              <p className="text-sm font-semibold text-blue">96%</p>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white">
              <div className="bar-fill h-full rounded-full bg-blue" style={{ "--bar-w": "96%" } as CSSProperties} />
            </div>
            <p className="mt-3 text-xs text-foreground/60">
              Present today · marked in at 7:42am
            </p>
          </div>

          <ul className="mt-2 divide-y divide-navy/5">
            {mockRows.map((row) => (
              <li
                key={row.label}
                className="flex items-baseline justify-between gap-4 py-4"
              >
                <span className="text-sm font-medium text-foreground">
                  {row.label}
                </span>
                <span className="text-right text-sm text-foreground/65">
                  {row.value}
                </span>
              </li>
            ))}
          </ul>

          <p className="text-xs text-foreground/45">
            Sample data for this preview website. Your parents see their own
            child&apos;s real records.
          </p>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
