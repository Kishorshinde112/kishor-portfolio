interface SkillGroupProps {
  title: string;
  skills: string;
}

export default function SkillGroup({ title, skills }: SkillGroupProps) {
  return (
    <div className="p-6 border border-border rounded-lg bg-card hover:bg-secondary/20 transition-colors">
      <h3 className="font-mono font-bold text-sm text-primary mb-3 uppercase tracking-wider">{title}</h3>
      <p className="text-muted-foreground leading-relaxed text-sm">
        {skills}
      </p>
    </div>
  );
}