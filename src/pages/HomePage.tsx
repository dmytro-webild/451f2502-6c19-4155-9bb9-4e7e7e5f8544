import HeroLakeTravis from "@/components/sections/hero/HeroLakeTravis";
import WebsitesSection from "@/components/sections/websites/WebsitesSection";
import ProcessSection from "@/components/sections/process/ProcessSection";
import FaqSection from "@/components/sections/faq/FaqSection";
import ContactWebsiteQuote from "@/components/sections/contact/ContactWebsiteQuote";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroLakeTravis" data-webild-section-id="HeroLakeTravis-1" data-section="hero" className="relative isolate">
        <HeroLakeTravis
          headline="A website you’re proud to send customers to."
          supportingCopy="We build websites for small businesses nationwide that make your services easy to understand and your team easy to reach. Starting fresh or replacing an outdated site? We can help with either."
          primaryButton={{
            text: "Get a Website Quote",
            href: "#contact",
          }}
          secondaryButton={{
            text: "Explore Website Services",
            href: "#websites",
          }}
        />
      </div>

      <div id="websites" data-webild-section="WebsitesSection" data-webild-section-id="WebsitesSection-1" data-section="websites">
        <WebsitesSection />
      </div>

      <div id="process" data-webild-section="ProcessSection" data-webild-section-id="ProcessSection-1" data-section="process">
        <ProcessSection />
      </div>

      <div id="faq" data-webild-section="FaqSection" data-webild-section-id="FaqSection-1" data-section="faq">
        <FaqSection />
      </div>

      <div id="contact" data-webild-section="ContactWebsiteQuote" data-webild-section-id="ContactWebsiteQuote-1" data-section="contact">
        <ContactWebsiteQuote />
      </div>
    </>
  );
}
