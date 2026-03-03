import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    name: "DevConnect",
    description: "A real-time collaborative coding platform with built-in video chat and shared terminals for remote pair programming.",
    tech: ["React", "Node.js", "WebSocket", "Docker"],
    github: "#",
    demo: "#",
    filename: "devconnect.tsx",
  },
  {
    name: "CloudDeploy",
    description: "One-click deployment tool for containerized apps with automatic SSL, monitoring dashboards, and rollback support.",
    tech: ["Golang", "Kubernetes", "PostgreSQL", "gRPC"],
    github: "#",
    demo: "#",
    filename: "clouddeploy.go",
  },
  {
    name: "MarkdownAI",
    description: "AI-powered markdown editor with smart auto-completion, export to PDF/HTML, and real-time collaborative editing.",
    tech: ["Next.js", "TypeScript", "OpenAI", "Tailwind"],
    github: "#",
    demo: "#",
    filename: "markdownai.ts",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title"
        >
          <span className="text-primary">{"<"}</span>
          Projects
          <span className="text-primary">{" />"}</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass-card-hover group"
            >
              {/* File tab header */}
              <div className="terminal-header">
                <div className="terminal-dot bg-terminal-red" />
                <div className="terminal-dot bg-terminal-yellow" />
                <div className="terminal-dot bg-terminal-green" />
                <span className="font-mono text-xs text-muted-foreground ml-3">{project.filename}</span>
              </div>

              <div className="p-6">
                <div className="font-mono text-xs text-muted-foreground mb-1">{"// project"}</div>
                <h3 className="font-mono text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors relative inline-block">
                  {project.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
                </h3>
                <p className="text-muted-foreground text-sm mb-5 leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech.map((t) => (
                    <span key={t} className="font-mono text-xs px-2 py-1 bg-primary/10 text-primary rounded border border-primary/20">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a href={project.github} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors font-mono">
                    <Github size={16} /> Source
                  </a>
                  <a href={project.demo} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors font-mono">
                    <ExternalLink size={16} /> Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
