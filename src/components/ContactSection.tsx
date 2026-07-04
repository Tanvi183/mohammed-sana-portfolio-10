import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Phone, MessageCircle, MapPin, Send, Github, Linkedin, Twitter } from "lucide-react";
import { toast } from "sonner";

const contactInfo = [
  {
    icon: Mail,
    label: "EMAIL",
    value: "mneshat7@gmail.com",
    href: "mailto:mneshat7@gmail.com",
  },
  {
    icon: Phone,
    label: "PHONE",
    value: "+880 1317475874",
    href: "tel:+8801317475874",
  },
  {
    icon: MessageCircle,
    label: "WHATSAPP",
    value: "+880 1837889646",
    href: "https://wa.me/8801837889646",
  },
  {
    icon: MapPin,
    label: "LOCATION",
    value: "Mirsharai, Chattogram, Bangladesh",
    href: null,
  },
];

const socialLinks = [
  { icon: Github, href: "https://github.com/Tanvi183" },
  { icon: Linkedin, href: "https://linkedin.com" },
  { icon: Twitter, href: "https://twitter.com" },
];

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value;

    if (!name || !email || !message) {
      toast.error("Please fill out all fields.");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate network request
    setTimeout(() => {
      toast.success("Message sent successfully! I will get back to you soon.");
      form.reset();
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Top Divider / Labels */}
          <div className="flex items-center mb-10">
            <div className="relative">
              <span className="text-primary text-xs tracking-[0.2em] font-mono uppercase">
                GET IN TOUCH
              </span>
              <div className="absolute -bottom-3 left-0 h-[2px] w-10 bg-primary"></div>
            </div>
            <div className="flex-1 h-[1px] bg-border/30 mx-6"></div>
            <span className="text-muted-foreground text-xs tracking-[0.2em] font-mono uppercase">
              06 / CONTACT
            </span>
          </div>
          
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 gap-6">
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-foreground">
              Contact <span className="text-primary">Me</span>
            </h2>
            <p className="text-muted-foreground text-sm max-w-sm text-left md:text-right leading-relaxed">
              Open to full-time roles, freelance contracts, and interesting collaborations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            
            {/* Form Column (Spans 3 cols) */}
            <div className="lg:col-span-3">
              <div className="p-6 md:p-8 rounded-2xl border border-border/30 bg-card/20 backdrop-blur-sm shadow-sm flex flex-col">
                <form className="flex flex-col space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] md:text-xs font-mono font-medium tracking-[0.1em] text-muted-foreground uppercase">
                        NAME
                      </label>
                      <input 
                        type="text" 
                        name="name"
                        placeholder="Your name" 
                        className="w-full bg-secondary/10 border border-border/20 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-primary/50 focus:bg-secondary/30 transition-all text-foreground"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] md:text-xs font-mono font-medium tracking-[0.1em] text-muted-foreground uppercase">
                        EMAIL
                      </label>
                      <input 
                        type="email"
                        name="email" 
                        placeholder="your@email.com" 
                        className="w-full bg-secondary/10 border border-border/20 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-primary/50 focus:bg-secondary/30 transition-all text-foreground"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2 flex flex-col">
                    <label className="text-[10px] md:text-xs font-mono font-medium tracking-[0.1em] text-muted-foreground uppercase">
                      MESSAGE
                    </label>
                    <textarea 
                      name="message"
                      placeholder="Tell me about your project..." 
                      className="w-full min-h-[150px] bg-secondary/10 border border-border/20 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-primary/50 focus:bg-secondary/30 transition-all text-foreground resize-none"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary hover:bg-primary/90 disabled:opacity-70 disabled:cursor-not-allowed text-primary-foreground font-semibold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
                  >
                    <span className="text-xs tracking-[0.15em] font-mono uppercase">
                      {isSubmitting ? "SENDING..." : "SEND MESSAGE"}
                    </span>
                    {!isSubmitting && <Send size={16} />}
                  </button>
                </form>
              </div>
            </div>

            {/* Info & Social Column (Spans 2 cols) */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              
              {/* Contact Info Card */}
              <div className="p-4 md:p-5 rounded-2xl border border-border/30 bg-card/20 backdrop-blur-sm shadow-sm flex-grow">
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-4 font-heading">Contact Info</h3>
                <div className="space-y-0.5">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-center gap-4 px-3 py-1.5 -mx-3 rounded-2xl hover:bg-secondary/30 transition-all duration-300 group">
                      <div className="p-2.5 rounded-xl bg-secondary/30 border border-border/20 shrink-0 group-hover:border-primary/40 group-hover:bg-primary/10 transition-all duration-300">
                        <info.icon className="text-muted-foreground group-hover:text-primary transition-colors" size={18} />
                      </div>
                      <div>
                        <p className="text-[10px] font-mono font-medium tracking-[0.15em] text-muted-foreground uppercase mb-0.5">
                          {info.label}
                        </p>
                        {info.href ? (
                          <a href={info.href} className="text-sm font-medium text-foreground hover:text-primary transition-colors block truncate max-w-[200px] md:max-w-xs">
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-sm font-medium text-foreground">
                            {info.value}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Links Card */}
              <div className="p-4 md:p-5 rounded-2xl border border-border/30 bg-card/20 backdrop-blur-sm shadow-sm">
                <p className="text-[10px] md:text-xs font-mono font-medium tracking-[0.15em] text-muted-foreground uppercase mb-3">
                  FIND ME ON
                </p>
                <div className="flex gap-4">
                  {socialLinks.map((social, index) => (
                    <a 
                      key={index} 
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-secondary/30 border border-border/20 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 group"
                    >
                      <social.icon className="text-muted-foreground group-hover:text-primary transition-colors" size={16} />
                    </a>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
