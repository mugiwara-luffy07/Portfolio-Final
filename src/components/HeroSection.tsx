import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Download, ExternalLink, ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const profilePhoto = "/ChatGPT Image Feb 16, 2026, 08_43_41 AM.png";

const codeLines = [
  'const build = () => { dream(); execute(); };',
  'git commit -m "Building my future"',
  'npm run success',
  '// TODO: Change the world',
  'export default Life;',
  'while(alive) { code(); eat(); sleep(); }',
  'const mass = "energy" * c ** 2;',
  'sudo make me a sandwich',
  'function createImpact() { return "🚀"; }',
  '>>> import future',
];

const useTypingEffect = (texts: string[], speed = 50, pause = 2000) => {
  const [displayed, setDisplayed] = useState("");
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = texts[lineIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && charIndex <= current.length) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIndex));
        setCharIndex((c) => c + 1);
      }, speed);
    } else if (!isDeleting && charIndex > current.length) {
      timeout = setTimeout(() => setIsDeleting(true), pause);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setCharIndex((c) => c - 1);
        setDisplayed(current.slice(0, charIndex - 1));
      }, speed / 2);
    } else {
      setIsDeleting(false);
      setLineIndex((i) => (i + 1) % texts.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, lineIndex, texts, speed, pause]);

  return displayed;
};

// Falling code rain column
const CodeRainColumn = ({ delay, x }: { delay: number; x: string }) => {
  const chars = "01アイウエオカキクケコ{}()<>=;:/*";
  const [col] = useState(() =>
    Array.from({ length: 20 }, () => chars[Math.floor(Math.random() * chars.length)])
  );

  return (
    <motion.div
      className="absolute top-0 font-mono text-[10px] leading-[14px] text-primary/15 pointer-events-none select-none"
      style={{ left: x }}
      initial={{ y: "-100%" }}
      animate={{ y: "100vh" }}
      transition={{ duration: 8 + Math.random() * 6, repeat: Infinity, delay, ease: "linear" }}
    >
      {col.map((c, i) => (
        <div key={i} className={i === col.length - 1 ? "text-primary/40" : ""}>{c}</div>
      ))}
    </motion.div>
  );
};

const HeroSection = () => {
  const typedRole = useTypingEffect(
    ["Full Stack Explorer 🚀", "Open Source Enthusiast ⚡", "Problem Solver 🧠", "Startup Dreamer 💡"],
    60,
    2500
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setMousePos({
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 20,
      });
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center overflow-hidden">
      {/* Layered background */}
      <div className="absolute inset-0 z-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/60 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" />
      </div>

      {/* Animated orbs */}
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full opacity-20 blur-[120px] pointer-events-none"
        style={{ background: "radial-gradient(circle, hsl(190 100% 50%), transparent 70%)" }}
        animate={{ x: ["-10%", "5%", "-10%"], y: ["-5%", "10%", "-5%"] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-0 top-1/4 w-[400px] h-[400px] rounded-full opacity-15 blur-[100px] pointer-events-none"
        style={{ background: "radial-gradient(circle, hsl(270 80% 60%), transparent 70%)" }}
        animate={{ x: ["10%", "-5%", "10%"], y: ["5%", "-10%", "5%"] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Code rain */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1]">
        {Array.from({ length: 12 }).map((_, i) => (
          <CodeRainColumn key={i} delay={i * 0.7} x={`${5 + i * 8}%`} />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-5 gap-12 items-center pt-28 pb-20">
        {/* Left - 3 cols */}
        <motion.div
          className="lg:col-span-3"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Comment line */}
          <motion.p
            className="font-mono text-primary/60 text-sm mb-6 flex items-center gap-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="w-8 h-px bg-primary/40" />
            {"// welcome to my portfolio"}
          </motion.p>

          {/* Name */}
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.95] mb-6 tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <span className="text-foreground">Hi, I'm</span>
            <br />
            <span className="relative inline-block">
              <span className="text-gradient">Sri Akash</span>
              <motion.span
                className="absolute -bottom-2 left-0 h-1 rounded-full"
                style={{ background: "linear-gradient(90deg, hsl(190 100% 50%), hsl(270 80% 60%))" }}
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 1, duration: 0.8 }}
              />
            </span>
          </motion.h1>

          {/* Tag line in code style */}
          <motion.div
            className="font-mono text-base md:text-lg mb-3 text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <span className="text-primary/70">{"<"}</span>
            <span className="text-primary">Pre-Final Year CSE Student</span>
            <span className="text-primary/70">{" />"}</span>
          </motion.div>

          {/* Typing line */}
          <motion.div
            className="font-mono text-base md:text-lg text-muted-foreground mb-10 h-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <span className="text-secondary">const</span>{" "}
            <span className="text-foreground">developer</span>{" "}
            <span className="text-primary">=</span>{" "}
            <span className="text-terminal-green">"{typedRole}"</span>
            <span className="typing-cursor" />
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            <a href="#projects" className="glow-button inline-flex items-center gap-2 font-mono text-sm group">
              <ExternalLink size={16} className="group-hover:rotate-12 transition-transform" />
              View Projects
            </a>
            <a href="#contact" className="glow-button-outline inline-flex items-center gap-2 font-mono text-sm group">
              <Download size={16} className="group-hover:translate-y-0.5 transition-transform" />
              Download Resume
            </a>
          </motion.div>

          {/* Quick stats */}
          <motion.div
            className="flex gap-8 mt-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
          >
            {[
              { value: "10+", label: "Projects" },
              { value: "3+", label: "Internships" },
              { value: "500+", label: "Contributions" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl md:text-3xl font-bold text-gradient">{stat.value}</div>
                <div className="font-mono text-xs text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right - 2 cols: Profile Photo */}
        <motion.div
          className="lg:col-span-2 flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, type: "spring", stiffness: 100 }}
        >
          <div className="relative" style={{ transform: `translate(${mousePos.x * 0.3}px, ${mousePos.y * 0.3}px)` }}>
            {/* Orbiting rings */}
            <motion.div
              className="absolute inset-[-30px] rounded-full border border-primary/20"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <div className="absolute -top-1.5 left-1/2 w-3 h-3 rounded-full bg-primary/60 blur-[2px]" />
            </motion.div>
            <motion.div
              className="absolute inset-[-55px] rounded-full border border-secondary/10"
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            >
              <div className="absolute top-1/2 -right-1.5 w-2.5 h-2.5 rounded-full bg-secondary/50 blur-[2px]" />
            </motion.div>

            {/* Floating tech labels */}
            {[
              { label: "React", angle: 30, distance: 160, color: "primary" },
              { label: "Node.js", angle: 90, distance: 150, color: "terminal-green" },
              { label: "Go", angle: 150, distance: 165, color: "primary" },
              { label: "TS", angle: 210, distance: 155, color: "primary" },
              { label: "SQL", angle: 270, distance: 160, color: "secondary" },
              { label: "Docker", angle: 330, distance: 150, color: "primary" },
            ].map((tech, i) => (
              <motion.span
                key={tech.label}
                className={`absolute font-mono text-[10px] md:text-xs px-2 py-0.5 rounded border border-border/30 bg-background/60 backdrop-blur-sm text-${tech.color} pointer-events-none`}
                style={{
                  left: `calc(50% + ${tech.distance * Math.cos((tech.angle * Math.PI) / 180)}px - 20px)`,
                  top: `calc(50% + ${tech.distance * Math.sin((tech.angle * Math.PI) / 180)}px - 10px)`,
                }}
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }}
              >
                {tech.label}
              </motion.span>
            ))}

            {/* Glow layers */}
            <div className="absolute inset-[-20px] rounded-full bg-primary/15 blur-[60px]" />
            <div className="absolute inset-[-10px] rounded-full bg-secondary/10 blur-[80px]" />

            {/* Photo */}
            <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-2 border-primary/40 glow-pulse">
              <img
                src={profilePhoto}
                alt="Sri Akash"
                className="w-full h-full object-cover object-top"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent" />
            </div>

            {/* Status badge */}
            <motion.div
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 font-mono text-[10px] px-3 py-1.5 rounded-full bg-background/80 backdrop-blur-xl border border-primary/30 text-primary flex items-center gap-2 whitespace-nowrap"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
            >
              <span className="w-2 h-2 rounded-full bg-terminal-green animate-pulse" />
              Open to opportunities
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground/40 hover:text-primary transition-colors z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="font-mono text-[10px]">scroll</span>
        <ChevronDown size={16} />
      </motion.a>
    </section>
  );
};

export default HeroSection;
