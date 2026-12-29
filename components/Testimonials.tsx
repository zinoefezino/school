import Reveal from "@/components/Reveal";

const testimonials = [
  {
    quote:
      "My daughter joined in Primary 3 reading below her class level. By the end of the year she was reading chapter books on her own and came second in her class.",
    name: "Mrs Efe Okonkwo",
    detail: "Parent, Effurun",
  },
  {
    quote:
      "I check my son's results, attendance and fee balance on my phone through the parent portal. No more waiting for report card day to know how he is doing.",
    name: "Mr Tega Akpore",
    detail: "Parent, Warri",
  },
  {
    quote:
      "The teachers called me before small issues became big ones. My son passed his BECE well and moved into SS1 science class with confidence.",
    name: "Mrs Blessing Adebayo",
    detail: "Parent, Warri",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <div className="max-w-xl">
          <h2 className="text-3xl font-bold leading-tight text-foreground">
            What Fairview Academy parents say
          </h2>
          <p className="mt-4 text-base leading-7 text-foreground/70">
            Real outcomes matter more than promises: reading progress, results
            parents can see, and teachers who communicate early.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((item, i) => (
            <Reveal key={item.name} delay={i * 110} className="h-full">
            <figure className="flex h-full flex-col rounded-3xl border border-navy/10 bg-blue-light/35 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-navy/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
              <blockquote className="flex-1 text-sm leading-7 text-foreground/80">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 text-sm">
                <span className="font-semibold text-foreground">{item.name}</span>
                <span className="block text-foreground/55">{item.detail}</span>
              </figcaption>
            </figure>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-sm leading-6 text-foreground/60">
          Sample testimonials, replaced with your own when this website is
          built for your school.
        </p>
      </div>
    </section>
  );
}
