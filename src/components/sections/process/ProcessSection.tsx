import { motion } from "motion/react";
import { MessageSquareText, FileCheck2, Rocket } from "lucide-react";

export default function ProcessSection() {
  const steps = [
    {
      number: "01",
      icon: MessageSquareText,
      title: "Talk through the project.",
      description: "We discuss your business, your current site if you have one, and what you want customers to do when they visit.",
    },
    {
      number: "02",
      icon: FileCheck2,
      title: "Agree on the scope.",
      description: "You receive a clear, flat-fee proposal with a timeline.",
    },
    {
      number: "03",
      icon: Rocket,
      title: "Build and launch.",
      description: "We handle the design, copy, and technical setup so you can get back to running your business.",
    },
  ];

  return (
    <section id="process" className="py-20 md:py-28 relative isolate overflow-hidden bg-background/50 border-t border-border/40">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4 max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#13251c] border border-[#c49c6c]/30 text-[#c49c6c] text-xs font-medium tracking-wide">
            <span>Our Process</span>
          </div>
          <h2 className="text-2xl md:text-3xl 2xl:text-4xl font-medium tracking-tight text-foreground text-balance">
            From first conversation to launch.
          </h2>
          <p className="text-base md:text-lg text-foreground/80 leading-relaxed text-balance">
            A straightforward, hassle-free path to get your business website online.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="card p-8 rounded-2xl flex flex-col justify-between relative group hover:border-[#c49c6c]/50 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-3xl font-mono font-medium text-primary tracking-tight">
                      {step.number}
                    </span>
                    <div className="size-10 rounded-lg bg-[#13251c] border border-border flex items-center justify-center text-[#c49c6c]">
                      <Icon className="size-5" />
                    </div>
                  </div>
                  <h3 className="text-xl md:text-2xl font-medium text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-base text-foreground/80 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-border/40 flex items-center gap-2 text-xs font-medium text-[#c49c6c]">
                  <span>Step {idx + 1} of 3</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
