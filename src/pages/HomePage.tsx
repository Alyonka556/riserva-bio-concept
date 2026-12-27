import CompanySection from "../components/CompanySection";
import Hero from "../components/Hero";
import OilSection from "../components/OilSection";
import ProductsSection from "../components/ProductsSection";
import TerritorySection from "../components/TerritorySection";
import ContactSection from "../components/ContactSection";

function HomePage() {
  return (
    <main>
      <Hero />
      <OilSection />
      <ProductsSection />
      <CompanySection />
      <TerritorySection />
      <ContactSection />
    </main>
  );
}

export default HomePage;
