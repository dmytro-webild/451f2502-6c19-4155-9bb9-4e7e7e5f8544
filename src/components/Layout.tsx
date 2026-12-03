import { Outlet } from "react-router-dom";
import NavbarCentered from "@/components/navbars/NavbarCentered";
import FooterSimpleReveal from "@/components/sections/footer/FooterSimpleReveal";

const HEADER_LOGO_SRC = "https://storage.googleapis.com/webild/users/user_3McmJote7dHrIkuIedSTOAYPhrK/uploaded-1796269073861-hgou4epg.png";
const FOOTER_LOGO_SRC = "https://storage.googleapis.com/webild/users/user_3McmJote7dHrIkuIedSTOAYPhrK/uploaded-1796269420106-randod8n.png";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground">
      <header data-webild-section="Header">
        <NavbarCentered
          buttonStagger
          logoSrc={HEADER_LOGO_SRC}
          navItems={[
            {
              name: "Websites",
              href: "#websites"
            },
            {
              name: "Our Process",
              href: "#process"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          ctaButton={{
            text: "Get a Website Quote",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow">
        <Outlet />
      </main>
      <footer data-webild-section="Footer">
        <FooterSimpleReveal
          logoSrc={FOOTER_LOGO_SRC}
          columns={[
            {
              title: "Services",
              items: [
                {
                  label: "Websites",
                  href: "#websites"
                },
                {
                  label: "New Website",
                  href: "#websites"
                },
                {
                  label: "Website Rebuild",
                  href: "#websites"
                }
              ]
            },
            {
              title: "Company",
              items: [
                {
                  label: "Our Process",
                  href: "#process"
                },
                {
                  label: "FAQ",
                  href: "#faq"
                },
                {
                  label: "Get a Website Quote",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Legal",
              items: [
                {
                  label: "Terms of Service",
                  href: "#"
                },
                {
                  label: "Privacy Policy",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 Longhorn Business Services. Based in Texas. Serving businesses nationwide."
          links={[
            {
              label: "Terms",
              href: "#"
            },
            {
              label: "Privacy",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
