import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Palette, Rocket, Newspaper, Music, Coffee, ChefHat, Sparkles, User, Heart, Target } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable, scalable, and efficient code",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-500/10",
  },
  {
    icon: Palette,
    title: "UI/UX Focus",
    description: "Creating intuitive and visually appealing interfaces",
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-500/10",
  },
  {
    icon: Rocket,
    title: "Performance",
    description: "Optimizing for speed and seamless user experience",
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-500/10",
  },
];

const hobbies = [
  { icon: Newspaper, name: "News", color: "text-blue-500" },
  { icon: Music, name: "Music", color: "text-purple-500" },
  { icon: Coffee, name: "Coffee", color: "text-amber-500" },
  { icon: ChefHat, name: "Cooking & Baking", color: "text-orange-500" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-green-500/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          {/* Header Section */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
            >
              <User className="text-primary" size={16} />
              <span className="text-primary font-medium text-sm">Get to Know Me</span>
            </motion.div>
            
            <motion.h2 
              className="section-heading"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              About <span className="gradient-text">Me</span>
            </motion.h2>
            
            <motion.p 
              className="text-muted-foreground max-w-2xl mx-auto text-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Passionate developer crafting digital experiences with creativity and precision
            </motion.p>
          </div>

          {/* Main Content Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mb-16"
          >
            <div className="glass-card p-8 md:p-12 relative overflow-hidden border-2 border-primary/10">
              {/* Background gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
              
              {/* Animated background pattern */}
              <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
                <div className="w-full h-full bg-gradient-to-br from-primary to-secondary rounded-full blur-2xl animate-pulse" />
              </div>
              
              <div className="relative z-10 space-y-8">
                {/* Journey Section */}
                <motion.div
                  variants={itemVariants}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  transition={{ delay: 0.3 }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                      <Rocket className="text-blue-500" size={20} />
                    </div>
                    <h3 className="font-heading font-bold text-xl gradient-text">My Programming Journey</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    My journey into programming started with curiosity about how websites work. What began as 
                    simple HTML experiments quickly evolved into a passion for building interactive web applications. 
                    Over the years, I've honed my skills in frontend development, constantly learning new technologies 
                    and best practices to stay ahead in this ever-evolving field.
                  </p>
                </motion.div>
                
                {/* Passion Section */}
                <motion.div
                  variants={itemVariants}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  transition={{ delay: 0.4 }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
                      <Heart className="text-purple-500" size={20} />
                    </div>
                    <h3 className="font-heading font-bold text-xl gradient-text">What I Love to Do</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    I'm passionate about transforming ideas into beautiful, functional websites that users love. 
                    I enjoy working on projects that challenge me creatively and technically – whether it's building 
                    responsive interfaces, implementing smooth animations, or optimizing performance. There's something 
                    incredibly satisfying about solving complex problems with elegant code.
                  </p>
                </motion.div>
                
                {/* Beyond Coding Section */}
                <motion.div
                  variants={itemVariants}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  transition={{ delay: 0.5 }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
                      <Target className="text-green-500" size={20} />
                    </div>
                    <h3 className="font-heading font-bold text-xl gradient-text">Beyond Coding</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-lg mb-6">
                    When I'm not coding, you'll find me exploring new technologies, contributing to open-source 
                    projects, or sharing knowledge with the developer community. I believe in continuous learning 
                    and staying updated with the latest trends in web development.
                  </p>
                  
                  {/* Hobbies */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Sparkles className="text-primary" size={18} />
                      <span className="text-foreground font-semibold">My hobbies & interests:</span>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {hobbies.map((hobby, index) => (
                        <motion.div
                          key={hobby.name}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={isInView ? { opacity: 1, scale: 1 } : {}}
                          transition={{ delay: 0.6 + index * 0.1 }}
                          whileHover={{ scale: 1.05, y: -2 }}
                          className="group relative"
                        >
                          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-background/80 backdrop-blur-sm border border-border/50 hover:border-primary/30 transition-all duration-300 cursor-pointer">
                            <div className="w-8 h-8 flex items-center justify-center bg-secondary/50 rounded-lg group-hover:bg-primary/10 transition-colors duration-300">
                              <hobby.icon size={16} className={`${hobby.color} group-hover:scale-110 transition-transform duration-300`} />
                            </div>
                            <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors duration-300">
                              {hobby.name}
                            </span>
                          </div>
                          
                          {/* Hover glow effect */}
                          <div className="absolute inset-0 rounded-xl bg-primary/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Highlights Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid md:grid-cols-3 gap-8"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                variants={itemVariants}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -10,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
                }}
                className="group relative"
              >
                <div className="glass-card p-8 text-center relative overflow-hidden border-2 border-transparent hover:border-primary/20 transition-all duration-500">
                  {/* Background gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                  
                  {/* Icon container */}
                  <motion.div
                    className={`w-16 h-16 rounded-2xl ${item.bgColor} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 relative`}
                    whileHover={{ rotate: 5 }}
                  >
                    <item.icon className="text-primary" size={28} />
                    
                    {/* Icon glow effect */}
                    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300`} />
                  </motion.div>
                  
                  <h3 className="font-heading font-bold text-xl mb-3 group-hover:text-primary transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed group-hover:text-foreground transition-colors duration-300">
                    {item.description}
                  </p>
                  
                  {/* Animated border */}
                  <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-primary/20 transition-colors duration-500" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
