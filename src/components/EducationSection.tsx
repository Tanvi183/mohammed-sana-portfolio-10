import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Award, Calendar, Building2, ExternalLink, MapPin, Eye } from "lucide-react";

const educationData = [
  {
    title: "Diploma in Computer Technology",
    institution: "Feni Polytechnic Institute",
    location: "Feni, Bangladesh",
    date: "2016 - 2021",
    gpa: "CGPA 3.59 out of 4.00",
    status: "Completed",
    description: "Focused on software engineering, web development, and computer science fundamentals. Participated in various coding competitions and hackathons, building a strong foundation in problem-solving and algorithms.",
    skills: ["SOFTWARE ENGINEERING", "WEB DEVELOPMENT", "COMPUTER SCIENCE"],
    watermark: "DIP"
  }
];

const certificationsData = [
  {
    title: "Complete Web Development Course",
    institution: "Programming Hero",
    date: "2025",
    description: "Full-stack developer skilled in the MERN stack, REST APIs, and secure authentication. I build and deploy production-ready applications using industry-standard workflows and...",
    skills: ["MERN Stack", "REST API", "Next.js", "MongoDB", "Node.js"],
    link: "#"
  }
];

const EducationSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-24 relative overflow-hidden bg-background">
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
                BACKGROUND
              </span>
              <div className="absolute -bottom-3 left-0 h-[2px] w-10 bg-primary"></div>
            </div>
            <div className="flex-1 h-[1px] bg-border/30 mx-6"></div>
            <span className="text-muted-foreground text-xs tracking-[0.2em] font-mono uppercase">
              05 / EDUCATION
            </span>
          </div>
          
          {/* Header */}
          <div className="mb-14">
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-foreground">
              Education <span className="text-primary">& Certifications</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Academic foundation paired with industry-recognized credentials.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
            
            {/* Education Column */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-secondary/40 border border-border/30">
                  <GraduationCap className="text-primary" size={20} />
                </div>
                <h3 className="text-xl font-bold text-foreground">Education</h3>
                <span className="text-muted-foreground text-sm">({educationData.length})</span>
              </div>
              
              <div className="space-y-6">
                {educationData.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group relative p-6 md:p-8 rounded-2xl border border-border/30 bg-card/20 backdrop-blur-sm hover:border-primary/30 transition-all duration-300 overflow-hidden shadow-sm"
                  >
                    {/* Watermark */}
                    <div className="absolute right-4 bottom-4 text-6xl md:text-8xl font-black text-foreground/[0.03] z-0 select-none group-hover:scale-110 transition-transform duration-500">
                      {item.watermark}
                    </div>

                    <div className="relative z-10 flex flex-col h-full">
                      {/* Card Header */}
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-start gap-4">
                          <div className="p-2.5 rounded-xl bg-secondary/40 border border-border/30 shrink-0">
                            <GraduationCap className="text-primary" size={24} />
                          </div>
                          <div>
                            <h4 className="text-lg md:text-xl font-bold text-foreground mb-1 leading-tight">{item.title}</h4>
                            <div className="flex flex-wrap items-center gap-4 text-muted-foreground text-sm">
                              <div className="flex items-center gap-2">
                                <Building2 size={14} />
                                <span>{item.institution}</span>
                              </div>
                              {item.location && (
                                <div className="flex items-center gap-2">
                                  <MapPin size={14} />
                                  <span>{item.location}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-secondary/40 border border-border/30 text-[10px] md:text-xs font-medium text-foreground/80 shrink-0">
                          {item.status}
                        </span>
                      </div>

                      {/* Date & CGPA */}
                      <div className="flex flex-wrap items-center gap-4 text-muted-foreground text-xs mb-4">
                        <div className="flex items-center gap-2">
                          <Calendar size={14} />
                          <span>{item.date}</span>
                        </div>
                        {item.gpa && (
                          <div className="flex items-center text-primary font-semibold">
                            <span>{item.gpa}</span>
                          </div>
                        )}
                      </div>

                      {/* Description */}
                      <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                        {item.description}
                      </p>

                      {/* Skills */}
                      <div className="flex flex-wrap gap-2 mb-8">
                        {item.skills.map((skill) => (
                          <span 
                            key={skill} 
                            className="px-3 py-1 text-[10px] md:text-xs font-mono font-medium rounded-lg border border-border/40 bg-secondary/20 text-muted-foreground"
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

            {/* Certifications Column */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-secondary/40 border border-border/30">
                  <Award className="text-primary" size={20} />
                </div>
                <h3 className="text-xl font-bold text-foreground">Certifications</h3>
                <span className="text-muted-foreground text-sm">({certificationsData.length})</span>
              </div>
              
              <div className="space-y-6">
                {certificationsData.length === 0 ? (
                  <div className="p-8 rounded-2xl border border-dashed border-border/30 bg-card/10 flex flex-col items-center justify-center text-center h-[300px]">
                    <Award className="text-muted-foreground/30 mb-4" size={40} />
                    <p className="text-muted-foreground text-sm max-w-[200px]">Certifications and credentials will be displayed here.</p>
                  </div>
                ) : (
                  certificationsData.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="group relative p-6 md:p-8 rounded-2xl border border-border/30 bg-card/20 backdrop-blur-sm hover:border-primary/30 transition-all duration-300 shadow-sm flex flex-col h-full"
                    >
                      {/* Card Header */}
                      <div className="flex justify-between items-start mb-6">
                        <div className="flex items-start gap-4">
                          <div className="p-2.5 rounded-xl bg-secondary/40 border border-border/30 shrink-0">
                            <Award className="text-primary" size={24} />
                          </div>
                          <div>
                            <h4 className="text-lg md:text-xl font-bold text-foreground mb-1 leading-tight">{item.title}</h4>
                            <div className="flex items-center gap-2 text-muted-foreground text-sm">
                              <Building2 size={14} />
                              <span>{item.institution}</span>
                            </div>
                          </div>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-secondary/40 border border-border/30 text-[10px] md:text-xs font-medium text-foreground/80 shrink-0">
                          {item.date}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-grow border-b border-border/20 pb-6">
                        {item.description}
                      </p>

                      {/* Skills */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {item.skills.map((skill) => (
                          <span 
                            key={skill} 
                            className={`px-3 py-1 text-[10px] md:text-xs font-mono font-medium rounded-lg border border-border/40 text-muted-foreground ${skill === '+2' ? 'border-dashed bg-transparent' : 'bg-secondary/20'}`}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      {/* Footer Link */}
                      <div className="mt-auto flex justify-between items-center pt-2">
                        <a href={item.link} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-secondary/40 border border-border/30 text-primary/80 hover:text-primary hover:bg-secondary/60 text-xs font-medium transition-all">
                          <ExternalLink size={14} />
                          <span>View Credential</span>
                        </a>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EducationSection;
