import { motion } from "framer-motion";
import SkillGroup from "@/components/SkillGroup";

const capabilities = [
  {
    title: "Workflow Automation",
    skills: "n8n, Trigger.dev, webhook orchestration, event-driven pipelines, cron scheduling, multi-step workflow design",
  },
  {
    title: "AI Orchestration",
    skills: "LLM chaining, multi-model pipelines, OpenAI GPT-4o, Google Gemini, Claude (Anthropic), Groq (Llama 3.3 70B), Ollama (local models), OpenRouter, @modelcontextprotocol/sdk",
  },
  {
    title: "Backend Systems",
    skills: "Node.js, TypeScript, Express, REST APIs, SQLite, PostgreSQL, Python, Directus CMS, structured logging",
  },
  {
    title: "Self-Hosted Infrastructure",
    skills: "Docker, Docker Compose, Oracle Cloud ARM VPS, DigitalOcean VPS, PM2, Caddy (SSL), Linux, Wireguard VPN",
  },
  {
    title: "Web Scraping & Research",
    skills: "SearXNG (self-hosted search), Jina AI (web extraction), Firecrawl, Crawl4AI, Python scraping, structured data pipelines, LLM-ready Markdown conversion",
  },
  {
    title: "Developer Tooling",
    skills: "pnpm Workspaces, TypeScript, Bash automation scripts, CLI tooling, SQLite, Redis, Plugin SDKs, MCP integrations",
  },
];

export default function Capabilities() {
  return (
    <section id="capabilities" className="py-24 border-t border-border">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-xs text-primary uppercase tracking-widest mb-2">03 / Capabilities</p>
          <h2 className="text-3xl font-bold text-foreground tracking-tight mb-2">Engineering Focus</h2>
          <p className="text-muted-foreground max-w-xl">
            Core technical areas and the tools I use in production.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
            >
              <SkillGroup title={cap.title} skills={cap.skills} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
