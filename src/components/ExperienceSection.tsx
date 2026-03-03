import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Full Stack Developer Intern",
    company: "TechStartup Inc.",
    period: "Jun 2025 — Aug 2025",
    description: "Built scalable microservices and responsive frontends. Collaborated with a cross-functional team to ship features used by 10K+ users.",
    tech: ["React", "Node.js", "PostgreSQL"],
  },
  {
    role: "Open Source Contributor",
    company: "Various Projects",
    period: "Jan 2025 — Present",
    description: "Contributed to multiple open-source projects including documentation improvements, bug fixes, and new feature implementations.",
    tech: ["Go", "TypeScript", "Docker"],
  },
  {
    role: "Backend Developer Intern",
    company: "CloudCo",
    period: "Dec 2024 — Feb 2025",
    description: "Designed and implemented RESTful APIs, optimized database queries, and set up CI/CD pipelines for automated deployments.",
    tech: ["Golang", "Redis", "AWS"],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title"
        >
          <span className="text-primary">{"<"}</span>
          Experience
          <span className="text-primary">{" />"}</span>
        </motion.h2>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative pl-12 md:pl-20"
              >
                {/* Dot on timeline */}
                <div className="absolute left-2.5 md:left-6.5 top-1 w-3 h-3 rounded-full bg-primary border-2 border-background glow-pulse" />

                <div className="glass-card p-6">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <Briefcase size={16} className="text-primary" />
                    <span className="font-mono text-xs text-primary">{exp.period}</span>
                  </div>
                  <h3 className="font-bold text-lg text-foreground">{exp.role}</h3>
                  <p className="font-mono text-sm text-muted-foreground mb-3">@ {exp.company}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span key={t} className="font-mono text-xs px-2 py-1 bg-primary/10 text-primary rounded border border-primary/20">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
