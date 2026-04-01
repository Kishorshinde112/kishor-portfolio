import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ProjectCardProps {
  title: string;
  subtitle?: string;
  summary: string;
  impact?: string;
  stack: string[];
  details: {
    problem: string;
    architecture: string;
    outcome: string;
    highlights: string;
  };
}

export default function ProjectCard({ title, subtitle, summary, impact, stack, details }: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div 
      className="flex flex-col border border-border rounded-lg bg-card overflow-hidden group hover:border-primary/50 transition-colors"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <div className="p-6 flex flex-col h-full">
        <div className="mb-4">
          <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">{title}</h3>
          {subtitle && <p className="text-sm text-muted-foreground font-mono">{subtitle}</p>}
        </div>
        
        <p className="text-muted-foreground text-sm mb-4 leading-relaxed flex-1">
          {summary}
        </p>

        {impact && (
          <div className="mb-4 p-3 bg-secondary/50 rounded text-sm text-foreground border-l-2 border-primary">
            <span className="font-semibold">Impact:</span> {impact}
          </div>
        )}

        <div className="flex flex-wrap gap-2 mb-6">
          {stack.map((tech) => (
            <Badge key={tech} variant="secondary" className="font-mono text-[10px] uppercase tracking-wider">
              {tech}
            </Badge>
          ))}
        </div>

        <Button 
          variant="ghost" 
          className="w-full justify-between mt-auto group/btn hover:bg-secondary/50"
          onClick={() => setExpanded(!expanded)}
        >
          <span className="text-sm font-medium">View details</span>
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />}
        </Button>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-border bg-secondary/20"
          >
            <div className="p-6 space-y-4 text-sm">
              <div>
                <h4 className="font-mono font-semibold text-foreground mb-1 uppercase tracking-tight text-xs">Problem</h4>
                <p className="text-muted-foreground leading-relaxed">{details.problem}</p>
              </div>
              <div>
                <h4 className="font-mono font-semibold text-foreground mb-1 uppercase tracking-tight text-xs">Architecture</h4>
                <p className="text-muted-foreground leading-relaxed">{details.architecture}</p>
              </div>
              <div>
                <h4 className="font-mono font-semibold text-foreground mb-1 uppercase tracking-tight text-xs">Outcome</h4>
                <p className="text-muted-foreground leading-relaxed">{details.outcome}</p>
              </div>
              <div>
                <h4 className="font-mono font-semibold text-foreground mb-1 uppercase tracking-tight text-xs">Highlights</h4>
                <p className="text-muted-foreground leading-relaxed">{details.highlights}</p>
              </div>
              <div>
                <h4 className="font-mono font-semibold text-foreground mb-1 uppercase tracking-tight text-xs">Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {stack.map((tech) => (
                    <Badge key={tech} variant="secondary" className="font-mono text-[10px] uppercase tracking-wider">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}