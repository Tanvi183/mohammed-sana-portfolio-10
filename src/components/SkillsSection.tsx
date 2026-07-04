import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    title: "Frontend",
    subtitle: "UI & INTERACTION",
    lineColor: "bg-blue-500",
    skills: [
      { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
      { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
      { name: "Tailwind", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
      { name: "Bootstrap", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
      { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
    ],
  },
  {
    title: "Backend",
    subtitle: "APIS & SERVER LOGIC",
    lineColor: "bg-green-500",
    skills: [
      { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { name: "Express.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
      { name: "PHP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
      { name: "Laravel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-plain.svg" },
      { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
    ],
  },
  {
    title: "Database",
    subtitle: "STORAGE & DATA",
    lineColor: "bg-blue-400",
    skills: [
      { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
      { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
      { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
      { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
      { name: "Prisma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg" },
    ],
  },
  {
    title: "Tools & DevOps",
    subtitle: "INFRA & WORKFLOW",
    lineColor: "bg-orange-500",
    skills: [
      { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
      { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
      { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
      { name: "Postman", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
      { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
      { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
      { name: "Laragon", icon: "https://laragon.org/img/laragon.png" },
      { name: "Vercel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg" },
      { name: "Netlify", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/netlify/netlify-original.svg" },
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
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-background">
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
                TECH STACK
              </span>
              <div className="absolute -bottom-3 left-0 h-[2px] w-10 bg-primary"></div>
            </div>
            <div className="flex-1 h-[1px] bg-border/30 mx-6"></div>
            <span className="text-muted-foreground text-xs tracking-[0.2em] font-mono uppercase">
              02 / SKILLS
            </span>
          </div>
          
          {/* Header */}
          <div className="mb-14">
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-foreground">
              Tech Stacks
            </h2>
            <p className="text-muted-foreground text-lg">
              Production-grade tools across the full stack, from UI to cloud.
            </p>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: categoryIndex * 0.15 }}
                className="rounded-2xl border border-border/30 bg-card/40 backdrop-blur-sm p-6 sm:p-8"
              >
                {/* Category Header */}
                <div className="mb-8 flex flex-col items-start">
                  <div className="flex items-center gap-3">
                    <div className={`w-1 h-5 rounded-full ${category.lineColor}`}></div>
                    <h3 className="text-xl font-bold font-heading text-foreground">
                      {category.title}
                    </h3>
                  </div>
                  <p className="text-[10px] sm:text-xs uppercase tracking-widest text-muted-foreground mt-2 ml-4">
                    {category.subtitle}
                  </p>
                </div>
                
                {/* Skills Grid */}
                <motion.div 
                  variants={containerVariants}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  className="flex flex-wrap gap-4 sm:gap-6"
                >
                  {category.skills.map((skill) => (
                    <motion.div 
                      key={skill.name}
                      variants={itemVariants}
                      className="flex flex-col items-center gap-3 group cursor-pointer w-[72px]"
                    >
                      <div className="w-16 h-16 rounded-2xl bg-secondary/40 border border-border/20 flex items-center justify-center p-3.5 transition-all duration-300 group-hover:bg-secondary/70 group-hover:border-primary/40 group-hover:-translate-y-1">
                        <img 
                          src={skill.icon} 
                          alt={skill.name} 
                          className={`w-full h-full object-contain opacity-80 group-hover:opacity-100 transition-opacity duration-300 ${['GitHub', 'Next.js', 'Express.js', 'Prisma'].includes(skill.name) ? 'dark:invert' : ''}`} 
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            e.currentTarget.nextElementSibling.style.display = 'flex';
                          }}
                        />
                        {/* Fallback initials if image fails to load */}
                        <div className="w-full h-full bg-transparent items-center justify-center text-foreground font-bold text-sm hidden">
                          {skill.name.substring(0, 2).toUpperCase()}
                        </div>
                      </div>
                      <span className="text-[11px] sm:text-xs text-muted-foreground font-medium text-center group-hover:text-primary transition-colors duration-300">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
