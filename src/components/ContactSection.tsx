import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Github, Linkedin, Mail } from "lucide-react";

const ContactSection = () => {
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => setSending(false), 2000);
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-2xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title"
        >
          <span className="text-primary">{"<"}</span>
          Contact_Me
          <span className="text-primary">{" />"}</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="font-mono text-xs text-muted-foreground mb-6 text-center">
            {">"} System.out.println("Welcome Recruiter 👀");
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="font-mono text-xs text-muted-foreground mb-2 block">name:</label>
              <input type="text" className="input-glow w-full font-mono text-sm" placeholder="John Doe" required />
            </div>
            <div>
              <label className="font-mono text-xs text-muted-foreground mb-2 block">email:</label>
              <input type="email" className="input-glow w-full font-mono text-sm" placeholder="john@example.com" required />
            </div>
            <div>
              <label className="font-mono text-xs text-muted-foreground mb-2 block">message:</label>
              <textarea className="input-glow w-full font-mono text-sm min-h-[120px] resize-none" placeholder="Let's build something awesome..." required />
            </div>
            <motion.button
              type="submit"
              className="glow-button w-full flex items-center justify-center gap-2 font-mono text-sm"
              whileTap={{ scale: 0.98 }}
              disabled={sending}
            >
              {sending ? (
                <span>Sending...</span>
              ) : (
                <>
                  <Send size={16} />
                  Send Message
                </>
              )}
            </motion.button>
          </form>

          {/* Social links */}
          <div className="flex justify-center gap-6 mt-10">
            {[
              { icon: Github, href: "https://github.com/mugiwara-luffy07", label: "GitHub" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/sriakash4325/", label: "LinkedIn" },
              { icon: Mail, href: "mailto:sriakashsenthilmurugan@gmail.com", label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                className="w-12 h-12 rounded-full border border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_20px_hsl(190_100%_50%/0.2)]"
                aria-label={label}
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
