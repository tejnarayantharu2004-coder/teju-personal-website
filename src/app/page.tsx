import { MessageCircle } from "lucide-react";
import Benefits from "../../components/Benefits";
import CaseStudies from "../../components/CaseStudies";
import CTA from "../../components/CTA";
import FAQ from "../../components/FAQ";
import Footer from "../../components/Footer";
import Hero from "../../components/Hero";
import Includes from "../../components/Includes";
import Navbar from "../../components/Navbar";
import Pain from "../../components/Pain";
import Problem from "../../components/Problem";
import Solution from "../../components/Solution";
import Steps from "../../components/Steps";
import Testimonials from "../../components/Testimonials";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0b0b0b] text-stone-50">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(212,175,55,0.18),transparent_34%),radial-gradient(circle_at_85%_15%,rgba(201,164,76,0.12),transparent_30%),linear-gradient(180deg,#0b0b0b_0%,#111111_52%,#080808_100%)]" />
      <Navbar />
      <Hero />
      <Pain />
      <Problem />
      <Solution />
      <Steps />
      <Benefits />
      <Includes />
      <Testimonials />
      <CaseStudies />
      <FAQ />
      <CTA />
      <Footer />
      <a
        href="https://wa.me/9779804424395?text=Hi%20TPT%2C%20I%20want%20to%20discuss%20Meta%20Ads."
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-black shadow-[0_18px_45px_rgba(37,211,102,0.35)] transition hover:-translate-y-1 hover:bg-[#31e176]"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>
    </main>
  );
}
