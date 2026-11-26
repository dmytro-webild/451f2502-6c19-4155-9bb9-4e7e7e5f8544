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

          {/* Mobile Animated Glass Icon Badges */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex lg:hidden items-center gap-2.5 pt-4 overflow-x-auto max-w-full no-scrollbar"
          >
            {[
              { icon: Globe, label: "Web Design", color: "text-[#00d5c7]", border: "border-[#00d5c7]/40", delay: 0 },
              { icon: Search, label: "Austin SEO", color: "text-[#c49c6c]", border: "border-[#c49c6c]/40", delay: 0.3 },
              { icon: Zap, label: "100/100 Speed", color: "text-[#00FFAB]", border: "border-[#00FFAB]/40", delay: 0.6 },
              { icon: MessageSquare, label: "Quotes", color: "text-[#00d5c7]", border: "border-[#00d5c7]/40", delay: 0.9 },
            ].map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <motion.div
                  key={idx}
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: item.delay }}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#13251c]/90 border ${item.border} backdrop-blur-md shrink-0 shadow-md`}
                >
                  <IconComponent className={`size-3.5 ${item.color}`} />
                  <span className="text-xs font-medium text-foreground">{item.label}</span>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Right column: Interactive Animated Glass Icons floating over Lake Travis shoreline */}
        <div className="hidden lg:block lg:col-span-5 relative w-full h-[480px]">
          {/* Subtle orbital glow ring in background */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[360px] rounded-full border border-[#c49c6c]/20 opacity-40 pointer-events-none"
            style={{
              background: "radial-gradient(circle, rgba(0,213,199,0.08) 0%, transparent 70%)",
            }}
          />

          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[260px] rounded-full border border-dashed border-[#00d5c7]/20 opacity-30 pointer-events-none"
          />

          {/* Glass Card 1: Modern Web Design (Top Right) */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{
              opacity: 1,
              y: [0, -14, 0],
              rotate: [0, 1.5, 0],
            }}
            transition={{
              opacity: { duration: 0.8, delay: 0.3 },
              y: { duration: 5.2, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 7, repeat: Infinity, ease: "easeInOut" },
            }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="absolute top-4 right-0 z-20 group cursor-pointer"
          >
            <div className="relative flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#0c1813]/80 backdrop-blur-xl border border-[#c49c6c]/40 group-hover:border-[#00d5c7] shadow-[0_12px_40px_rgba(0,0,0,0.6)] transition-all duration-300">
              <div className="relative flex items-center justify-center size-11 rounded-xl bg-gradient-to-br from-[#13251c] to-[#0c1813] border border-[#c49c6c]/30 text-[#00d5c7] group-hover:scale-110 transition-transform duration-300">
                <Globe className="size-5 text-[#00d5c7] animate-pulse" />
                <span className="absolute -top-1 -right-1 size-2.5 rounded-full bg-[#00FFAB] animate-ping" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-foreground tracking-wide">Modern Web Design</span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-[#00d5c7]/20 text-[#00d5c7] border border-[#00d5c7]/30">Custom</span>
                </div>
                <p className="text-[11px] text-foreground/70">Mobile-First & Fast Loading</p>
              </div>
            </div>
          </motion.div>

          {/* Glass Card 2: Austin Local SEO (Top Left / Center) */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{
              opacity: 1,
              y: [0, 16, 0],
              rotate: [0, -2, 0],
            }}
            transition={{
              opacity: { duration: 0.8, delay: 0.5 },
              y: { duration: 6.1, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
              rotate: { duration: 8, repeat: Infinity, ease: "easeInOut" },
            }}
            whileHover={{ scale: 1.05, y: 5 }}
            className="absolute top-28 left-0 z-20 group cursor-pointer"
          >
            <div className="relative flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#0c1813]/85 backdrop-blur-xl border border-[#c49c6c]/40 group-hover:border-[#c49c6c] shadow-[0_12px_40px_rgba(0,0,0,0.6)] transition-all duration-300">
              <div className="relative flex items-center justify-center size-11 rounded-xl bg-gradient-to-br from-[#13251c] to-[#0c1813] border border-[#c49c6c]/30 text-[#c49c6c] group-hover:scale-110 transition-transform duration-300">
                <Search className="size-5 text-[#c49c6c]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-foreground tracking-wide">Austin Local SEO</span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-[#c49c6c]/20 text-[#c49c6c] border border-[#c49c6c]/30">Google #1</span>
                </div>
                <p className="text-[11px] text-foreground/70">Be Found By Local Customers</p>
              </div>
            </div>
          </motion.div>

          {/* Glass Card 3: High Performance (Bottom Right) */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{
              opacity: 1,
              y: [0, -12, 0],
              x: [0, -5, 0],
            }}
            transition={{
              opacity: { duration: 0.8, delay: 0.7 },
              y: { duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 1 },
              x: { duration: 6.5, repeat: Infinity, ease: "easeInOut" },
            }}
            whileHover={{ scale: 1.05 }}
            className="absolute bottom-28 right-2 z-20 group cursor-pointer"
          >
            <div className="relative flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#0c1813]/85 backdrop-blur-xl border border-[#c49c6c]/40 group-hover:border-[#00FFAB] shadow-[0_12px_40px_rgba(0,0,0,0.6)] transition-all duration-300">
              <div className="relative flex items-center justify-center size-11 rounded-xl bg-gradient-to-br from-[#13251c] to-[#0c1813] border border-[#c49c6c]/30 text-[#00FFAB] group-hover:scale-110 transition-transform duration-300">
                <Zap className="size-5 text-[#00FFAB] fill-[#00FFAB]/20" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-foreground tracking-wide">High Performance</span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-[#00FFAB]/20 text-[#00FFAB] border border-[#00FFAB]/30">100/100</span>
                </div>
                <p className="text-[11px] text-foreground/70">Ultra Fast Speed & Smooth UX</p>
              </div>
            </div>
          </motion.div>

          {/* Glass Card 4: Customer Quotes & Leads (Bottom Left) */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{
              opacity: 1,
              y: [0, 14, 0],
              rotate: [0, 1, 0],
            }}
            transition={{
              opacity: { duration: 0.8, delay: 0.9 },
              y: { duration: 5.6, repeat: Infinity, ease: "easeInOut", delay: 1.5 },
              rotate: { duration: 7.5, repeat: Infinity, ease: "easeInOut" },
            }}
            whileHover={{ scale: 1.05 }}
            className="absolute bottom-4 left-4 z-20 group cursor-pointer"
          >
            <div className="relative flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#0c1813]/85 backdrop-blur-xl border border-[#c49c6c]/40 group-hover:border-[#00d5c7] shadow-[0_12px_40px_rgba(0,0,0,0.6)] transition-all duration-300">
              <div className="relative flex items-center justify-center size-11 rounded-xl bg-gradient-to-br from-[#13251c] to-[#0c1813] border border-[#c49c6c]/30 text-[#00d5c7] group-hover:scale-110 transition-transform duration-300">
                <MessageSquare className="size-5 text-[#00d5c7]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-foreground tracking-wide">Quote & Booking</span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-[#00d5c7]/20 text-[#00d5c7] border border-[#00d5c7]/30">24/7</span>
                </div>
                <p className="text-[11px] text-foreground/70">Turn Visitors Into Customers</p>
              </div>
            </div>
          </motion.div>

          {/* Floating Orb Glass Icon Badges in center area */}
          <motion.div
            animate={{
              y: [0, -18, 0],
              rotate: [0, 180, 360],
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-16 left-1/2 -translate-x-1/2 z-10 flex items-center justify-center size-12 rounded-full bg-[#13251c]/90 border border-[#c49c6c]/50 text-[#c49c6c] shadow-[0_0_20px_rgba(196,156,108,0.3)] backdrop-blur-md"
            title="AI & Automation Ready"
          >
            <Sparkles className="size-5 text-[#c49c6c]" />
          </motion.div>

          <motion.div
            animate={{
              y: [0, 15, 0],
              scale: [1, 1.15, 1],
            }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-20 left-1/2 -translate-x-1/2 z-10 flex items-center justify-center size-11 rounded-full bg-[#13251c]/90 border border-[#00d5c7]/50 text-[#00d5c7] shadow-[0_0_20px_rgba(0,213,199,0.3)] backdrop-blur-md"
            title="Secure & Reliable"
          >
            <ShieldCheck className="size-5 text-[#00d5c7]" />
          </motion.div>

          <motion.div
            animate={{
              y: [0, -10, 0],
              x: [0, 8, 0],
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
            className="absolute top-1/2 right-1/4 -translate-y-1/2 z-10 flex items-center justify-center size-10 rounded-full bg-[#13251c]/90 border border-[#00FFAB]/40 text-[#00FFAB] shadow-[0_0_15px_rgba(0,255,171,0.25)] backdrop-blur-md"
            title="Mobile Responsive"
          >
            <Smartphone className="size-4 text-[#00FFAB]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
