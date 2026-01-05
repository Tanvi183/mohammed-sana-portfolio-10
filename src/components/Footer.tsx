import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Heart, Facebook } from "lucide-react";
import XIcon from "./icons/XIcon";

const socialLinks = [
  { icon: Github, href: "https://github.com/Tanvi183", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/mohammed-sana-ullah-tanvi380949", label: "LinkedIn" },
  { icon: Facebook, href: "https://www.facebook.com/sana.ullah.437422", label: "Facebook" },
  { icon: XIcon, href: "https://x.com", label: "X" },
  { icon: Mail, href: "mailto:mneshat7@gmail.com", label: "Email" },
];

const Footer = () => {
  return (
    <footer id="contact" className="py-16 border-t border-border/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-heading mb-4"
          >
            Let's <span className="gradient-text">Connect</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground mb-8 max-w-md mx-auto"
          >
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </motion.p>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex items-center justify-center gap-4 mb-12"
          >
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="p-4 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
              >
                <link.icon size={22} />
              </a>
            ))}
          </motion.div>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="pt-8 border-t border-border/30"
          >
            <p className="text-muted-foreground text-sm flex items-center justify-center gap-1">
              Made with <Heart size={14} className="text-primary" /> by Mohammed Sana Ullah
            </p>
            <p className="text-muted-foreground/60 text-xs mt-2">
              © {new Date().getFullYear()} All rights reserved.
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
