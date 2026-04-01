import { motion } from "framer-motion";
import { Mail, ExternalLink } from "lucide-react";
import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "mykishorshinde@gmail.com",
    href: "mailto:mykishorshinde@gmail.com",
    description: "Direct line — fastest response",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "kishor-shinde-b9129923b",
    href: "https://www.linkedin.com/in/kishor-shinde-b9129923b/",
    description: "Professional profile",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "Kishorshinde112",
    href: "https://github.com/Kishorshinde112",
    description: "Open source and projects",
  },
  {
    icon: FaInstagram,
    label: "Instagram",
    value: "kishor_shinde112",
    href: "https://www.instagram.com/kishor_shinde112/",
    description: "Personal channel",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 border-t border-border">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-xs text-primary uppercase tracking-widest mb-2">06 / Contact</p>
          <h2 className="text-3xl font-bold text-foreground tracking-tight mb-4">Get in Touch</h2>
          <p className="text-base text-muted-foreground max-w-xl leading-relaxed">
            If you're building AI infrastructure, automation systems, or backend tooling at scale — I'd like to hear about it.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mb-12">
          {contactLinks.map((link, i) => {
            const Icon = link.icon;
            return (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto") ? undefined : "noreferrer"}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group flex items-center gap-4 p-5 border border-border rounded-lg bg-card hover:border-primary/50 hover:bg-secondary/30 transition-all"
                data-testid={`link-contact-${link.label.toLowerCase()}`}
              >
                <div className="w-10 h-10 rounded-md border border-border bg-secondary/50 flex items-center justify-center flex-shrink-0 group-hover:border-primary/50 group-hover:bg-primary/10 transition-all">
                  <Icon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{link.label}</p>
                  <p className="text-sm font-medium text-foreground truncate">{link.value}</p>
                  <p className="text-xs text-muted-foreground">{link.description}</p>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
              </motion.a>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="border-l-2 border-primary pl-5 max-w-lg"
        >
          <p className="text-sm text-muted-foreground leading-relaxed">
            Currently open to remote and on-site roles. Response time is typically within 24 hours.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Portfolio domain:{" "}
            <span className="font-mono text-primary">kishorlab.dev</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
