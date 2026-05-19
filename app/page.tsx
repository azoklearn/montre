import { About } from "@/components/About";
import { Collections } from "@/components/Collections";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Preloader } from "@/components/Preloader";
import { Prestige } from "@/components/Prestige";
import { Services } from "@/components/Services";
import { SmoothScroll } from "@/components/SmoothScroll";
import { TradeSection } from "@/components/TradeSection";
import { business } from "@/data/business";

export default function Home() {
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "JewelryStore",
    name: business.name,
    image: "https://davinciwatchesparis.com/images/logo.png",
    address: {
      "@type": "PostalAddress",
      streetAddress: business.streetAddress,
      postalCode: business.postalCode,
      addressLocality: business.city,
      addressCountry: business.country
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: business.ratingValue,
      reviewCount: business.reviewCount
    },
    url: "https://davinciwatchesparis.com",
    sameAs: [business.chatUrl]
  };

  return (
    <>
      <Preloader />
      <SmoothScroll />
      <Navbar />
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <Hero />
        <Collections />
        <Services />
        <TradeSection />
        <Prestige />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
