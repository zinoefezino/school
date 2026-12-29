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
    _id: "news-admissions-open",
    title: "Admissions open for nursery, primary and secondary classes",
    slug: "admissions-open",
    excerpt:
      "Places are open across nursery, primary, JSS and SSS classes in Warri. Message us on WhatsApp to book a visit and an assessment for your child.",
    body: "Admissions are open for nursery, primary, junior secondary and senior secondary classes at Fairview Academy, Warri.\n\nParents can book a school visit, ask about term fees and instalment options, and arrange a short assessment for their child. Bring your child's birth certificate, a recent passport photograph and the last school report where applicable.",
    coverImageUrl: "https://images.pexels.com/photos/40711345/pexels-photo-40711345.jpeg?auto=compress&cs=tinysrgb&w=1600",
    category: "Admissions",
    publishedAt: "2026-12-12",
  },
  {
    _id: "news-inter-house-sports",
    title: "Inter-house sports: a full day of races, march past and house pride",
    slug: "inter-house-sports",
    excerpt:
      "Our four houses competed in sprints, relays, long jump and the march past, with parents cheering from the sidelines.",
    body: "Fairview Academy held its annual inter-house sports day in Warri, with students from nursery to SS3 taking part in sprints, relays, long jump, tug of war and the march past.\n\nThank you to every parent who came to cheer. House points from the day count towards the end-of-term house trophy.",
    coverImageUrl: "https://images.pexels.com/photos/11326786/pexels-photo-11326786.jpeg?auto=compress&cs=tinysrgb&w=1600",
    category: "Events",
    publishedAt: "2026-11-28",
  },
  {
    _id: "news-science-fair",
    title: "Science fair projects tackle water, power and everyday problems",
    slug: "science-fair",
    excerpt:
      "JSS and SSS students presented working models on clean water, solar lighting and waste recycling at this term's science fair.",
    body: "Students in JSS and SSS presented science fair projects on clean water filtration, solar lighting for homes, and recycling everyday waste.\n\nParents walked the exhibition stands and asked questions, and the best projects will represent Fairview Academy at the next local schools competition.",
    coverImageUrl: "https://images.pexels.com/photos/34211750/pexels-photo-34211750.jpeg?auto=compress&cs=tinysrgb&w=1600",
    category: "Academics",
    publishedAt: "2026-10-17",
  },
];
