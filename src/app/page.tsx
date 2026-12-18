'use client';
import Nav from '@/components/Nav';
import HeroSection from '@/components/HeroSection';
import BrandStatementV2 from '@/components/BrandStatementV2';
import IndustriesSection from '@/components/IndustriesSection';
import TechnologiesCarousel from '@/components/TechnologiesCarousel';
import ProductsPreview from '@/components/ProductsPreview';
import GlobalReach from '@/components/GlobalReach';
import FAQSection from '@/components/FAQSection';
import HomeCTAv2 from '@/components/HomeCTAv2';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Nav />

      <HeroSection />

      <BrandStatementV2 />

      <IndustriesSection />
      <ProductsPreview />
      <TechnologiesCarousel />
      {/* Event preview: QualityStrip component is retained but not shown on the homepage. */}
      <GlobalReach />
      <FAQSection />
      <HomeCTAv2 />
      <Footer />
    </>
  );
}
