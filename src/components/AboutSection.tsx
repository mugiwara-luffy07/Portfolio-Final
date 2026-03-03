import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

const terminalLines = [
  { prompt: true, text: "cat about_me.txt" },
  { prompt: false, text: "" },
  { prompt: false, text: "👋 Hey there! I'm Sri Akash, a passionate full-stack developer" },
  { prompt: false, text: "and Pre-Final Year CSE student who loves building things" },
  { prompt: false, text: "that live on the internet." },
  { prompt: false, text: "" },
  { prompt: false, text: "🔧 I specialize in modern web technologies and enjoy" },
  { prompt: false, text: "exploring backend systems, cloud infrastructure, and" },
  { prompt: false, text: "developer tooling." },
  { prompt: false, text: "" },
  { prompt: false, text: "🎯 Currently focused on contributing to open source," },
  { prompt: false, text: "building side projects, and learning systems programming." },
  { prompt: false, text: "" },
  { prompt: true, text: 'echo "Let\'s build something amazing together!"' },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const interval = setInterval(() => {
      setVisibleLines((v) => {
        if (v >= terminalLines.length) {
          clearInterval(interval);
          return v;
        }
        return v + 1;
      });
    }, 120);
    return () => clearInterval(interval);
  }, [isInView]);

  return (
    <section id="about" className="py-24 px-6" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title"
        >
          <span className="text-primary">{"<"}</span>
          About_Me
          <span className="text-primary">{" />"}</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="terminal-window"
        >
          <div className="terminal-header">
            <div className="terminal-dot bg-terminal-red" />
            <div className="terminal-dot bg-terminal-yellow" />
            <div className="terminal-dot bg-terminal-green" />
            <span className="font-mono text-xs text-muted-foreground ml-3">about_me — bash</span>
          </div>
          <div className="p-6 font-mono text-sm leading-relaxed min-h-[300px]">
            {terminalLines.slice(0, visibleLines).map((line, i) => (
              <div key={i} className="mb-1">
                {line.prompt && (
                  <span className="text-terminal-green">sri@akash:~$</span>
                )}{" "}
                <span className={line.prompt ? "text-foreground" : "text-muted-foreground"}>
                  {line.text}
                </span>
              </div>
            ))}
            {visibleLines < terminalLines.length && (
              <span className="typing-cursor" />
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
