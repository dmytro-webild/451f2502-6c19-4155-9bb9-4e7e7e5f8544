import { useRef, useEffect, useState } from "react";

type FooterColumn = {
  title: string;
  items: { label: string; href?: string; onClick?: () => void }[];
};

type FooterLink = {
  label: string;
  href?: string;
  onClick?: () => void;
};

const FooterLinkItem = ({ label, href, onClick }: FooterLink) => {
  return (
    <a
      href={href}
      onClick={onClick}
      className="text-base text-primary-foreground hover:opacity-75 transition-opacity cursor-pointer"
    >
      {label}
    </a>
  );
};

const FooterBottomLink = ({ label, href, onClick }: FooterLink) => {
  return (
    <a
      href={href}
      onClick={onClick}
      className="text-sm opacity-50 hover:opacity-75 transition-opacity cursor-pointer"
    >
      {label}
    </a>
  );
};

const DEFAULT_LOGO_SRC = "https://storage.googleapis.com/webild/users/user_3McmJote7dHrIkuIedSTOAYPhrK/uploaded-1796269073861-hgou4epg.png";

const FooterSimpleReveal = ({
  brand,
  logoSrc = DEFAULT_LOGO_SRC,
  columns,
  copyright,
  links,
}: {
  brand?: string;
  logoSrc?: string;
  columns: FooterColumn[];
  copyright: string;
  links: FooterLink[];
}) => {
  const footerRef = useRef<HTMLDivElement>(null);
  const [footerHeight, setFooterHeight] = useState(0);

  useEffect(() => {
    const updateHeight = () => {
      if (footerRef.current) {
        setFooterHeight(footerRef.current.offsetHeight);
      }
    };

    updateHeight();

    const resizeObserver = new ResizeObserver(updateHeight);
    if (footerRef.current) {
      resizeObserver.observe(footerRef.current);
    }

    return () => resizeObserver.disconnect();
  }, []);

  return (
    <section
      className="relative z-0 w-full mt-20"
      style={{
        height: footerHeight ? `${footerHeight}px` : "auto",
        clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)",
      }}
    >
      <div
        className="fixed bottom-0 w-full"
        style={{ height: footerHeight ? `${footerHeight}px` : "auto" }}
      >
        <footer
          data-section="footer"
          ref={footerRef}
          aria-label="Site footer"
          className="w-full py-15 bg-primary text-primary-foreground"
        >
          <div className="w-full max-w-6xl px-6 mx-auto">
            <div className="flex flex-col md:flex-row gap-10 md:gap-0 justify-between items-start mb-10">
              {logoSrc ? (
                <a href="/" className="inline-block shrink-0 focus:outline-none" aria-label="Longhorn Business Services">
                  <img
                    src={logoSrc}
                    alt="Longhorn Business Services"
                    className="w-[205px] md:w-[270px] h-auto aspect-[4.5/1] object-contain"
                  />
                </a>
              ) : (
                <h2 className="text-2xl md:text-3xl 2xl:text-4xl font-semibold">{brand}</h2>
              )}

              <div className="w-full md:w-fit flex flex-wrap gap-y-10 md:gap-12">
                {columns.map((column) => (
                  <div key={column.title} className="flex flex-col items-start gap-3">
                    <h3 className="text-sm opacity-50 truncate">{column.title}</h3>
                    {column.items.map((item) => (
                      <FooterLinkItem key={item.label} label={item.label} href={item.href} onClick={item.onClick} />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-8 border-t border-primary-foreground/20">
              <p className="text-sm opacity-50">{copyright}</p>
              <div className="flex items-center gap-3">
                {links.map((link) => (
                  <FooterBottomLink key={link.label} label={link.label} href={link.href} onClick={link.onClick} />
                ))}
              </div>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
};

export default FooterSimpleReveal;
