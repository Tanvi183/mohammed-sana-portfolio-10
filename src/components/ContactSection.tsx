import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, MessageCircle, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "mneshat7@gmail.com",
    href: "mailto:mneshat7@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+880 1317475874",
    href: "tel:+8801317475874",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+880 1837889646",
    href: "https://wa.me/8801837889646",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Mirsharai, Chattogram, Bangladesh",
    href: null,
  },
];

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          <h2 className="section-heading text-center">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          
          <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            Have a project in mind or want to discuss opportunities? I'd love to hear from you!
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Info Cards */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                >
                  {info.href ? (
                    <a
                      href={info.href}
                      target={info.href.startsWith("http") ? "_blank" : undefined}
                      rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="glass-card p-5 flex items-center gap-4 group hover:border-primary/50 transition-colors duration-300"
                    >
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                        <info.icon className="text-primary" size={22} />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">{info.label}</p>
                        <p className="font-medium text-foreground">{info.value}</p>
                      </div>
                    </a>
                  ) : (
                    <div className="glass-card p-5 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <info.icon className="text-primary" size={22} />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">{info.label}</p>
                        <p className="font-medium text-foreground">{info.value}</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Quick Contact CTA */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="glass-card p-8 flex flex-col justify-center"
            >
              <h3 className="font-heading font-semibold text-2xl mb-4">
                Let's Work Together
              </h3>
              <p className="text-muted-foreground mb-6">
                I'm currently available for freelance work and full-time positions. 
                If you have a project that you want to get started, think you need my 
                help with something, or just want to say hi, feel free to reach out!
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-full flex items-center gap-2"
                  asChild
                >
                  <a href="mailto:mneshat7@gmail.com">
                    <Send size={18} />
                    Send Email
                  </a>
                </Button>
                <Button
                  variant="outline"
                  className="border-primary/50 hover:bg-primary/10 px-6 py-3 rounded-full flex items-center gap-2"
                  asChild
                >
                  <a
                    href="https://wa.me/8801837889646"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle size={18} />
                    WhatsApp
                  </a>
                </Button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
