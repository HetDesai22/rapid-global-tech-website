import ServicesHero from "../sections/services/ServicesHero";
import ServicesIntro from "../sections/services/ServicesIntro";
import ServicesList from "../sections/services/ServicesList";
import Industries from "../sections/services/Industries";
import EngagementModels from "../sections/services/EngagementModels";
import ServicesCTA from "../sections/services/ServicesCTA";

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesIntro />
      <ServicesList />
      <Industries />
      <EngagementModels />
      <ServicesCTA />
    </>
  );
}
