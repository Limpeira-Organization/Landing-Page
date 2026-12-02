import { AnnouncementBar, Header } from "@/components/Header";
import { Faq } from "@/components/sections/Faq";
import { FeatureCarousel } from "@/components/sections/FeatureCarousel";
import { FooterCta } from "@/components/sections/FooterCta";
import { ForWhom } from "@/components/sections/ForWhom";
import { Hero } from "@/components/sections/Hero";
import { IntentCards } from "@/components/sections/IntentCards";
import { JoinBand } from "@/components/sections/JoinBand";
import { Library } from "@/components/sections/Library";
import { Marquee } from "@/components/sections/Marquee";
import { RealPhotos } from "@/components/sections/RealPhotos";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main id="topo" className="flex-1 bg-white">
        <Hero />
        <IntentCards />
        <RealPhotos />
        <FeatureCarousel />
        <ForWhom />
        <Marquee />
        <Library />
        <JoinBand />
        <Faq />
      </main>
      <FooterCta />
    </>
  );
}
