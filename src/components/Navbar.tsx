import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { Menu, X, Mail, Sparkles, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import Logo from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const { toast } = useToast();
  const { scrollY } = useScroll();

  // Handle scroll effects and fallback section detection
  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
    
    // Enhanced scroll-based section detection as fallback
    const sections = navItems.map(item => item.href.replace('#', ''));
    const navbarHeight = 120; // Account for navbar height
    const currentScrollPos = latest + navbarHeight;
    
    // Find which section we're currently in
    let activeSection = 'home';
    
    for (const sectionId of sections) {
      const element = document.getElementById(sectionId);
      if (element) {
        const sectionTop = element.offsetTop;
        const sectionBottom = sectionTop + element.offsetHeight;
        
        if (currentScrollPos >= sectionTop && currentScrollPos < sectionBottom) {
          activeSection = sectionId;
          break;
        }
      }
    }
    
    // Update active section if it changed
    setActiveSection(prevActive => {
      if (prevActive !== activeSection) {
        return activeSection;
      }
      return prevActive;
    });
  });

  // Intersection Observer for active section detection
  useEffect(() => {
    const sections = navItems.map(item => item.href.replace('#', ''));
    
    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Use a small delay to ensure proper detection
          setTimeout(() => {
            setActiveSection(entry.target.id);
          }, 50);
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -40% 0px',
      threshold: 0.3,
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observe all sections
    sections.forEach((sectionId) => {
      const element = document.getElementById(sectionId);
      if (element) {
        observer.observe(element);
      }
    });

    // Initial check for active section on mount
    const checkInitialSection = () => {
      const scrollPosition = window.scrollY + 150;
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i]);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    checkInitialSection();

    // Cleanup observer on unmount
    return () => {
      observer.disconnect();
    };
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Error",
        description: "Please fill in all fields.",
        variant: "destructive",
      });
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast({
        title: "Error",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Success!",
        description: "Your message has been sent successfully. I'll get back to you soon!",
      });
      
      // Reset form and close dialog
      setFormData({ name: "", email: "", message: "" });
      setIsContactOpen(false);
    }, 500);
  };

  const handleNavClick = (href: string) => {
    const sectionId = href.replace('#', '');
    const element = document.getElementById(sectionId);
    
    if (element) {
      // Smooth scroll to section with offset for navbar
      const navbarHeight = 80;
      const elementPosition = element.offsetTop - navbarHeight;
      
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
    
    setActiveSection(sectionId);
    setIsOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none"
    >
      <nav className={`pointer-events-auto w-full max-w-7xl border transition-all duration-500 ease-in-out relative overflow-hidden ${
        isScrolled 
          ? `bg-background/80 backdrop-blur-xl border-primary/20 shadow-lg shadow-primary/10 ${!isOpen ? 'rounded-[2rem] md:rounded-full py-1 px-1' : 'rounded-2xl'}` 
          : 'bg-background/70 backdrop-blur-md border-border/40 rounded-2xl'
      }`}>
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5 opacity-0 hover:opacity-100 transition-opacity duration-500" />
        
        {/* Floating particles effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute top-2 left-1/4 w-1 h-1 bg-primary/30 rounded-full"
            animate={{
              y: [0, -10, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute top-3 right-1/3 w-1 h-1 bg-secondary/30 rounded-full"
            animate={{
              y: [0, -8, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          />
        </div>

        <div className={`px-4 sm:px-6 md:px-8 relative z-10 flex items-center justify-between gap-4 transition-all duration-500 ${isScrolled ? 'py-1.5 md:py-2' : 'py-3 md:py-4'}`}>
          {/* Logo */}
          <div className="group shrink-0 relative z-10">
            <a href="#home" className="block group" onClick={() => handleNavClick('#home')}>
              <Logo />
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center justify-center flex-1">
            <motion.div 
              className="flex items-center gap-1 bg-secondary/20 backdrop-blur-sm p-1 rounded-full border border-border/20 max-w-fit mx-auto"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`relative px-4 py-1.5 text-sm font-medium tracking-wide rounded-full whitespace-nowrap transition-all duration-300 ${
                    activeSection === item.href.replace('#', '')
                      ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/40'
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary/30'
                  }`}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="relative z-10">{item.name}</span>
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Action Buttons and Mobile Menu */}
          <div className="flex items-center gap-3 relative z-10">
            <ThemeToggle />
            
            <AnimatePresence>
              {isScrolled && (
                <motion.div
                  initial={{ opacity: 0, width: 0, scale: 0.8 }}
                  animate={{ opacity: 1, width: "auto", scale: 1 }}
                  exit={{ opacity: 0, width: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  className="hidden md:block overflow-hidden"
                >
                  <Button
                    variant="outline"
                    className="group relative overflow-hidden border-primary/40 bg-background/50 hover:border-primary hover:bg-primary/10 hover:text-primary px-5 py-2 rounded-full transition-all duration-500 shadow-[0_0_15px_rgba(0,0,0,0.1)] dark:shadow-[0_0_15px_rgba(0,216,255,0.05)] hover:shadow-[0_0_20px_rgba(0,216,255,0.2)]"
                    asChild
                  >
                    <a href="https://drive.google.com/file/d/18SK_FghS8u_2z0tJIpoHIO6DXR8XDcV3/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                      <span className="font-mono tracking-widest text-xs uppercase relative z-10">See Resume</span>
                      <ArrowRight size={16} className="relative z-10 group-hover:translate-x-1 transition-transform duration-300 text-primary" />
                    </a>
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
            
            {/* Enhanced Mobile Menu Button */}
            <motion.button
              className="md:hidden relative p-2 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors duration-300"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </motion.div>
              
              {/* Button glow effect */}
              <div className="absolute inset-0 rounded-lg bg-primary/20 blur-md opacity-0 hover:opacity-100 transition-opacity duration-300 -z-10" />
            </motion.button>
          </div>
        </div>

        {/* Enhanced Mobile Navigation */}
        <motion.div
          initial={false}
          animate={{
            height: isOpen ? "auto" : 0,
            opacity: isOpen ? 1 : 0,
          }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="md:hidden overflow-hidden"
        >
          <motion.div
            className="pt-4 pb-6 space-y-3"
            initial={{ y: -20 }}
            animate={{ y: isOpen ? 0 : -20 }}
            transition={{ duration: 0.3, delay: isOpen ? 0.1 : 0 }}
          >
            {/* Mobile navigation links */}
            {navItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                onClick={() => handleNavClick(item.href)}
                className={`block px-4 py-3 text-sm font-medium rounded-lg transition-all duration-300 ${
                  activeSection === item.href.replace('#', '')
                    ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/40'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                }`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: isOpen ? 1 : 0, x: isOpen ? 0 : -20 }}
                transition={{ delay: isOpen ? 0.1 + index * 0.05 : 0 }}
                whileHover={{ x: 5 }}
              >
                {item.name}
              </motion.a>
            ))}
            

          </motion.div>
        </motion.div>
      </nav>
    </motion.header>
  );
};

export default Navbar;
