import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import Reveal from "@/components/Reveal";

const steps = [
  {
    number: "01",
    title: "Submit your application",
    description:
      "Send the enquiry form or a WhatsApp message, then bring the required documents when you visit us in Warri.",
  },
  {
    number: "02",
    title: "Assessment & interview",
    description:
      "We meet the student and, for older applicants, review a short assessment.",
  },
  {
    number: "03",
    title: "Receive your offer",
    description: "Families hear back within two weeks of the interview.",
  },
  {
    number: "04",
    title: "Enroll & get settled",
    description:
      "Confirm your place, complete payment, and pick up the welcome pack.",
  },
];

export default function Admissions() {
  return (
    <section id="admissions" className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <div className="max-w-xl">
          <h2 className="text-3xl font-bold leading-tight text-foreground">
            How to apply to Fairview Academy
          </h2>
          <p className="mt-4 text-base leading-7 text-foreground/70">
            Four steps from application to your child&apos;s first day.
          </p>
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal key={step.number} delay={i * 110}>
            <div className="relative pl-0">
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-blue">
                  {step.number}
                </span>
                {i < steps.length - 1 && (
                  <span className="hidden h-px flex-1 bg-navy/10 lg:block" />
                )}
              </div>
              <h3 className="mt-4 text-base font-medium text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-foreground/70">
                {step.description}
              </p>
            </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap gap-4">
          <a
            href="/admissions"
            className="inline-flex items-center gap-2 rounded-full border border-blue bg-blue px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-700 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue/25 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            Start your application
            <HugeiconsIcon icon={ArrowRight02Icon} size={16} />
          </a>
          <a
            href="/admissions#fees"
            className="inline-flex items-center gap-2 rounded-full border border-navy/30 bg-transparent px-6 py-3 text-sm font-medium text-navy transition-all duration-300 hover:-translate-y-0.5 hover:border-blue hover:bg-transparent hover:text-blue motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            See sample school fees
          </a>
        </div>
      </div>
    </section>
  );
}
