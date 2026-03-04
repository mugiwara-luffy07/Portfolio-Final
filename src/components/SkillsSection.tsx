import { motion } from "framer-motion";

const skills = [
  { name: "JavaScript", icon: "🟨", level: 90 },
  { name: "React.js", icon: "⚛️", level: 88 },
  { name: "Node.js", icon: "🟢", level: 90 },
  { name: "Express.js", icon: "🚂", level: 92 },
  { name: "MongoDB", icon: "🍃", level: 82 },
  { name: "SQL", icon: "🗃️", level: 80 },
  { name: "Python", icon: "🐍", level: 78 },
  { name: "HTML5", icon: "🌐", level: 86 },
  { name: "CSS3", icon: "🎨", level: 84 },
  { name: "Bootstrap", icon: "🅱️", level: 80 },
  { name: "Figma", icon: "🧩", level: 76 },
  { name: "Back-End Web Development", icon: "🛠️", level: 88 },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title"
        >
          <span className="text-primary">{"<"}</span>
          Tech_Stack
          <span className="text-primary">{" />"}</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass-card-hover p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-xl">{skill.icon}</span>
                  <span className="font-mono text-sm font-medium text-foreground">{skill.name}</span>
                </div>
                <span className="font-mono text-xs text-primary">{skill.level}%</span>
              </div>
              <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: "linear-gradient(90deg, hsl(190 100% 50%), hsl(270 80% 60%))",
                  }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.05 + 0.3 }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Skill tags */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 flex flex-wrap gap-3 justify-center"
        >
          {["REST APIs", "Firebase", "Database Design", "Machine Learning", "Data Preprocessing", "Model Training", "Security Fundamentals", "Ethical Hacking", "Threat Analysis", "AI/ML"].map(
            (tag) => (
              <span key={tag} className="skill-tag">
                {tag}
              </span>
            )
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
