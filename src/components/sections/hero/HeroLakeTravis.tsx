import { motion } from "motion/react";
import StaggerText from "@/components/animation/StaggerText";
import { ArrowRight, MapPin } from "lucide-react";

interface HeroLakeTravisProps {
  headline?: string;
  supportingCopy?: string;
  primaryButton?: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
}

export default function HeroLakeTravis({
  headline = "A website you’re proud to send customers to.",
  supportingCopy = "We build websites for Austin-area businesses that make your services easy to understand and your team easy to reach. Starting fresh or replacing an outdated site? We can help with either.",
  primaryButton = { text: "Get a Website Quote", href: "#contact" },
  secondaryButton = { text: "Explore Website Services", href: "#websites" },
}: HeroLakeTravisProps) {
  return (
    <section aria-label="Hero" className="relative w-full min-h-[90vh] lg:min-h-screen flex items-center overflow-hidden bg-background">
      {/* Background Lake Travis Image edge-to-edge */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src="https://storage.googleapis.com/webild/users/user_3McmJote7dHrIkuIedSTOAYPhrK/uploaded-1795660290604-70jzf7k0.png"
          alt="Lake Travis topography artwork"
          className="w-full h-full object-cover object-center lg:object-right select-none pointer-events-none"
        />
        {/* Left gradient overlay for text legibility while leaving shoreline visible on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c1813] via-[#0c1813]/90 to-transparent lg:w-[62%] pointer-events-none" />
        {/* Top gradient for header integration */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0c1813] via-[#0c1813]/60 to-transparent pointer-events-none" />
        {/* Bottom gradient for smooth section transition */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0c1813] via-[#0c1813]/80 to-transparent pointer-events-none" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pt-32 pb-20 lg:py-36 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 flex flex-col items-start gap-6">
          {/* Location / Brand Tag */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#13251c]/90 border border-[#c49c6c]/40 text-[#c49c6c] text-xs font-medium tracking-wide shadow-sm backdrop-blur-md"
          >
            <MapPin className="size-3.5 text-[#c49c6c]" />
            <span>Austin, Texas & Surrounding Areas</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-6xl 2xl:text-7xl font-medium leading-[1.08] tracking-tight text-foreground text-balance"
          >
            {headline}
          </motion.h1>

          {/* Supporting Copy */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base md:text-lg 2xl:text-xl text-foreground/85 leading-relaxed max-w-xl text-balance"
          >
            {supportingCopy}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto"
          >
            <a
              href={primaryButton.href}
              className="flex items-center justify-center gap-2 h-12 px-7 text-base rounded-lg cursor-pointer btn-primary bg-primary text-primary-foreground font-medium transition-transform active:scale-95"
            >
              <StaggerText text={primaryButton.text} />
              <ArrowRight className="size-4 shrink-0" />
            </a>
            {secondaryButton && (
              <a
                href={secondaryButton.href}
                className="flex items-center justify-center h-12 px-7 text-base rounded-lg cursor-pointer btn-secondary bg-secondary text-secondary-foreground font-medium transition-transform active:scale-95 border border-[#c49c6c]/30 hover:border-[#c49c6c]"
              >
                <StaggerText text={secondaryButton.text} />
              </a>
            )}
          </motion.div>
        </div>

        {/* Right column kept open for Lake Travis shoreline & glass icons */}
        <div className="hidden lg:block lg:col-span-5 h-96 pointer-events-none" />
      </div>
    </section>
  );
}
