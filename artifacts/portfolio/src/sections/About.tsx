import { motion } from "framer-motion";
import { MapPin, Mail, Wifi, Layers } from "lucide-react";

const details = [
  { icon: MapPin, label: "Location", value: "Navi Mumbai, India" },
  { icon: Wifi, label: "Available", value: "Remote & On-site" },
  { icon: Layers, label: "Focus", value: "AI Automation · Backend · Infra" },
  { icon: Mail, label: "Email", value: "mykishorshinde@gmail.com", href: "mailto:mykishorshinde@gmail.com" },
];

export default function About() {
  return (
    <section id="about" className="py-24 border-t border-border">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
        >
          {/* Section heading */}
          <div className="lg:col-span-3">
            <p className="font-mono text-xs text-primary uppercase tracking-widest mb-2">01 / About</p>
            <h2 className="text-3xl font-bold text-foreground tracking-tight">About Me</h2>
          </div>

          {/* Main text */}
          <div className="lg:col-span-5">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-base text-muted-foreground leading-relaxed"
              data-testid="text-about"
            >
              I'm a Software Engineer and Automation Specialist focused on building self-hosted AI systems, event-driven workflows, autonomous agents, and production-ready backend automations. I work across orchestration, infrastructure, web data extraction, LLM integrations, and internal tooling.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base text-muted-foreground leading-relaxed mt-4"
            >
              I enjoy turning manual, repetitive, or fragmented work into scalable systems that are reliable, observable, and extensible. My projects span from self-hosted LLM orchestration on ARM VPS to multi-channel AI assistants and protocol-level integrations.
            </motion.p>
          </div>

          {/* Detail panel */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="border border-border rounded-lg bg-card p-6 space-y-4"
            >
              {details.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-3">
                  <Icon className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        className="text-sm text-foreground hover:text-primary transition-colors"
                        data-testid={`link-${label.toLowerCase()}`}
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm text-foreground">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
