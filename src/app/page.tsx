import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Introduction from "@/components/Introduction";
import Services from "@/components/Services";
import WhyBusschop from "@/components/WhyBusschop";
import Gallery from "@/components/Gallery";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Sticky Glassmorphism Header */}
      <Header />

      <main className="flex-1 w-full">
        {/* Cinematic Parallax Hero */}
        <Hero />

        {/* Brand positioning / Introduction */}
        <Introduction />

        {/* Service / Expertise Cards */}
        <Services />

        {/* Value pillars (Why Busschop & Service na verkoop) */}
        <WhyBusschop />

        {/* Portfolio / Image Inspiration Gallery */}
        <Gallery />

        {/* Direct Contact Links & Request Form */}
        <ContactCTA />
      </main>

      {/* Dark Footer with full business coordinates */}
      <Footer />
    </>
  );
}

