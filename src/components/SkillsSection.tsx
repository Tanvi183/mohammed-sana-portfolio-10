import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code, Server, Wrench, Sparkles } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: Code,
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
    skills: [
      { 
        name: "React", 
        level: 90,
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
      },
      { 
        name: "JavaScript", 
        level: 95,
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
      },
      { 
        name: "HTML5", 
        level: 95,
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg"
      },
      { 
        name: "CSS3", 
        level: 95,
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg"
      },
      { 
        name: "Tailwind CSS", 
        level: 90,
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg"
      },
      { 
        name: "Next.js", 
        level: 75,
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg"
      },
      { 
        name: "Vue.js", 
        level: 70,
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg"
      },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-500/10",
    borderColor: "border-green-500/20",
    skills: [
      { 
        name: "Node.js", 
        level: 70,
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
      },
      { 
        name: "MongoDB", 
        level: 65,
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg"
      },
      { 
        name: "Express.js", 
        level: 70,
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg"
      },
      { 
        name: "Firebase", 
        level: 65,
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg"
      },
      { 
        name: "PHP", 
        level: 85,
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg"
      },
      { 
        name: "Laravel", 
        level: 80,
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-plain.svg"
      },
      { 
        name: "MySQL", 
        level: 85,
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg"
      },
    ],
  },
  {
    title: "Tools & Others",
    icon: Wrench,
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/20",
    skills: [
      { 
        name: "Git", 
        level: 90,
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg"
      },
      { 
        name: "GitHub", 
        level: 90,
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
      },
      { 
        name: "Figma", 
        level: 75,
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg"
      },
      { 
        name: "VS Code", 
        level: 95,
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg"
      },
      { 
        name: "Laragon", 
        level: 80,
        icon: "https://laragon.org/img/laragon.png"
      },
    ],
  },
];

const SkillsSection = () => {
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
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-green-500/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto"
        >
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
            >
              <Sparkles className="text-primary" size={16} />
              <span className="text-primary font-medium text-sm">Technical Expertise</span>
            </motion.div>
            
            <motion.h2 
              className="section-heading"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              My <span className="gradient-text">Skills</span>
            </motion.h2>
            
            <motion.p 
              className="text-muted-foreground max-w-2xl mx-auto text-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Technologies and tools I work with to bring ideas to life
            </motion.p>
          </div>

          <div className="space-y-12">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + categoryIndex * 0.15 }}
                className="relative"
              >
                {/* Category card with enhanced design */}
                <div className={`glass-card p-8 relative overflow-hidden ${category.borderColor} border-2`}>
                  {/* Background gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-5`} />
                  
                  {/* Animated background pattern */}
                  <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
                    <div className={`w-full h-full bg-gradient-to-br ${category.color} rounded-full blur-2xl`} />
                  </div>
                  
                  {/* Category header */}
                  <div className="relative z-10 mb-8">
                    <div className="flex items-center gap-4 mb-2">
                      <motion.div
                        className={`w-12 h-12 rounded-xl ${category.bgColor} flex items-center justify-center`}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ duration: 0.3 }}
                      >
                        <category.icon className="text-primary" size={24} />
                      </motion.div>
                      <div>
                        <h3 className="font-heading font-bold text-2xl gradient-text">
                          {category.title}
                        </h3>
                        <p className="text-muted-foreground text-sm">
                          {category.skills.length} technologies
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Skills grid */}
                  <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 relative z-10"
                  >
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div 
                        key={skill.name} 
                        variants={itemVariants}
                        whileHover={{ 
                          scale: 1.05, 
                          y: -5,
                          boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
                        }}
                        className="group relative"
                      >
                        <div className="bg-background/80 backdrop-blur-sm border border-border/50 rounded-xl p-4 hover:border-primary/30 transition-all duration-300 relative overflow-hidden">
                          {/* Skill card background effect */}
                          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          
                          <div className="relative z-10">
                            {/* Icon and name */}
                            <div className="flex items-center gap-3 mb-3">
                              <motion.div 
                                className="w-10 h-10 flex items-center justify-center bg-secondary/50 rounded-lg group-hover:bg-primary/10 transition-colors duration-300"
                                whileHover={{ rotate: 10 }}
                              >
                                <img
                                  src={skill.icon}
                                  alt={skill.name}
                                  className="w-6 h-6 object-contain group-hover:scale-110 transition-transform duration-300"
                                  onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                    e.currentTarget.nextElementSibling.style.display = 'flex';
                                  }}
                                />
                                <div 
                                  className="w-6 h-6 rounded-full bg-primary/20 items-center justify-center text-primary font-bold text-xs hidden"
                                >
                                  {skill.name.charAt(0)}
                                </div>
                              </motion.div>
                              <div className="flex-1 min-w-0">
                                <h4 className="font-semibold text-foreground text-sm truncate group-hover:text-primary transition-colors duration-300">
                                  {skill.name}
                                </h4>
                                <p className="text-xs text-muted-foreground">
                                  {skill.level}% proficiency
                                </p>
                              </div>
                            </div>
                            
                            {/* Progress bar */}
                            <div className="space-y-2">
                              <div className="h-2 bg-secondary/50 rounded-full overflow-hidden">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                                  transition={{ 
                                    duration: 1.5, 
                                    delay: 0.8 + categoryIndex * 0.2 + skillIndex * 0.1,
                                    ease: "easeOut"
                                  }}
                                  className={`h-full bg-gradient-to-r ${category.color} rounded-full relative`}
                                >
                                  {/* Animated shine effect */}
                                  <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                                    animate={{ x: ["-100%", "100%"] }}
                                    transition={{
                                      duration: 2,
                                      delay: 1.5 + categoryIndex * 0.2 + skillIndex * 0.1,
                                      ease: "easeInOut"
                                    }}
                                  />
                                </motion.div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
