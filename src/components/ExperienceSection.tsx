import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar, Building } from "lucide-react";

const experiences = [
  {
    title: "Frontend Developer",
    company: "Your Company Name",
    location: "City, Country",
    duration: "2023 - Present",
    type: "Full-time",
    responsibilities: [
      "Developed and maintained responsive web applications using React and TypeScript",
      "Collaborated with designers to implement pixel-perfect UI components",
      "Optimized application performance and improved loading times by 40%",
      "Mentored junior developers and conducted code reviews",
    ],
  },
  {
    title: "Junior Web Developer",
    company: "Previous Company",
    location: "City, Country",
    duration: "2022 - 2023",
    type: "Full-time",
    responsibilities: [
      "Built interactive web pages using HTML, CSS, and JavaScript",
      "Integrated REST APIs and managed application state",
      "Participated in agile development processes and sprint planning",
    ],
  },
  {
    title: "Web Development Intern",
    company: "Startup Name",
    location: "Remote",
    duration: "2021 - 2022",
    type: "Internship",
    responsibilities: [
      "Learned modern web development practices and frameworks",
      "Contributed to frontend features for client projects",
      "Gained hands-on experience with version control and team collaboration",
    ],
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="section-heading text-center">
            Work <span className="gradient-text">Experience</span>
          </h2>
          
          <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            My professional journey so far
          </p>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border hidden md:block" />

            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.title + exp.company}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="relative pl-0 md:pl-20"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-6 top-6 w-5 h-5 rounded-full bg-primary border-4 border-background hidden md:flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary-foreground" />
                  </div>

                  <div className="glass-card p-6 md:p-8">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <Briefcase className="text-primary" size={24} />
                          <h3 className="font-heading font-semibold text-xl">{exp.title}</h3>
                        </div>
                        <div className="flex items-center gap-2 text-foreground font-medium">
                          <Building size={16} className="text-muted-foreground" />
                          <span>{exp.company}</span>
                          <span className="px-2 py-0.5 text-xs rounded-full bg-primary/10 text-primary">
                            {exp.type}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar size={14} />
                        <span>{exp.duration}</span>
                      </div>
                    </div>
                    
                    <ul className="space-y-2">
                      {exp.responsibilities.map((responsibility, idx) => (
                        <li key={idx} className="text-muted-foreground flex items-start gap-2">
                          <span className="text-primary mt-1.5">•</span>
                          <span>{responsibility}</span>
                        </li>
                      ))}
                    </ul>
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
