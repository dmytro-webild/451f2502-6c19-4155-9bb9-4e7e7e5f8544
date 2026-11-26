import { motion } from "motion/react";
import StaggerText from "@/components/animation/StaggerText";
import {
  ArrowRight,
  MapPin,
  Globe,
  Smartphone,
  Zap,
  Sparkles,
  Search,
  ShieldCheck,
  MessageSquare,
} from "lucide-react";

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
      {/* Background Lake Travis Image edge-to-edge with crisp image rendering */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src="https://storage.googleapis.com/webild/users/user_3McmJote7dHrIkuIedSTOAYPhrK/uploaded-1795662611123-ucask7mh.png"
          alt="Lake Travis topography artwork"
          style={{ imageRendering: "-webkit-optimize-contrast" }}
          className="w-full h-full object-cover object-center lg:object-right select-none pointer-events-none filter contrast-[1.05]"
        />
        {/* Left gradient overlay for text legibility while leaving shoreline visible on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#07120d] via-[#07120d]/92 to-transparent lg:w-[62%] pointer-events-none" />
        {/* Top gradient for header integration */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#07120d] via-[#07120d]/60 to-transparent pointer-events-none" />
        {/* Bottom gradient for smooth section transition */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#07120d] via-[#07120d]/80 to-transparent pointer-events-none" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pt-32 pb-20 lg:py-36 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 flex flex-col items-start gap-6">
          {/* Location / Brand Tag */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0b1812]/95 border border-[#c49c6c]/60 text-[#c49c6c] text-xs font-medium tracking-wide shadow-md backdrop-blur-md"
          >
            <MapPin className="size-3.5 text-[#c49c6c] shrink-0" strokeWidth={2.5} />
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
              className="flex items-center justify-center gap-2 h-12 px-7 text-base rounded-lg cursor-pointer btn-primary bg-primary text-primary-foreground font-medium transition-transform active:scale-95 shadow-lg"
            >
              <StaggerText text={primaryButton.text} />
              <ArrowRight className="size-4 shrink-0" strokeWidth={2.5} />
            </a>
            {secondaryButton && (
              <a
                href={secondaryButton.href}
                className="flex items-center justify-center h-12 px-7 text-base rounded-lg cursor-pointer btn-secondary bg-secondary text-secondary-foreground font-medium transition-transform active:scale-95 border border-[#c49c6c]/40 hover:border-[#c49c6c]"
              >
                <StaggerText text={secondaryButton.text} />
              </a>
            )}
          </motion.div>

          {/* Mobile High-Resolution Sharp Icon Badges */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex lg:hidden items-center gap-2.5 pt-4 overflow-x-auto max-w-full no-scrollbar"
          >
            {[
              { icon: Globe, label: "Web Design", color: "text-[#00d5c7]", border: "border-[#00d5c7]/60", delay: 0 },
              { icon: Search, label: "Austin SEO", color: "text-[#c49c6c]", border: "border-[#c49c6c]/60", delay: 0.3 },
              { icon: Zap, label: "100/100 Speed", color: "text-[#00FFAB]", border: "border-[#00FFAB]/60", delay: 0.6 },
              { icon: MessageSquare, label: "Instant Quotes", color: "text-[#00d5c7]", border: "border-[#00d5c7]/60", delay: 0.9 },
            ].map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <motion.div
                  key={idx}
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: item.delay }}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#0a1510]/95 border ${item.border} shrink-0 shadow-lg ring-1 ring-white/10`}
                >
                  <IconComponent className={`size-4 ${item.color}`} strokeWidth={2.5} />
                  <span className="text-xs font-semibold text-foreground tracking-wide">{item.label}</span>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Right column: Re-rendered High-Resolution Crisp Glass Icon Cards over Lake Travis shoreline */}
        <div className="hidden lg:block lg:col-span-5 relative w-full h-[500px] transform-gpu">
          {/* Crisp SVG ring indicators in background */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[370px] rounded-full border border-[#c49c6c]/30 opacity-60 pointer-events-none"
            style={{
              background: "radial-gradient(circle, rgba(0,213,199,0.12) 0%, transparent 70%)",
            }}
          />

          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[270px] rounded-full border border-dashed border-[#00d5c7]/30 opacity-50 pointer-events-none"
          />

          {/* High-Resolution Glass Card 1: Modern Web Design (Top Right) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{
              opacity: 1,
              y: [0, -12, 0],
            }}
            transition={{
              opacity: { duration: 0.8, delay: 0.3 },
              y: { duration: 5.2, repeat: Infinity, ease: "easeInOut" },
            }}
            whileHover={{ scale: 1.04, y: -4 }}
            className="absolute top-2 right-0 z-20 group cursor-pointer transform-gpu"
          >
            <div className="relative flex items-center gap-3.5 px-4.5 py-3.5 rounded-2xl bg-[#08140e]/95 border border-[#00d5c7]/60 group-hover:border-[#00d5c7] shadow-[0_12px_36px_rgba(0,0,0,0.8)] ring-1 ring-white/10 backdrop-blur-md transition-all duration-300">
              <div className="relative flex items-center justify-center size-12 rounded-xl bg-gradient-to-br from-[#12281e] to-[#08140e] border border-[#00d5c7]/50 text-[#00d5c7] shadow-inner group-hover:scale-105 transition-transform duration-300">
                <Globe className="size-6 text-[#00d5c7] drop-shadow-[0_0_8px_rgba(0,213,199,0.6)]" strokeWidth={2.5} shapeRendering="geometricPrecision" />
                <span className="absolute -top-1 -right-1 size-3 rounded-full bg-[#00FFAB] ring-2 ring-[#08140e]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-foreground tracking-wide">Modern Web Design</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#00d5c7]/20 text-[#00d5c7] border border-[#00d5c7]/40">HD Crisp</span>
                </div>
                <p className="text-xs text-foreground/80 font-medium">Mobile-First & High-Resolution</p>
              </div>
            </div>
          </motion.div>

          {/* High-Resolution Glass Card 2: Austin Local SEO (Top Left / Center) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{
              opacity: 1,
              y: [0, 14, 0],
            }}
            transition={{
              opacity: { duration: 0.8, delay: 0.5 },
              y: { duration: 6.1, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
            }}
            whileHover={{ scale: 1.04, y: 4 }}
            className="absolute top-28 left-0 z-20 group cursor-pointer transform-gpu"
          >
            <div className="relative flex items-center gap-3.5 px-4.5 py-3.5 rounded-2xl bg-[#08140e]/95 border border-[#c49c6c]/60 group-hover:border-[#c49c6c] shadow-[0_12px_36px_rgba(0,0,0,0.8)] ring-1 ring-white/10 backdrop-blur-md transition-all duration-300">
              <div className="relative flex items-center justify-center size-12 rounded-xl bg-gradient-to-br from-[#1c2e22] to-[#08140e] border border-[#c49c6c]/50 text-[#c49c6c] shadow-inner group-hover:scale-105 transition-transform duration-300">
                <Search className="size-6 text-[#c49c6c] drop-shadow-[0_0_8px_rgba(196,156,108,0.6)]" strokeWidth={2.5} shapeRendering="geometricPrecision" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-foreground tracking-wide">Austin Local SEO</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#c49c6c]/20 text-[#c49c6c] border border-[#c49c6c]/40">Google #1</span>
                </div>
                <p className="text-xs text-foreground/80 font-medium">Be Found By Local Customers</p>
              </div>
            </div>
          </motion.div>

          {/* High-Resolution Glass Card 3: High Performance (Bottom Right) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{
              opacity: 1,
              y: [0, -10, 0],
            }}
            transition={{
              opacity: { duration: 0.8, delay: 0.7 },
              y: { duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 1 },
            }}
            whileHover={{ scale: 1.04 }}
            className="absolute bottom-28 right-2 z-20 group cursor-pointer transform-gpu"
          >
            <div className="relative flex items-center gap-3.5 px-4.5 py-3.5 rounded-2xl bg-[#08140e]/95 border border-[#00FFAB]/60 group-hover:border-[#00FFAB] shadow-[0_12px_36px_rgba(0,0,0,0.8)] ring-1 ring-white/10 backdrop-blur-md transition-all duration-300">
              <div className="relative flex items-center justify-center size-12 rounded-xl bg-gradient-to-br from-[#12281e] to-[#08140e] border border-[#00FFAB]/50 text-[#00FFAB] shadow-inner group-hover:scale-105 transition-transform duration-300">
                <Zap className="size-6 text-[#00FFAB] fill-[#00FFAB]/20 drop-shadow-[0_0_8px_rgba(0,255,171,0.6)]" strokeWidth={2.5} shapeRendering="geometricPrecision" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-foreground tracking-wide">High Performance</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#00FFAB]/20 text-[#00FFAB] border border-[#00FFAB]/40">100/100</span>
                </div>
                <p className="text-xs text-foreground/80 font-medium">Ultra Fast Speed & Smooth UX</p>
              </div>
            </div>
          </motion.div>

          {/* High-Resolution Glass Card 4: Customer Quotes & Leads (Bottom Left) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{
              opacity: 1,
              y: [0, 12, 0],
            }}
            transition={{
              opacity: { duration: 0.8, delay: 0.9 },
              y: { duration: 5.6, repeat: Infinity, ease: "easeInOut", delay: 1.5 },
            }}
            whileHover={{ scale: 1.04 }}
            className="absolute bottom-4 left-4 z-20 group cursor-pointer transform-gpu"
          >
            <div className="relative flex items-center gap-3.5 px-4.5 py-3.5 rounded-2xl bg-[#08140e]/95 border border-[#00d5c7]/60 group-hover:border-[#00d5c7] shadow-[0_12px_36px_rgba(0,0,0,0.8)] ring-1 ring-white/10 backdrop-blur-md transition-all duration-300">
              <div className="relative flex items-center justify-center size-12 rounded-xl bg-gradient-to-br from-[#12281e] to-[#08140e] border border-[#00d5c7]/50 text-[#00d5c7] shadow-inner group-hover:scale-105 transition-transform duration-300">
                <MessageSquare className="size-6 text-[#00d5c7] drop-shadow-[0_0_8px_rgba(0,213,199,0.6)]" strokeWidth={2.5} shapeRendering="geometricPrecision" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-foreground tracking-wide">Quote & Booking</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#00d5c7]/20 text-[#00d5c7] border border-[#00d5c7]/40">24/7</span>
                </div>
                <p className="text-xs text-foreground/80 font-medium">Turn Visitors Into Customers</p>
              </div>
            </div>
          </motion.div>

          {/* Crisp High-Definition Floating Orb Vector Badges in center area */}
          <motion.div
            animate={{
              y: [0, -14, 0],
              scale: [1, 1.05, 1],
            }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-16 left-1/2 -translate-x-1/2 z-10 flex items-center justify-center size-13 rounded-full bg-[#08140e]/95 border-2 border-[#c49c6c] text-[#c49c6c] shadow-[0_0_24px_rgba(196,156,108,0.5)] transform-gpu"
            title="AI & Automation Ready"
          >
            <Sparkles className="size-6 text-[#c49c6c] drop-shadow-[0_0_6px_rgba(196,156,108,0.8)]" strokeWidth={2.5} shapeRendering="geometricPrecision" />
          </motion.div>

          <motion.div
            animate={{
              y: [0, 12, 0],
              scale: [1, 1.05, 1],
            }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-20 left-1/2 -translate-x-1/2 z-10 flex items-center justify-center size-12 rounded-full bg-[#08140e]/95 border-2 border-[#00d5c7] text-[#00d5c7] shadow-[0_0_24px_rgba(0,213,199,0.5)] transform-gpu"
            title="Secure & Reliable"
          >
            <ShieldCheck className="size-6 text-[#00d5c7] drop-shadow-[0_0_6px_rgba(0,213,199,0.8)]" strokeWidth={2.5} shapeRendering="geometricPrecision" />
          </motion.div>

          <motion.div
            animate={{
              y: [0, -8, 0],
            }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
            className="absolute top-1/2 right-1/4 -translate-y-1/2 z-10 flex items-center justify-center size-11 rounded-full bg-[#08140e]/95 border-2 border-[#00FFAB] text-[#00FFAB] shadow-[0_0_20px_rgba(0,255,171,0.5)] transform-gpu"
            title="Mobile Responsive"
          >
            <Smartphone className="size-5 text-[#00FFAB] drop-shadow-[0_0_6px_rgba(0,255,171,0.8)]" strokeWidth={2.5} shapeRendering="geometricPrecision" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

