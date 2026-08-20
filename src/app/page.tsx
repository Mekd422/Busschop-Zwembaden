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
      <Header />

      <main className="flex-1 w-full">
        <Hero />

        <Introduction />

        <Services />

        <WhyBusschop />

        <Gallery />

        <ContactCTA />
      </main>

      <Footer />
    </>
  );
}

