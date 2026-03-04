import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Development Intern",
    company: "Muonium AI Studios",
    period: "Dec 2025 — Present",
    description: "Building production-ready features for AI-driven creative solutions.",
    tech: ["JavaScript", "React.js", "Node.js"],
  },
  {
    role: "Project Intern",
    company: "DigiTekEra Solutions Pvt Ltd",
    period: "Dec 2025 — Present",
    description: "Contributing to internship projects and collaborative delivery work.",
    tech: ["Full-Stack Development", "Web Development"],
  },
  {
    role: "Artificial Intelligence Intern",
    company: "Edunet Foundation",
    period: "Jun 2025 — Jul 2025",
    description: "Completed a 6-week AI internship with hands-on work in data preprocessing, feature engineering, model training, evaluation, and hyperparameter tuning.",
    tech: ["Python", "Machine Learning", "Data Preprocessing"],
  },
  {
    role: "Member",
    company: "Eleet SRMIST",
    period: "Oct 2024 — Present",
    description: "Active member involved in technical community activities and collaboration.",
    tech: ["Community", "Collaboration"],
  },
  {
    role: "Member",
    company: "DSC SRM IST Ramapuram",
    period: "Oct 2024 — Feb 2025",
    description: "Helped organize hackathons and workshops, and supported open-source contribution initiatives.",
    tech: ["Hackathons", "Open Source", "Workshops"],
  },
  {
    role: "Admin / Head of Admin",
    company: "Camogenics",
    period: "Sep 2023 — Nov 2024",
    description: "Handled admin responsibilities and team coordination across operational activities.",
    tech: ["Leadership", "Operations"],
  },
  {
    role: "Member",
    company: "CODEZILLA | MOZILLA COMMUNITY | OPEN SOURCE | SRM IST CLUB",
    period: "Sep 2023 — Aug 2024",
    description: "Contributed as a member in open-source and community-driven technical initiatives.",
    tech: ["Open Source", "Community"],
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
