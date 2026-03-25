import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Specialists from "@/components/Specialists";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import ContactForm from "@/components/ContactForm";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f8f4] text-gray-800">
      <Header />
      <Hero />
      <Features />
      <HowItWorks />
      <Specialists />
      <Testimonials />
      <Pricing />
      <FAQ />
      <ContactForm />
      <CTA />
      <Footer />
    </main>
  );
}