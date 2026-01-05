import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Palette, Rocket, Gamepad2, Music, Coffee } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable, scalable, and efficient code",
  },
  {
    icon: Palette,
    title: "UI/UX Focus",
    description: "Creating intuitive and visually appealing interfaces",
  },
  {
    icon: Rocket,
    title: "Performance",
    description: "Optimizing for speed and seamless user experience",
  },
];

const hobbies = [
  { icon: Gamepad2, name: "Gaming" },
  { icon: Music, name: "Music" },
  { icon: Coffee, name: "Coffee" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="section-heading text-center">
            About <span className="gradient-text">Me</span>
          </h2>
          
          <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            Get to know me a little better
          </p>

          <div className="glass-card p-8 md:p-12 mb-12">
            <h3 className="font-heading font-semibold text-xl mb-4 gradient-text">My Programming Journey</h3>
            <p className="text-muted-foreground leading-relaxed text-lg mb-6">
              My journey into programming started with curiosity about how websites work. What began as 
              simple HTML experiments quickly evolved into a passion for building interactive web applications. 
              Over the years, I've honed my skills in frontend development, constantly learning new technologies 
              and best practices to stay ahead in this ever-evolving field.
            </p>
            
            <h3 className="font-heading font-semibold text-xl mb-4 gradient-text">What I Love to Do</h3>
            <p className="text-muted-foreground leading-relaxed text-lg mb-6">
              I'm passionate about transforming ideas into beautiful, functional websites that users love. 
              I enjoy working on projects that challenge me creatively and technically – whether it's building 
              responsive interfaces, implementing smooth animations, or optimizing performance. There's something 
              incredibly satisfying about solving complex problems with elegant code.
            </p>
            
            <h3 className="font-heading font-semibold text-xl mb-4 gradient-text">Beyond Coding</h3>
            <p className="text-muted-foreground leading-relaxed text-lg mb-4">
              When I'm not coding, you'll find me exploring new technologies, contributing to open-source 
              projects, or sharing knowledge with the developer community. I believe in continuous learning 
              and staying updated with the latest trends in web development.
            </p>
            
            <div className="flex flex-wrap items-center gap-4 mt-6">
              <span className="text-muted-foreground">My hobbies:</span>
              {hobbies.map((hobby) => (
                <span
                  key={hobby.name}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-foreground text-sm"
                >
                  <hobby.icon size={16} className="text-primary" />
                  {hobby.name}
                </span>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                className="glass-card p-6 text-center group hover:border-primary/50 transition-colors duration-300"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                  <item.icon className="text-primary" size={24} />
                </div>
                <h3 className="font-heading font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
