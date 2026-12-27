import Reveal from "@/components/Reveal";

const summary = [
  {
    exam: "WAEC 2025",
    headline: "96%",
    detail: "of candidates earned five credits or more, including English and Maths",
  },
  {
    exam: "NECO 2025",
    headline: "94%",
    detail: "of candidates earned five credits or more, including English and Maths",
  },
  {
    exam: "JAMB 2025",
    headline: "268",
    detail: "average UTME score, with a highest score of 324",
  },
];

const topStudents = [
  { name: "Adaeze Nwosu", exam: "WAEC", result: "8 A1s" },
  { name: "Efe Oghenekaro", exam: "JAMB", result: "324" },
  { name: "Chiamaka Obi", exam: "WAEC", result: "7 A1s" },
  { name: "Fatima Bello", exam: "JAMB", result: "312" },
  { name: "Ibrahim Musa", exam: "NECO", result: "7 A grades" },
];

export default function ResultsBoard() {
  return (
    <section id="results" className="bg-blue-light/50">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold leading-tight text-foreground">
              Exam results at Fairview Academy
            </h2>
            <p className="mt-4 text-base leading-7 text-foreground/70">
              Parents in Warri choose a school on results, so we publish ours
              every year: WAEC, NECO and JAMB, in the open.
            </p>
          </div>
          <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-blue ring-1 ring-navy/10">
            Sample results
          </span>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {summary.map((item, i) => (
            <Reveal key={item.exam} delay={i * 110} className="h-full">
            <div className="h-full rounded-3xl border border-navy/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-navy/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
              <p className="text-xs font-medium uppercase tracking-wide text-blue">
                {item.exam}
              </p>
              <p className="mt-3 text-4xl font-bold text-foreground">
                {item.headline}
              </p>
              <p className="mt-2 text-sm leading-6 text-foreground/70">
                {item.detail}
              </p>
            </div>
            </Reveal>
          ))}
        </div>

        <Reveal variant="fade">
        <div className="mt-6 overflow-x-auto rounded-3xl border border-navy/10 bg-white">
          <table className="w-full min-w-105 text-left text-sm">
            <caption className="px-6 pt-6 text-left text-base font-medium text-foreground">
              Top students, 2025
            </caption>
            <thead>
              <tr className="border-b border-navy/10 text-xs uppercase tracking-wide text-foreground/50">
                <th scope="col" className="px-6 py-4 font-medium">
                  Student
                </th>
                <th scope="col" className="px-6 py-4 font-medium">
                  Exam
                </th>
                <th scope="col" className="px-6 py-4 text-right font-medium">
                  Result
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy/5">
              {topStudents.map((student) => (
                <tr key={`${student.name}-${student.exam}`}>
                  <td className="px-6 py-4 font-medium text-foreground">
                    {student.name}
                  </td>
                  <td className="px-6 py-4 text-foreground/70">
                    {student.exam}
                  </td>
                  <td className="px-6 py-4 text-right font-semibold text-blue">
                    {student.result}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </Reveal>

        <p className="mt-4 text-xs text-foreground/45">
          Sample results for this preview website. Your school replaces these
          with its own WAEC, NECO and JAMB results each year.
        </p>
      </div>
    </section>
  );
}
