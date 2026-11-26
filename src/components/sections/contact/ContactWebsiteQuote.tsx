import { useState } from "react";
import { motion } from "motion/react";
import { Send, CheckCircle2, Phone, Mail, MapPin } from "lucide-react";
import StaggerText from "@/components/animation/StaggerText";

export default function ContactWebsiteQuote() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    businessName: "",
    projectType: "New Website",
    details: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 md:py-28 relative isolate overflow-hidden bg-background border-t border-border/40">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Heading & Contact Info */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#13251c] border border-[#c49c6c]/30 text-[#c49c6c] text-xs font-medium tracking-wide w-fit">
              <span>Get a Website Quote</span>
            </div>
            <h2 className="text-2xl md:text-3xl 2xl:text-4xl font-medium tracking-tight text-foreground text-balance">
              Ready for a website you’re proud to send customers to?
            </h2>
            <p className="text-base md:text-lg text-foreground/80 leading-relaxed text-balance">
              Tell us about your business and we’ll send a clear, flat-fee proposal with a detailed timeline and scope.
            </p>

            <div className="space-y-4 pt-6 border-t border-border/40">
              <div className="flex items-center gap-3 text-sm text-foreground/85">
                <div className="size-9 rounded-lg bg-[#13251c] border border-border flex items-center justify-center text-[#c49c6c]">
                  <MapPin className="size-4" />
                </div>
                <span>Serving Austin, Lake Travis, Round Rock & Central Texas</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-foreground/85">
                <div className="size-9 rounded-lg bg-[#13251c] border border-border flex items-center justify-center text-[#c49c6c]">
                  <Mail className="size-4" />
                </div>
                <span>hello@longhornbusiness.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-foreground/85">
                <div className="size-9 rounded-lg bg-[#13251c] border border-border flex items-center justify-center text-[#c49c6c]">
                  <Phone className="size-4" />
                </div>
                <span>(512) 555-0198</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Quote Inquiry Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="card p-8 md:p-10 rounded-2xl border border-border/80 shadow-xl"
            >
              {submitted ? (
                <div className="py-12 text-center flex flex-col items-center gap-4">
                  <div className="size-14 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
                    <CheckCircle2 className="size-8" />
                  </div>
                  <h3 className="text-2xl font-medium text-foreground">Quote Request Received!</h3>
                  <p className="text-base text-foreground/80 max-w-md">
                    Thank you, {formData.name || "there"}. We'll review your business details and email you a clear proposal within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="text-xl font-medium text-foreground mb-4">Request Your Flat-Fee Quote</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-xs font-medium text-foreground/80 mb-2">
                        Your Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        placeholder="e.g. Sarah Miller"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full h-11 px-4 rounded-lg bg-background border border-border text-sm text-foreground focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs font-medium text-foreground/80 mb-2">
                        Email or Phone *
                      </label>
                      <input
                        id="email"
                        type="text"
                        required
                        placeholder="sarah@austinbiz.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full h-11 px-4 rounded-lg bg-background border border-border text-sm text-foreground focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="businessName" className="block text-xs font-medium text-foreground/80 mb-2">
                        Business Name
                      </label>
                      <input
                        id="businessName"
                        type="text"
                        placeholder="e.g. Hill Country Roofing"
                        value={formData.businessName}
                        onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                        className="w-full h-11 px-4 rounded-lg bg-background border border-border text-sm text-foreground focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="projectType" className="block text-xs font-medium text-foreground/80 mb-2">
                        Project Type
                      </label>
                      <select
                        id="projectType"
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="w-full h-11 px-4 rounded-lg bg-background border border-border text-sm text-foreground focus:outline-none focus:border-primary transition-colors"
                      >
                        <option value="New Website">New Website</option>
                        <option value="Website Rebuild">Website Rebuild</option>
                        <option value="Not Sure Yet">Not sure yet</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="details" className="block text-xs font-medium text-foreground/80 mb-2">
                      Tell us about your business or current site
                    </label>
                    <textarea
                      id="details"
                      rows={4}
                      placeholder="What services do you offer? If you have an existing site, what would you like to improve?"
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                      className="w-full p-4 rounded-lg bg-background border border-border text-sm text-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full h-12 flex items-center justify-center gap-2 rounded-lg btn-primary bg-primary text-primary-foreground font-medium text-base cursor-pointer transition-transform active:scale-98"
                  >
                    <StaggerText text="Get a Website Quote" />
                    <Send className="size-4" />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
