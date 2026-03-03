const Footer = () => {
  return (
    <footer className="border-t border-border/30 py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-mono text-sm text-muted-foreground">
          © 2026 Sri Akash | Built with passion & late-night debugging ☕
        </p>
        <p className="font-mono text-xs text-muted-foreground/50">
          {"// made with React + Tailwind + ❤️"}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
