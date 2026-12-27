import Academics from "@/components/Academics";
import Admissions from "@/components/Admissions";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import LatestNews from "@/components/LatestNews";
import ParentPortal from "@/components/ParentPortal";
import ResultsBoard from "@/components/ResultsBoard";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      <Hero />
      <WhyUs />
      <Academics />
      <ResultsBoard />
      <ParentPortal />
      <Admissions />
      <Testimonials />
      <LatestNews />
      <Gallery />
      <FinalCta />
      <Footer />
      <main className="flex-1" />
    </div>
  );
}
