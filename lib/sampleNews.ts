export type SampleNewsPost = {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  coverImageUrl?: string;
  category?: string;
  publishedAt: string;
};

// Sample stories shown until real news is published from the portal,
// so the public site never looks empty. Replace with the school's own.
export const sampleNews: SampleNewsPost[] = [
  {
    _id: "sample-admissions-open",
    title: "Admissions open for nursery, primary and secondary classes",
    slug: "admissions-open-sample",
    excerpt:
      "Places are open across nursery, primary, JSS and SSS classes in Warri. Message us on WhatsApp to book a visit and an assessment for your child.",
    body: "Admissions are open for nursery, primary, junior secondary and senior secondary classes at Fairview Academy, Warri.\n\nParents can book a school visit, ask about sample term fees and instalment options, and arrange a short assessment for their child. Bring your child's birth certificate, a recent passport photograph and the last school report where applicable.\n\nThis is sample news content for the preview website. Replace it with your school's real admissions announcement.",
    coverImageUrl: "/hero.jpg",
    category: "Admissions (sample)",
    publishedAt: "2026-12-12",
  },
  {
    _id: "sample-inter-house-sports",
    title: "Inter-house sports: a full day of races, march past and house pride",
    slug: "inter-house-sports-sample",
    excerpt:
      "Our four houses competed in sprints, relays, long jump and the march past, with parents cheering from the sidelines.",
    body: "Fairview Academy held its annual inter-house sports day in Warri, with students from nursery to SS3 taking part in sprints, relays, long jump, tug of war and the march past.\n\nThank you to every parent who came to cheer. House points from the day count towards the end-of-term house trophy.\n\nThis is sample news content for the preview website. Replace it with your school's real event report and photos.",
    coverImageUrl: "/img1.jpg",
    category: "Events (sample)",
    publishedAt: "2026-11-28",
  },
  {
    _id: "sample-science-fair",
    title: "Science fair projects tackle water, power and everyday problems",
    slug: "science-fair-sample",
    excerpt:
      "JSS and SSS students presented working models on clean water, solar lighting and waste recycling at this term's science fair.",
    body: "Students in JSS and SSS presented science fair projects on clean water filtration, solar lighting for homes, and recycling everyday waste.\n\nParents walked the exhibition stands and asked questions, and the best projects will represent Fairview Academy at the next local schools competition.\n\nThis is sample news content for the preview website. Replace it with your school's real science fair story.",
    coverImageUrl: "/hero2.jpg",
    category: "Academics (sample)",
    publishedAt: "2026-10-17",
  },
];
