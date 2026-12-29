import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Book02Icon,
  Certificate01Icon,
  CheckmarkCircle02Icon,
  GraduationScrollIcon,
  TeacherIcon,
} from "@hugeicons/core-free-icons";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Reveal from "@/components/Reveal";

const stages = [
  {
    title: "Early years",
    ageRange: "Ages 3 to 5",
    image: "https://images.pexels.com/photos/1096783/pexels-photo-1096783.jpeg?auto=compress&cs=tinysrgb&w=1200",
    icon: Book02Icon,
    description:
      "Children build language, confidence, number sense, creativity, and social habits through guided play and structured discovery.",
  },
  {
    title: "Primary school",
    ageRange: "Ages 6 to 11",
    image: "https://images.pexels.com/photos/28593054/pexels-photo-28593054.jpeg?auto=compress&cs=tinysrgb&w=1200",
    icon: GraduationScrollIcon,
    description:
      "Learners develop strong foundations in literacy, numeracy, science, digital awareness, arts, and character formation.",
  },
  {
    title: "Secondary school",
    ageRange: "Ages 12 to 18",
    image: "https://images.pexels.com/photos/36830932/pexels-photo-36830932.jpeg?auto=compress&cs=tinysrgb&w=1200",
    icon: Certificate01Icon,
    description:
      "Students prepare for external examinations, leadership, higher education, and real world problem solving.",
  },
];

const approach = [
  "Structured lessons with continuous assessment",
  "Subject specialist teachers for focused instruction",
  "Class teachers who mentor and support each class",
  "Clear progress reports for students and parents",
  "Balanced academics, sports, clubs, creativity, and character",
  "Regular assignments, attendance monitoring, and termly assessments",
];

const subjects = [
  "English Language",
  "Mathematics",
  "Basic Science",
  "Social Studies",
  "Computer Studies",
  "Creative Arts",
  "Business Studies",
  "Civic Education",
  "Literature",
  "Physics",
  "Chemistry",
  "Biology",
];

export default function AcademicsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <section className="bg-blue-light/35">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-[1fr_480px] lg:py-24">
            <div>
              <h1 className="mt-3 text-4xl font-bold leading-tight text-foreground lg:text-5xl">
                Classes from nursery to SS3 at Fairview Academy, Warri
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-foreground/70">
                Our academic structure supports every stage of growth with
                strong classroom teaching, subject specific instruction,
                continuous assessment, and parent visible progress.
              </p>
            </div>
            <Reveal variant="scale">
            <div className="group relative h-80 overflow-hidden rounded-3xl bg-blue-light shadow-sm lg:h-96">
              <Image
                src="https://images.pexels.com/photos/36347353/pexels-photo-36347353.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="Students learning in school"
                fill
                priority
                className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </div>
            </Reveal>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-foreground">
              Academic stages
            </h2>
            <p className="mt-4 text-base leading-7 text-foreground/70">
              Each stage is designed to build on the previous one, helping
              students grow in knowledge, discipline, confidence, and curiosity.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {stages.map((stage, i) => (
              <Reveal key={stage.title} delay={i * 110} className="h-full">
              <article className="group h-full overflow-hidden rounded-3xl border border-navy/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-navy/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                <div className="relative h-52 bg-blue-light">
                  <Image
                    src={stage.image}
                    alt={stage.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
                <div className="p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-light text-blue">
                    <HugeiconsIcon icon={stage.icon} size={20} />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">
                    {stage.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-blue">
                    {stage.ageRange}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-foreground/70">
                    {stage.description}
                  </p>
                </div>
              </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="bg-blue-light/35">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 lg:grid-cols-2 lg:py-24">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-blue">
                <HugeiconsIcon icon={TeacherIcon} size={24} />
              </div>
              <h2 className="mt-5 text-3xl font-bold text-foreground">
                Teaching and assessment approach
              </h2>
              <p className="mt-4 text-base leading-7 text-foreground/70">
                Students are supported by class teachers who know them well and
                subject specialists who bring depth to each lesson. This balance
                helps every learner receive both personal guidance and strong
                academic instruction.
              </p>
            </div>
            <div className="grid gap-3">
              {approach.map((item, i) => (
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
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-xl">
              <h2 className="text-3xl font-bold text-foreground">
                Subject areas
              </h2>
              <p className="mt-4 text-base leading-7 text-foreground/70">
                Our subject offering gives students a strong foundation in core
                academics while making room for creativity, technology,
                leadership, and practical learning.
              </p>
            </div>
            <a
              href="/admissions"
              className="inline-block rounded-full border border-blue bg-blue px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-700 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue/25 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              Ask about admission
            </a>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {subjects.map((subject, i) => (
              <Reveal key={subject} delay={(i % 4) * 60}>
              <div className="rounded-2xl border border-navy/10 bg-white px-4 py-3 text-sm font-medium text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-blue/40 hover:bg-blue-light/60 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                {subject}
              </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="calendar" className="bg-blue-light/35">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-foreground">
                Term dates and resumption
              </h2>
              <p className="mt-4 text-base leading-7 text-foreground/70">
                2026/2027 session dates for Fairview Academy, Warri.
              </p>
            </div>
            <Reveal variant="fade"><div className="mt-10 overflow-x-auto rounded-3xl border border-navy/10 bg-white">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="border-b border-navy/10 text-foreground/55">
                    <th className="px-5 py-4 font-medium">Term</th>
                    <th className="px-5 py-4 font-medium">Resumption</th>
                    <th className="px-5 py-4 font-medium">Term ends</th>
                  </tr>
                </thead>
                <tbody className="text-foreground/75">
                  <tr className="border-b border-navy/5">
                    <td className="px-5 py-4 font-medium text-foreground">First term</td>
                    <td className="px-5 py-4">Monday 14 September 2026</td>
                    <td className="px-5 py-4">Friday 11 December 2026</td>
                  </tr>
                  <tr className="border-b border-navy/5">
                    <td className="px-5 py-4 font-medium text-foreground">Second term</td>
                    <td className="px-5 py-4">Monday 11 January 2027</td>
                    <td className="px-5 py-4">Friday 2 April 2027</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-medium text-foreground">Third term</td>
                    <td className="px-5 py-4">Monday 26 April 2027</td>
                    <td className="px-5 py-4">Friday 16 July 2027</td>
                  </tr>
                </tbody>
              </table>
            </div></Reveal>
            <p className="mt-4 text-xs text-foreground/45">
              Mid-term breaks, public holidays and exam weeks are shared
              with parents through the school portal.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
