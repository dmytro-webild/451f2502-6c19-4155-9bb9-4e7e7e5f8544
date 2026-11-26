import { motion } from "motion/react";
import { Globe, RefreshCw, CheckCircle2, Lightbulb } from "lucide-react";

export default function WebsitesSection() {
  return (
    <section id="websites" className="py-20 md:py-28 relative isolate overflow-hidden bg-background">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-4 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#13251c] border border-[#c49c6c]/30 text-[#c49c6c] text-xs font-medium tracking-wide">
            <span>Website Services</span>
          </div>
          <h2 className="text-2xl md:text-3xl 2xl:text-4xl font-medium tracking-tight text-foreground text-balance">
            A new website, or a fresh start for the one you have.
          </h2>
          <p className="text-base md:text-lg text-foreground/80 leading-relaxed text-balance">
            Designed for small business owners nationwide who want a clean, professional online presence that converts visitors into customers.
          </p>
        </div>

        {/* Two Options Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* New Website Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="card p-8 md:p-10 rounded-2xl flex flex-col justify-between relative overflow-hidden group hover:border-[#44ce90]/50 transition-colors"
          >
            <div>
              <div className="size-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-primary mb-6">
                <Globe className="size-6" />
              </div>
              <h3 className="text-xl md:text-2xl 2xl:text-3xl font-medium text-foreground mb-4">
                New Website
              </h3>
              <p className="text-base text-foreground/80 leading-relaxed mb-6">
                Give customers one place to see what you do, where you work, and how to reach you. We’ll shape the pages around the questions people ask before they call.
              </p>
            </div>
            <ul className="space-y-3 pt-6 border-t border-border/60">
              <li className="flex items-start gap-3 text-sm text-foreground/85">
                <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
                <span>Custom page layouts structured around your services</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-foreground/85">
                <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
                <span>Phone-friendly click-to-call & quote request buttons</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-foreground/85">
                <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
                <span>Search engine optimization and clear messaging nationwide</span>
              </li>
            </ul>
          </motion.div>

          {/* Website Rebuild Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="card p-8 md:p-10 rounded-2xl flex flex-col justify-between relative overflow-hidden group hover:border-[#44ce90]/50 transition-colors"
          >
            <div>
              <div className="size-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-primary mb-6">
                <RefreshCw className="size-6" />
              </div>
              <h3 className="text-xl md:text-2xl 2xl:text-3xl font-medium text-foreground mb-4">
                Website Rebuild
              </h3>
              <p className="text-base text-foreground/80 leading-relaxed mb-6">
                If your site feels dated, is hard to use on a phone, or lists services you no longer offer, we’ll help you decide what to keep and what to rework.
              </p>
            </div>
            <ul className="space-y-3 pt-6 border-t border-border/60">
              <li className="flex items-start gap-3 text-sm text-foreground/85">
                <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
                <span>Audit existing copy & pages to streamline navigation</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-foreground/85">
                <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
                <span>Modern mobile-first design overhaul with fast load speeds</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-foreground/85">
                <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
                <span>Update services, contact info, and customer visuals</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Real World Example Callout Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-2xl p-6 md:p-8 border border-[#c49c6c]/40 bg-gradient-to-r from-[#13251c] via-[#162e22] to-[#13251c] relative overflow-hidden shadow-lg"
        >
          <div className="flex flex-col sm:flex-row items-start gap-5">
            <div className="size-11 rounded-xl bg-[#c49c6c]/15 border border-[#c49c6c]/30 flex items-center justify-center text-[#c49c6c] shrink-0">
              <Lightbulb className="size-5" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider font-medium text-[#c49c6c] mb-1">
                Who We Serve Across The U.S.
              </p>
              <p className="text-base md:text-lg text-foreground/95 leading-relaxed font-normal">
                "We work 100% remotely with small business owners and home service companies across the country — from contractors to local services. Wherever your business is, we start with what your customers came to do."
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
