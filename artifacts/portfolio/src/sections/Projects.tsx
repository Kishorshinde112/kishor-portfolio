import { useState } from "react";
import { motion } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";

type Category = "All" | "AI Automation" | "Agents" | "Infrastructure" | "Tools";

interface Project {
  title: string;
  subtitle?: string;
  summary: string;
  impact?: string;
  stack: string[];
  category: Category;
  details: {
    problem: string;
    architecture: string;
    outcome: string;
    highlights: string;
  };
}

const projects: Project[] = [
  {
    title: "AI-Powered Short-Form Video Generator",
    summary: "Built a fully automated pipeline for short-form video creation and publishing, covering script generation, AI voiceover, image/video synthesis, and direct upload to multiple social platforms.",
    impact: "Eliminated hours of manual production by chaining 4+ AI models into a single trigger-to-publish workflow.",
    stack: ["n8n", "OpenAI", "Flux", "Kling", "ElevenLabs", "Social Media APIs", "Oracle Cloud VPS"],
    category: "AI Automation",
    details: {
      problem: "Manual short-form video production required hours of sequential work — scripting, voiceover, editing, and platform uploads — making consistent publishing unsustainable at scale.",
      architecture: "Trigger → n8n orchestration workflow → LLM script generation (OpenAI) → AI voiceover (ElevenLabs) → image synthesis (Flux) → video synthesis (Kling) → multi-platform upload via social APIs. Deployed on Oracle Cloud VPS.",
      outcome: "Fully automated end-to-end content pipeline. Production time reduced from hours to a single trigger event.",
      highlights: "Multi-model chaining with error handling between steps, async upload queue, self-hosted on Oracle Cloud VPS.",
    },
  },
  {
    title: "Hybrid AI Blog Agent",
    subtitle: "ilovenavimumbai.com",
    summary: "Built a production-grade AI blog writing system that orchestrates ChatGPT and Gemini together for deep research, drafting, and SEO-oriented publishing.",
    impact: "Reduced blog production time from hours to minutes for a live content website.",
    stack: ["n8n", "OpenAI", "Google Gemini", "SearXNG", "Jina AI", "Oracle Cloud VPS", "Webhooks"],
    category: "AI Automation",
    details: {
      problem: "Producing consistent, well-researched, SEO-optimized blog content manually was time-consuming and inconsistent.",
      architecture: "Webhook trigger → research phase (SearXNG + Jina AI web extraction) → dual-LLM drafting (ChatGPT + Gemini in parallel) → merge and SEO pass → publish via CMS API. Self-hosted on Oracle Cloud VPS.",
      outcome: "Live content website now runs on automated pipeline. Blog posts produced in minutes, not hours.",
      highlights: "Dual-LLM orchestration, self-hosted search stack (SearXNG), structured content routing between competing models.",
    },
  },
  {
    title: "Elite Deep Research AI Writer",
    summary: "Built an automated long-form research and writing pipeline that crawls live web data, extracts structured context, and produces publication-ready articles from a single topic input.",
    impact: "Turned manual SEO research and writing into an automated end-to-end pipeline.",
    stack: ["n8n", "Claude", "Jina AI", "SearXNG", "Oracle Cloud VPS", "Webhooks"],
    category: "AI Automation",
    details: {
      problem: "Long-form SEO content requires extensive research, source extraction, and careful writing — a process that was entirely manual.",
      architecture: "Topic input → SearXNG meta-search → Jina AI deep page extraction → Claude (Anthropic) structured writing → formatted article output. Orchestrated by n8n on Oracle Cloud VPS.",
      outcome: "Single topic input produces a fully researched, publication-ready article. Manual SEO research pipeline eliminated.",
      highlights: "Live web crawling with Jina AI, structured Claude prompting for long-form coherence, modular n8n workflow design.",
    },
  },
  {
    title: "OpenClaw",
    subtitle: "Personal AI Assistant & Multi-Channel Gateway",
    summary: "Built a self-hosted AI assistant framework that makes LLMs accessible across messaging platforms with a plugin SDK, voice support, and local memory.",
    stack: ["Node.js", "TypeScript", "pnpm Workspaces", "PM2", "SQLite", "Groq", "Ollama", "Firecrawl", "SearXNG"],
    category: "Agents",
    details: {
      problem: "Existing AI assistants are cloud-locked, lack extensibility, and don't respect privacy. There was no unified gateway for accessing AI across WhatsApp, Telegram, Discord, and Slack from a self-hosted stack.",
      architecture: "Multi-channel adapter layer (WhatsApp/Telegram/Discord/Slack) → plugin router → core AI engine (Groq/Ollama/local models) → local SQLite memory with embedding-based search → tool plugins (Firecrawl, SearXNG, canvas). Deployed on DigitalOcean VPS.",
      outcome: "Unified, self-hosted AI assistant accessible from any messaging platform. Plugin SDK enables adding new tools without touching core logic.",
      highlights: "Plugin SDK architecture, local embedding memory, multi-model fallback (Groq → Ollama), pnpm workspaces for monorepo tooling.",
    },
  },
  {
    title: "GEO Content Factory",
    summary: "Built a Docker-based intelligence and research stack for unlimited web scraping and automated content extraction.",
    stack: ["Docker Compose", "n8n", "SearXNG", "Crawl4AI", "Python", "Redis"],
    category: "Infrastructure",
    details: {
      problem: "Scalable web research required a composable, self-managed stack — not SaaS APIs with usage limits and data restrictions.",
      architecture: "Docker Compose orchestrates: SearXNG (meta-search), Crawl4AI (JS-capable deep scraping), n8n (workflow orchestration), Redis (content caching). Python bridges custom processing steps.",
      outcome: "Self-contained research stack that handles unlimited scraping and content extraction. Reusable across multiple projects.",
      highlights: "Fully Docker-composed, self-hosted, Redis caching for deduplication, JavaScript-capable crawling via Crawl4AI.",
    },
  },
  {
    title: "n8n-MCP Integration",
    summary: "Built a bridge between n8n workflows and the Model Context Protocol so AI models can invoke workflows as modular tools.",
    impact: "Enabled LLMs to trigger complex multi-step automations through a standard protocol interface.",
    stack: ["TypeScript", "@modelcontextprotocol/sdk", "n8n-workflow", "Express", "SQLite"],
    category: "Tools",
    details: {
      problem: "LLMs could not natively trigger n8n workflows as tools. There was no standard bridge between the Model Context Protocol and n8n's execution engine.",
      architecture: "MCP-compliant server (TypeScript + Express) wraps n8n workflow endpoints and exposes them as callable tools via the @modelcontextprotocol/sdk. SQLite stores tool registry metadata.",
      outcome: "Any MCP-compatible AI model can now discover and invoke n8n workflows as structured tools.",
      highlights: "Protocol-level integration (MCP), tool registry pattern, typed TypeScript throughout, extensible tool manifest.",
    },
  },
  {
    title: "KishorLab ContentOps",
    summary: "Architected an end-to-end AI content generation stack that automates ideation, drafting, and publication across a live blog.",
    stack: ["n8n", "Directus", "Ollama", "PostgreSQL", "Docker", "Oracle Cloud ARM VPS"],
    category: "Infrastructure",
    details: {
      problem: "Maintaining a content pipeline across ideation, drafting, editing, and publication required manual coordination across multiple tools.",
      architecture: "n8n as the logic engine orchestrates the full content lifecycle. Directus provides a content dashboard and CMS API. Ollama runs local models (Qwen 30B) for drafting. PostgreSQL for persistent state. All containerized on Oracle Cloud ARM VPS (4 vCPU / 24GB RAM).",
      outcome: "Fully automated content pipeline. End-to-end automation from topic to published post on blog.kishorlab.dev.",
      highlights: "Local LLM inference at scale (Qwen 30B on ARM VPS), Directus as headless CMS, PostgreSQL-backed state management.",
    },
  },
  {
    title: "Digital Footprint Tracker",
    subtitle: "Final Year Capstone Project",
    summary: "Built a web application that analyzes online presence and aggregates public data trails into a unified dashboard with visual mapping of digital exposure.",
    stack: ["React", "Node.js", "REST APIs"],
    category: "Tools",
    details: {
      problem: "Individuals have limited visibility into their digital footprint — scattered data across platforms with no unified view of their exposure.",
      architecture: "Frontend (React) aggregates data from public REST APIs, visualizes exposure across platforms in a unified dashboard with structured mapping.",
      outcome: "Dashboard that gives users a structured view of their digital presence and data exposure across services.",
      highlights: "Multi-source API aggregation, visual exposure mapping, BSc IT capstone project.",
    },
  },
];

const categories: Category[] = ["All", "AI Automation", "Agents", "Infrastructure", "Tools"];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filtered = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 border-t border-border">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-xs text-primary uppercase tracking-widest mb-2">02 / Projects</p>
          <h2 className="text-3xl font-bold text-foreground tracking-tight mb-8">Selected Projects</h2>

          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Project categories">
            {categories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                data-testid={`filter-${cat.toLowerCase().replace(" ", "-")}`}
                className={`px-4 py-1.5 rounded-full font-mono text-xs border transition-all ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {filtered.map((project, i) => (
            <motion.div
              key={project.title}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <ProjectCard
                title={project.title}
                subtitle={project.subtitle}
                summary={project.summary}
                impact={project.impact}
                stack={project.stack}
                details={project.details}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
