import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Calendar, MapPin, Building2 } from "lucide-react";

const experiences = [
  {
    title: "Frontend Developer",
    company: "Pixelora Studio",
    location: "On-site",
    date: "April 2026 - Present",
    isCurrent: true,
    description: "Developing and maintaining responsive, high-performance web applications. Collaborating closely with designers and backend teams to implement modern UI components and deliver seamless user experiences.",
    skills: ["REACT", "TYPESCRIPT", "TAILWIND CSS", "NEXT.JS", "NODE.JS", "EXPRESS.JS", "MONGODB", "WIX"]
  }
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-background">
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
                WORK HISTORY
              </span>
              <div className="absolute -bottom-3 left-0 h-[2px] w-10 bg-primary"></div>
            </div>
            <div className="flex-1 h-[1px] bg-border/30 mx-6"></div>
            <span className="text-muted-foreground text-xs tracking-[0.2em] font-mono uppercase">
              03 / EXPERIENCE
            </span>
          </div>
          
          {/* Header */}
          <div className="mb-14">
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-foreground">
              Work <span className="text-primary">Experience</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              From internships to production systems, a record of real delivery.
            </p>
          </div>

          {/* Timeline Layout */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-3 top-2 bottom-0 w-[2px] bg-primary/20 rounded-full" />

            <div className="space-y-8 md:space-y-12 ml-6 md:ml-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  className="relative group"
                >
                  {/* Timeline Dot */}
                  <div className="absolute -left-[29px] md:-left-[41px] top-8 md:top-10 w-3 h-3 rounded-full bg-primary shadow-[0_0_15px_rgba(var(--primary),0.6)] group-hover:scale-125 transition-transform duration-300" />

                  <div className="rounded-2xl border border-border/30 bg-card/40 backdrop-blur-sm p-6 md:p-8 flex flex-col hover:border-primary/40 transition-colors duration-300 shadow-sm">
                    
                    {/* Header Row */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-3">
                      <h3 className="text-xl md:text-2xl font-bold text-foreground font-heading">
                        {exp.title}
                      </h3>
                      
                      {/* Date & Current Badge */}
                      <div className="flex flex-wrap items-center gap-3">
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary/40 border border-border/20 text-muted-foreground text-xs font-medium">
                          <Calendar size={14} />
                          <span>{exp.date}</span>
                        </div>
                        {exp.isCurrent && (
                          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-wide">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                            CURRENT
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {/* Company & Location Row */}
                    <div className="flex items-center gap-5 text-muted-foreground text-sm font-medium mb-6">
                      <div className="flex items-center gap-1.5 text-foreground/80">
                        <Building2 size={16} className="text-primary/70" />
                        <span>{exp.company}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin size={16} className="text-primary/70" />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-muted-foreground leading-relaxed text-sm md:text-base mb-8 max-w-4xl">
                      {exp.description}
                    </p>

                    {/* Skills Tags */}
                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill) => (
                        <span 
                          key={skill} 
                          className="px-3 py-1.5 text-[10px] md:text-xs font-mono font-medium rounded-lg border border-border/40 bg-secondary/20 text-muted-foreground hover:text-primary hover:border-primary/30 transition-all cursor-default"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
