import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const responsibilities = [
  "Architect and maintain self-hosted AI automation pipelines enabling scalable content generation and research operations across multiple accounts.",
  "Develop programmatic web scraping and data extraction tooling using self-hosted crawling infrastructure for JavaScript-heavy sites and competitive research.",
  "Integrate local LLMs and primary API models into backend workflows for autonomous data processing, summarization, and analysis at scale.",
  "Build and deploy internal tracking systems via API integrations to monitor service delivery, SLAs, and accountability metrics.",
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 border-t border-border">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-xs text-primary uppercase tracking-widest mb-2">04 / Experience</p>
          <h2 className="text-3xl font-bold text-foreground tracking-tight">Experience</h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-border hidden sm:block ml-5" />

          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="sm:pl-14 relative"
          >
            {/* Timeline dot */}
            <div className="hidden sm:flex absolute left-0 top-1.5 w-11 h-11 rounded-full border-2 border-primary bg-background items-center justify-center">
              <Briefcase className="w-4 h-4 text-primary" />
            </div>

            <div className="border border-border rounded-lg bg-card p-8">
              <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-6">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground mb-1" data-testid="text-job-title">
                    Digital Research Executive
                  </h3>
                  <p className="text-sm text-primary font-mono font-medium mb-3">AI & Automation Tools</p>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-primary" />
                      Nov 2025 – Present
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-primary" />
                      Navi Mumbai, Maharashtra
                    </span>
                  </div>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-mono">
                  Current
                </span>
              </div>

              <ul className="space-y-3">
                {responsibilities.map((item, i) => (
                  <li key={i} className="flex gap-3 text-sm text-muted-foreground leading-relaxed">
                    <span className="text-primary mt-0.5 flex-shrink-0">›</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
