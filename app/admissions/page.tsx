import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CheckmarkCircle02Icon,
  File01Icon,
} from "@hugeicons/core-free-icons";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import EnquiryForm from "../../components/EnquiryForm";
import Reveal from "@/components/Reveal";

const steps = [
  {
    number: "01",
    title: "Make an enquiry",
    description:
      "Contact the school or visit the admissions office to discuss your child's intended class and entry point.",
  },
  {
    number: "02",
    title: "Submit application details",
    description:
      "Provide the student's details, parent or guardian contact information, previous school records, and required documents.",
  },
  {
    number: "03",
    title: "Assessment and interview",
    description:
      "The school reviews placement needs and may assess the student depending on age and class level.",
  },
  {
    number: "04",
    title: "Offer, fees, and welcome",
    description:
      "After admission is approved, families receive the offer details, fee guidance, class placement, and welcome information.",
  },
];

const requirements = [
  "Completed student application details",
  "Parent or guardian contact information",
  "Birth certificate or age declaration",
  "Recent passport photograph",
  "Previous school report, where applicable",
  "Medical or special learning information, where applicable",
];

const notes = [
  "Students are placed in classes based on age, academic readiness, and previous school records.",
  "Parents receive clear communication about fees, term dates, school expectations, and student progress.",
  "Class placement depends on age, previous school records, and assessment outcome.",
  "New families are guided through uniforms, books, resumption details, and first week expectations.",
];

export default function AdmissionsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <section className="bg-blue-light/35">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-[1fr_480px] lg:py-24">
            <div>
              <h1 className="mt-3 text-4xl font-bold leading-tight text-foreground lg:text-5xl">
                Admissions at Fairview Academy, Warri
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-foreground/70">
                Nursery, primary, JSS and SSS places in Warri. See the sample
                term fees below, then send the enquiry form.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#fees"
                  className="inline-flex items-center gap-2 rounded-full border border-blue bg-blue px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-700 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue/25 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  See sample school fees
                </a>
              </div>
            </div>
            <Reveal variant="scale">
            <div className="group relative h-80 overflow-hidden rounded-3xl bg-blue-light shadow-sm lg:h-96">
              <Image
                src="/hero6.jpeg"
                alt="Students on campus"
                fill
                priority
                className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </div>
            </Reveal>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold text-foreground">
              Admission steps
            </h2>
              <p className="mt-4 text-base leading-7 text-foreground/70">
              From enquiry to enrollment, our admissions team helps families
              understand the school, prepare the right documents, and choose the
              best class placement for each child.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <Reveal key={step.number} delay={i * 110} className="h-full">
              <article className="h-full rounded-3xl border border-navy/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-navy/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                <span className="text-sm font-semibold text-blue">
                  {step.number}
                </span>
                <h3 className="mt-4 text-base font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-foreground/70">
                  {step.description}
                </p>
              </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="bg-blue-light/35">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 lg:grid-cols-2 lg:py-24">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-blue">
                <HugeiconsIcon icon={File01Icon} size={24} />
              </div>
              <h2 className="mt-5 text-3xl font-bold text-foreground">
                What to prepare
              </h2>
              <p className="mt-4 text-base leading-7 text-foreground/70">
                These details help us understand the child&apos;s background,
                support needs, class placement, and family contact information.
              </p>
            </div>
            <div className="grid gap-3">
              {requirements.map((item, i) => (
                <Reveal key={item} delay={i * 70}>
                <div className="flex items-start gap-3 rounded-2xl bg-white p-4 text-sm text-foreground/70">
                  <HugeiconsIcon
                    icon={CheckmarkCircle02Icon}
                    size={18}
                    className="mt-0.5 shrink-0 text-blue"
                  />
                  {item}
                </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[420px_1fr]">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-light text-blue">
                <HugeiconsIcon icon={CheckmarkCircle02Icon} size={24} />
              </div>
              <h2 className="mt-5 text-3xl font-bold text-foreground">
                After acceptance
              </h2>
              <p className="mt-4 text-base leading-7 text-foreground/70">
                Once a place is offered, our team helps each family prepare for
                a smooth start from class placement and fee guidance to books,
                uniforms, and resumption information.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {notes.map((note, i) => (
                <Reveal key={note} delay={i * 90} className="h-full">
                <div className="h-full rounded-3xl border border-navy/10 bg-white p-5 text-sm leading-6 text-foreground/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-navy/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  {note}
                </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="fees" className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-foreground">
              School fees per term (sample)
            </h2>
            <p className="mt-4 text-base leading-7 text-foreground/70">
              Sample term fees for Fairview Academy, Warri, so parents can plan
              before they visit. Replace with your school&apos;s real fees.
            </p>
          </div>
          <Reveal variant="fade"><div className="mt-10 overflow-x-auto rounded-3xl border border-navy/10 bg-white">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-navy/10 text-foreground/55">
                  <th className="px-5 py-4 font-medium">Class</th>
                  <th className="px-5 py-4 font-medium">Tuition per term</th>
                  <th className="px-5 py-4 font-medium">Instalment option</th>
                </tr>
              </thead>
              <tbody className="text-foreground/75">
                <tr className="border-b border-navy/5">
                  <td className="px-5 py-4 font-medium text-foreground">Nursery</td>
                  <td className="px-5 py-4">₦85,000</td>
                  <td className="px-5 py-4">60% on resumption, 40% mid term</td>
                </tr>
                <tr className="border-b border-navy/5">
                  <td className="px-5 py-4 font-medium text-foreground">Primary</td>
                  <td className="px-5 py-4">₦120,000</td>
                  <td className="px-5 py-4">60% on resumption, 40% mid term</td>
                </tr>
                <tr className="border-b border-navy/5">
                  <td className="px-5 py-4 font-medium text-foreground">JSS</td>
                  <td className="px-5 py-4">₦180,000</td>
                  <td className="px-5 py-4">60% on resumption, 40% mid term</td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-medium text-foreground">SSS</td>
                  <td className="px-5 py-4">₦220,000</td>
                  <td className="px-5 py-4">60% on resumption, 40% mid term</td>
                </tr>
              </tbody>
            </table>
          </div></Reveal>
          <p className="mt-4 max-w-3xl text-sm leading-6 text-foreground/60">
            Sample fees exclude uniforms, books, transport and external exam
            fees. Parents can pay by bank transfer or through the parent
            portal and see their balance at any time. Ask admissions for the
            current fee sheet.
          </p>
        </section>

        <section className="bg-blue-light/35">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-foreground">
                Send an admissions enquiry
              </h2>
              <p className="mt-4 text-base leading-7 text-foreground/70">
                Tell us your child&apos;s class and we will reply with fees,
                available places and a visit time.
              </p>
            </div>
            <Reveal variant="fade"><div className="mt-10 max-w-3xl rounded-3xl bg-white p-6 sm:p-8">
              <EnquiryForm />
            </div></Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
