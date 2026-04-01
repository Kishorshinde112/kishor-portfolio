import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Calendar } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-24 border-t border-border">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-xs text-primary uppercase tracking-widest mb-2">05 / Education</p>
          <h2 className="text-3xl font-bold text-foreground tracking-tight">Education</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="border border-border rounded-lg bg-card p-8 max-w-2xl"
        >
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 rounded-lg border border-primary/30 bg-primary/10 flex items-center justify-center flex-shrink-0">
              <GraduationCap className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground mb-1" data-testid="text-degree">
                BSc in Information Technology
              </h3>
              <p className="text-sm text-primary font-mono font-medium">University of Mumbai</p>
              <p className="text-sm text-muted-foreground mt-0.5">
                St. Wilfred's College of Arts, Commerce & Science, Panvel
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-muted-foreground mb-6">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-primary" />
              2023 – 2026 (Expected)
            </span>
            <span className="flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-primary" />
              Semester 6 · Ongoing
            </span>
          </div>

          <div className="pt-5 border-t border-border">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">Capstone Project</p>
            <p className="text-sm font-semibold text-foreground mb-1">Digital Footprint Tracker</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              A web application for aggregating and visualizing digital presence data — maps user exposure across platforms and services via public REST APIs into a unified dashboard.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
