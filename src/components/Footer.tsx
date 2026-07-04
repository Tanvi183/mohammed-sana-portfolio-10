import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Heart, Facebook, ArrowUpRight } from "lucide-react";

const socialLinks = [
  { icon: Github, href: "https://github.com/Tanvi183", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/mohammed-sana-ullah-tanvi380949", label: "LinkedIn" },
  { icon: Facebook, href: "https://www.facebook.com/sana.ullah.437422", label: "Facebook" },
];

const Footer = () => {
  return (
    <footer className="relative bg-background pt-24 pb-8 overflow-hidden border-t border-border/20">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
              </span>
              <span className="text-xs font-mono tracking-[0.2em] text-muted-foreground uppercase">Available for work</span>
            </div>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-black font-heading tracking-tighter text-foreground mb-4">
              Let's build<br />
              <span className="text-muted-foreground">together.</span>
            </h2>
          </motion.div>

          <motion.a 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            href="https://mail.google.com/mail/?view=cm&fs=1&to=mneshat7@gmail.com" 
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center gap-3 px-8 py-5 text-white rounded-full overflow-hidden hover:scale-105 transition-transform duration-300 shadow-[0_0_20px_rgba(var(--primary),0.3)]"
          >
            <style>
              {`
                @keyframes colorShift {
                  0% { background-position: 0% 50%; }
                  50% { background-position: 100% 50%; }
                  100% { background-position: 0% 50%; }
                }
                .animated-bg {
                  position: absolute;
                  inset: 0;
                  background: linear-gradient(270deg, hsl(var(--primary)), #6366f1, #a855f7, hsl(var(--primary)));
                  background-size: 300% 300%;
                  animation: colorShift 4s ease infinite;
                  z-index: 0;
                }
              `}
            </style>
            <div className="animated-bg"></div>
            <span className="relative z-10 text-sm font-bold tracking-wider">Let's Talk</span>
            <ArrowUpRight size={18} className="relative z-10 group-hover:rotate-45 transition-transform duration-300" />
            
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-black/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out z-0"></div>
          </motion.a>
        </div>

        {/* Divider */}
        <div className="h-[1px] w-full bg-gradient-to-r from-border/0 via-border/50 to-border/0 mb-12"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          {/* Socials */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="group flex items-center gap-2 px-5 py-2.5 rounded-full border border-border/30 bg-secondary/10 hover:bg-primary/10 hover:border-primary/40 transition-all duration-300"
              >
                <link.icon size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
                <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors">{link.label}</span>
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6 text-xs text-muted-foreground font-mono">
            <p className="flex items-center gap-1.5">
              Made with <Heart size={14} className="text-primary fill-primary/20" /> by M. Sana Ullah
            </p>
            <span className="hidden md:block w-1 h-1 rounded-full bg-border/50"></span>
            <p>© {new Date().getFullYear()} All rights reserved.</p>
          </div>

        </div>

      </div>
      
      {/* Background massive text overlay */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden flex justify-center pointer-events-none opacity-[0.02] z-0 select-none">
        <span className="text-[12vw] font-black tracking-tighter whitespace-nowrap translate-y-1/4">SANA ULLAH</span>
      </div>
    </footer>
  );
};

export default Footer;
