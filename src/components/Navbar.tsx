import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, Mail, Sparkles } from "lucide-react";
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

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Projects", href: "#projects" },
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
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-background/95 backdrop-blur-xl border-b border-primary/20 shadow-lg shadow-primary/10' 
          : 'bg-background/80 backdrop-blur-md border-b border-border/50'
      }`}
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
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

      <div className="max-w-7xl mx-auto px-6 py-4 relative z-10">
        <div className="flex items-center justify-between">
          {/* Logo with enhanced animation */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <a href="#home" className="block group" onClick={() => handleNavClick('#home')}>
              <Logo />
            </a>
          </motion.div>

          {/* Desktop Navigation - Enhanced */}
          <div className="hidden md:flex items-center justify-center flex-1">
            <motion.div 
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-secondary/30 backdrop-blur-sm border border-border/30"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                    activeSection === item.href.replace('#', '')
                      ? 'text-primary-foreground bg-primary shadow-lg shadow-primary/25'
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                  }`}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {/* Active indicator */}
                  {activeSection === item.href.replace('#', '') && (
                    <motion.div
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-primary/80"
                      layoutId="activeTab"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  
                  {/* Hover glow effect */}
                  <motion.div
                    className="absolute inset-0 rounded-full bg-primary/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    whileHover={{ scale: 1.2 }}
                  />
                  
                  <span className="relative z-10">{item.name}</span>
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Contact Button and Mobile Menu - Enhanced */}
          <div className="flex items-center gap-4">
            {/* Enhanced Contact Button - Desktop */}
            <Dialog open={isContactOpen} onOpenChange={setIsContactOpen}>
              <DialogTrigger asChild>
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="hidden md:block relative group"
                >
                  <Button 
                    size="sm"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground hover:text-primary-foreground flex items-center gap-2 shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden"
                  >
                    {/* Button background animation */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80"
                      animate={{
                        x: ['-100%', '100%'],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatType: "loop",
                        ease: "linear",
                      }}
                    />
                    
                    {/* Sparkle effect */}
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    >
                      <Sparkles size={16} className="relative z-10" />
                    </motion.div>
                    <span className="relative z-10">Contact</span>
                    
                    {/* Glow effect */}
                    <div className="absolute inset-0 bg-primary/30 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
                  </Button>
                </motion.div>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle className="gradient-text">Get In Touch</DialogTitle>
                  <DialogDescription>
                    Send me a message and I'll get back to you as soon as possible.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                  <motion.div 
                    className="space-y-2 contact-form-field"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <Label htmlFor="name" className="text-foreground font-medium">Name</Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="border-border/50 focus:border-primary transition-all duration-300"
                    />
                  </motion.div>
                  <motion.div 
                    className="space-y-2 contact-form-field"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <Label htmlFor="email" className="text-foreground font-medium">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="border-border/50 focus:border-primary transition-all duration-300"
                    />
                  </motion.div>
                  <motion.div 
                    className="space-y-2 contact-form-field"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Label htmlFor="message" className="text-foreground font-medium">Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell me about your project or just say hello..."
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="border-border/50 focus:border-primary resize-none transition-all duration-300"
                    />
                  </motion.div>
                  <motion.div 
                    className="flex gap-3 pt-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsContactOpen(false)}
                      className="flex-1 hover:bg-secondary/50 transition-all duration-300"
                    >
                      Cancel
                    </Button>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1"
                    >
                      <Button
                        type="submit"
                        className="w-full bg-primary hover:bg-primary/90 contact-button"
                      >
                        Send Message
                      </Button>
                    </motion.div>
                  </motion.div>
                </form>
              </DialogContent>
            </Dialog>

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
                    ? 'text-primary bg-primary/10 border-l-4 border-primary'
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
            
            {/* Mobile Contact Button */}
            <Dialog open={isContactOpen} onOpenChange={setIsContactOpen}>
              <DialogTrigger asChild>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : 20 }}
                  transition={{ delay: isOpen ? 0.3 : 0 }}
                  className="pt-2"
                >
                  <Button 
                    size="sm"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground hover:text-primary-foreground flex items-center gap-2 w-full shadow-lg hover:shadow-xl transition-all duration-300"
                    onClick={() => setIsOpen(false)}
                  >
                    <Mail size={16} />
                    Contact Me
                  </Button>
                </motion.div>
              </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle className="gradient-text">Get In Touch</DialogTitle>
                    <DialogDescription>
                      Send me a message and I'll get back to you as soon as possible.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                    <motion.div 
                      className="space-y-2 contact-form-field"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      <Label htmlFor="mobile-name" className="text-foreground font-medium">Name</Label>
                      <Input
                        id="mobile-name"
                        name="name"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="border-border/50 focus:border-primary transition-all duration-300"
                      />
                    </motion.div>
                    <motion.div 
                      className="space-y-2 contact-form-field"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <Label htmlFor="mobile-email" className="text-foreground font-medium">Email</Label>
                      <Input
                        id="mobile-email"
                        name="email"
                        type="email"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="border-border/50 focus:border-primary transition-all duration-300"
                      />
                    </motion.div>
                    <motion.div 
                      className="space-y-2 contact-form-field"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <Label htmlFor="mobile-message" className="text-foreground font-medium">Message</Label>
                      <Textarea
                        id="mobile-message"
                        name="message"
                        placeholder="Tell me about your project or just say hello..."
                        rows={4}
                        value={formData.message}
                        onChange={handleInputChange}
                        className="border-border/50 focus:border-primary resize-none transition-all duration-300"
                      />
                    </motion.div>
                    <motion.div 
                      className="flex gap-3 pt-4"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setIsContactOpen(false)}
                        className="flex-1 hover:bg-secondary/50 transition-all duration-300"
                      >
                        Cancel
                      </Button>
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex-1"
                      >
                        <Button
                          type="submit"
                          className="w-full bg-primary hover:bg-primary/90 contact-button"
                        >
                          Send Message
                        </Button>
                      </motion.div>
                    </motion.div>
                  </form>
                </DialogContent>
              </Dialog>
          </motion.div>
        </motion.div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
