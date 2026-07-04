import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Palette, Rocket, Newspaper, Music, Coffee, ChefHat } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable, scalable, and efficient code",
    bgColor: "bg-blue-500/10",
  },
  {
    icon: Palette,
    title: "UI/UX Focus",
    description: "Creating intuitive and visually appealing interfaces",
    bgColor: "bg-purple-500/10",
  },
  {
    icon: Rocket,
    title: "Performance",
    description: "Optimizing for speed and seamless user experience",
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

  const aboutCards = [
    {
      title: "My Journey",
      subtitle: "BACKGROUND",
      lineColor: "bg-blue-500",
      content: (
        <p>
          My journey into programming started with curiosity about how websites work. What began as 
          simple HTML experiments quickly evolved into a passion for building interactive web applications. 
          Over the years, I've honed my skills in frontend development, constantly learning new technologies 
          and best practices to stay ahead in this ever-evolving field.
        </p>
      )
    },
    {
      title: "What I Love to Do",
      subtitle: "PASSION & DRIVE",
      lineColor: "bg-purple-500",
      content: (
        <p>
          I'm passionate about transforming ideas into beautiful, functional websites that users love. 
          I enjoy working on projects that challenge me creatively and technically – whether it's building 
          responsive interfaces, implementing smooth animations, or optimizing performance. There's something 
          incredibly satisfying about solving complex problems with elegant code.
        </p>
      )
    },
    {
      title: "Beyond Coding",
      subtitle: "HOBBIES & INTERESTS",
      lineColor: "bg-green-500",
      content: (
        <div>
          <p className="mb-6">
            When I'm not coding, you'll find me exploring new technologies, contributing to open-source 
            projects, or sharing knowledge with the developer community. I believe in continuous learning 
            and staying updated with the latest trends in web development.
          </p>
          <div className="flex flex-wrap gap-3">
            {hobbies.map((hobby) => (
              <div key={hobby.name} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/40 border border-border/20 text-sm hover:border-primary/40 hover:bg-secondary/60 transition-all cursor-default">
                <hobby.icon size={16} className={hobby.color} />
                <span className="text-foreground font-medium">{hobby.name}</span>
              </div>
            ))}
          </div>
        </div>
      )
    },
    {
      title: "Core Focus",
      subtitle: "WHAT I DELIVER",
      lineColor: "bg-orange-500",
      content: (
        <div className="flex flex-col gap-3">
          {highlights.map((item) => (
            <div key={item.title} className="flex items-start gap-4 p-4 rounded-xl bg-secondary/20 border border-border/10 hover:border-primary/30 transition-colors duration-300">
              <div className={`w-10 h-10 rounded-lg ${item.bgColor} flex items-center justify-center shrink-0`}>
                 <item.icon className="text-primary" size={20} />
              </div>
              <div>
                <h4 className="font-bold text-foreground text-sm mb-1">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      )
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-background">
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
                WHO I AM
              </span>
              <div className="absolute -bottom-3 left-0 h-[2px] w-10 bg-primary"></div>
            </div>
            <div className="flex-1 h-[1px] bg-border/30 mx-6"></div>
            <span className="text-muted-foreground text-xs tracking-[0.2em] font-mono uppercase">
              01 / ABOUT
            </span>
          </div>
          
          {/* Header */}
          <div className="mb-14">
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-foreground">
              About Me
            </h2>
            <p className="text-muted-foreground text-lg">
              Passionate developer crafting digital experiences with creativity and precision.
            </p>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {aboutCards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="rounded-2xl border border-border/30 bg-card/40 backdrop-blur-sm p-6 sm:p-8 flex flex-col h-full"
              >
                {/* Category Header */}
                <div className="mb-8 flex flex-col items-start">
                  <div className="flex items-center gap-3">
                    <div className={`w-1 h-5 rounded-full ${card.lineColor}`}></div>
                    <h3 className="text-xl font-bold font-heading text-foreground">
                      {card.title}
                    </h3>
                  </div>
                  <p className="text-[10px] sm:text-xs uppercase tracking-widest text-muted-foreground mt-2 ml-4">
                    {card.subtitle}
                  </p>
                </div>
                
                {/* Content */}
                <div className="text-muted-foreground leading-relaxed text-sm sm:text-base flex-1">
                  {card.content}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
