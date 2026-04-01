import { motion } from "framer-motion";
import { ArrowDown, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const techPillars = [
  "AI Workflow Automation",
  "Self-Hosted Infrastructure",
  "Multi-Model AI Systems",
  "Scraping & Research Pipelines",
];

const terminalLines = [
  '{ "status": "available" }',
  '{ "role": "Software Engineer" }',
  '{ "focus": "AI & Automation" }',
  '{ "infra": "Dockerized VPS" }',
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden"
    >
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Main content */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-mono text-sm text-primary mb-4 tracking-wider uppercase">
              Software Engineer · AI & Automation
            </p>

            <h1 className="text-5xl md:text-6xl font-bold text-foreground tracking-tight leading-tight mb-4">
              Kishor<br />
              <span className="text-primary">Shinde</span>
            </h1>

            <h2 className="text-xl md:text-2xl font-semibold text-muted-foreground mb-6">
              Software Engineer (AI & Automation)
            </h2>

            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl mb-6">
              I design and ship event-driven AI systems that turn manual workflows into autonomous pipelines — from multi-model content engines and research agents to production-ready automation on Dockerized VPS infrastructure.
            </p>

            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
              <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
              <span>Navi Mumbai, India</span>
              <span className="text-border mx-2">·</span>
              <span>Open to remote and on-site roles</span>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="font-mono"
                data-testid="button-view-projects"
              >
                <a href="#projects">View Projects</a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="font-mono"
                data-testid="button-contact"
              >
                <a href="#contact">Contact Me</a>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Right: Tech pillars + terminal block */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            {techPillars.map((pillar, i) => (
              <motion.div
                key={pillar}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                className="border border-border rounded-md p-4 bg-card hover:border-primary/50 transition-colors"
              >
                <span className="font-mono text-xs text-primary mr-2">›</span>
                <span className="text-sm font-medium text-foreground">{pillar}</span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="border border-border rounded-md bg-card/50 p-4 font-mono text-xs"
          >
            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-border">
              <span className="w-2.5 h-2.5 rounded-full bg-destructive opacity-70" />
              <span className="w-2.5 h-2.5 rounded-full bg-primary/60 opacity-70" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 opacity-70" />
              <span className="text-muted-foreground ml-2 text-[10px]">status.json</span>
            </div>
            <div className="space-y-1 text-muted-foreground">
              {terminalLines.map((line, i) => (
                <div key={i} className="flex gap-2">
                  <span className="text-primary/50 select-none">{i + 1}</span>
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <span className="font-mono text-[10px] uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
