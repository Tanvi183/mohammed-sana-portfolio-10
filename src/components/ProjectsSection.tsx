import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, Eye, Sparkles, Code, Zap, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProjectDetailModal, { Project } from "./ProjectDetailModal";
import learnSphereImage from "@/assets/learnSharp.png";
import localChefBazaarImage from "@/assets/localShapBaazar.png";
import appHubioImage from "@/assets/apphubio.png";

const projects: Project[] = [
  {
    title: "Learnsphere",
    description:
      "An online learning platform built with React. It allows users to browse courses by category, view course details, and enroll in courses with a modern, responsive interface.",
    fullDescription:
      "Learnsphere is a comprehensive online learning platform that provides a seamless educational experience. Users can explore courses through an intuitive interface, filter by categories, view detailed course information including instructor profiles and pricing, and enroll with confirmation modals. The platform features an admin panel for course management and delivers a smooth user experience with interactive animations.",
    tags: ["React", "TailwindCSS", "Firebase", "DaisyUI"],
    techStack: [
      "React", 
      "TailwindCSS", 
      "DaisyUI", 
      "React Router", 
      "React Icons", 
      "Lucide React", 
      "Framer Motion", 
      "React Spring", 
      "SweetAlert2", 
      "React Hot Toast", 
      "React Toastify", 
      "Swiper", 
      "Firebase", 
      "Axios"
    ],
    image: learnSphereImage,
    github: "https://github.com/Tanvi183/A10-LearnSphere-client",
    demo: "https://a10-learnsphere.web.app",
    challenges: [
      "Implementing smooth course filtering and search functionality",
      "Creating responsive design that works across all device sizes",
      "Integrating Firebase authentication with proper error handling",
      "Building interactive UI components with smooth animations",
    ],
    futureImprovements: [
      "Add video streaming capabilities for course content",
      "Implement progress tracking and completion certificates",
      "Add discussion forums and student-instructor communication",
      "Integrate payment gateway for premium courses",
    ],
  },
  {
    title: "LocalChefBazaar",
    description:
      "A modern full-stack web platform that connects local home chefs with customers who want fresh, healthy, and affordable home-cooked meals with real-time order tracking.",
    fullDescription:
      "LocalChefBazaar is a comprehensive MERN stack food marketplace that empowers home chefs to earn from their kitchen while allowing customers to easily browse, order, and track meals in real time. The platform features role-based authentication with three user types: customers, chefs, and admins. It includes secure payment processing via Stripe, real-time order management, review systems, and comprehensive dashboards for all user roles.",
    tags: ["MERN Stack", "Stripe", "Firebase", "JWT"],
    techStack: [
      "React",
      "Node.js", 
      "Express.js", 
      "MongoDB", 
      "React Router", 
      "Axios", 
      "React Hook Form", 
      "Firebase Authentication", 
      "Framer Motion", 
      "Recharts", 
      "Stripe", 
      "TailwindCSS", 
      "JWT", 
      "CORS"
    ],
    image: localChefBazaarImage,
    github: "https://github.com/Tanvi183/local-chef-bazaar-client",
    demo: "https://local-chef-bazaar-3f85a.web.app",
    challenges: [
      "Implementing role-based authentication and authorization with JWT",
      "Building secure payment processing with Stripe integration",
      "Creating real-time order tracking and status updates",
      "Designing scalable database schema for multi-role platform",
      "Implementing comprehensive admin dashboard with statistics",
    ],
    futureImprovements: [
      "Add real-time chat between customers and chefs",
      "Implement GPS-based delivery tracking",
      "Add meal recommendation system based on user preferences",
      "Integrate push notifications for order updates",
      "Add multi-language support for broader accessibility",
    ],
  },
  {
    title: "AppHub.io",
    description:
      "A responsive web platform built with React and modern UI stack. It provides users with interactive data displays, sleek UI, and dynamic navigation powered by component-driven architecture.",
    fullDescription:
      "AppHub.io is a comprehensive web platform that showcases modern React development practices with a focus on user experience and performance. The platform features interactive data visualizations, responsive design, and smooth navigation. Built with a component-driven architecture, it demonstrates proficiency in modern frontend technologies and UI/UX design principles.",
    tags: ["React", "TailwindCSS", "DaisyUI", "Recharts"],
    techStack: [
      "React",
      "TailwindCSS", 
      "DaisyUI", 
      "React Router", 
      "React Icons", 
      "React Toastify", 
      "Recharts"
    ],
    image: appHubioImage,
    github: "https://github.com/Tanvi183/AppHub.io",
    demo: "https://apphubio.netlify.app",
    challenges: [
      "Creating responsive design that works seamlessly across all devices",
      "Implementing interactive data visualizations with Recharts",
      "Building reusable component architecture for scalability",
      "Optimizing performance for fast loading and smooth interactions",
    ],
    futureImprovements: [
      "Add user authentication and personalized dashboards",
      "Implement real-time data updates and live charts",
      "Add dark/light theme toggle functionality",
      "Integrate API for dynamic data fetching",
      "Add progressive web app (PWA) capabilities",
    ],
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      }
    },
  };

  return (
    <>
      <section id="projects" className="py-24 relative overflow-hidden">
        {/* Enhanced background decorations */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
        
        {/* Animated background orbs */}
        <motion.div 
          className="absolute top-20 left-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div 
          className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />
        <motion.div 
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-500/5 rounded-full blur-3xl"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        
        {/* Floating particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-primary/20 rounded-full"
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + (i % 3) * 20}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          />
        ))}
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            {/* Enhanced header section */}
            <div className="text-center mb-20">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 mb-8"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles className="text-primary" size={20} />
                </motion.div>
                <span className="text-primary font-semibold text-sm tracking-wide">Featured Work</span>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Star className="text-secondary" size={16} />
                </motion.div>
              </motion.div>
              
              <motion.h2 
                className="section-heading text-center"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                Featured <span className="gradient-text relative">
                  Projects
                  <motion.div
                    className="absolute -inset-2 bg-gradient-to-r from-primary/20 to-secondary/20 blur-lg rounded-lg"
                    animate={{
                      opacity: [0, 0.5, 0],
                      scale: [0.8, 1.2, 0.8],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </span>
              </motion.h2>
              
              <motion.p 
                className="text-muted-foreground max-w-3xl mx-auto text-lg leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Explore my latest projects showcasing modern web development, 
                innovative solutions, and cutting-edge technologies
              </motion.p>
            </div>

            {/* Enhanced projects grid */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {projects.map((project, index) => (
                <motion.div
                  key={project.title}
                  variants={itemVariants}
                  onHoverStart={() => setHoveredProject(index)}
                  onHoverEnd={() => setHoveredProject(null)}
                  className="group relative"
                >
                  {/* Enhanced project card */}
                  <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-sm border border-border/50 hover:border-primary/30 transition-all duration-500">
                    {/* Card background effects */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    {/* Animated corner accent */}
                    <motion.div
                      className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/20 to-transparent rounded-bl-full"
                      animate={{
                        scale: hoveredProject === index ? [1, 1.5, 1] : 1,
                        opacity: hoveredProject === index ? [0.2, 0.6, 0.2] : 0.2,
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    
                    {/* Project image with enhanced effects */}
                    <div className="relative h-56 overflow-hidden">
                      <motion.img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                      />
                      
                      {/* Image overlay gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                      
                      {/* Floating action buttons with enhanced animations */}
                      <motion.div 
                        className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-background/10 backdrop-blur-sm"
                        initial={{ scale: 0.8 }}
                        whileHover={{ scale: 1 }}
                      >
                        <motion.a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-4 rounded-full bg-background/90 hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-xl"
                          aria-label="View GitHub repository"
                          whileHover={{ 
                            scale: 1.2, 
                            rotate: 10,
                            boxShadow: "0 10px 30px rgba(0,0,0,0.3)"
                          }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Github size={24} />
                        </motion.a>
                        <motion.a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-4 rounded-full bg-background/90 hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-xl"
                          aria-label="View live demo"
                          whileHover={{ 
                            scale: 1.2, 
                            rotate: -10,
                            boxShadow: "0 10px 30px rgba(0,0,0,0.3)"
                          }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <ExternalLink size={24} />
                        </motion.a>
                      </motion.div>

                      {/* Project number badge */}
                      <motion.div
                        className="absolute top-4 left-4 w-12 h-12 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center text-primary-foreground font-bold text-lg shadow-lg"
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.5 + index * 0.1, type: "spring", stiffness: 200 }}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </motion.div>
                    </div>

                    {/* Enhanced project info */}
                    <div className="p-8 relative z-10">
                      <motion.h3 
                        className="font-heading font-bold text-2xl mb-4 group-hover:text-primary transition-colors duration-300"
                        layoutId={`title-${project.title}`}
                      >
                        {project.title}
                      </motion.h3>
                      
                      <p className="text-muted-foreground mb-6 line-clamp-3 leading-relaxed">
                        {project.description}
                      </p>
                      
                      {/* Enhanced technology tags */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tags.slice(0, 3).map((tag, tagIndex) => (
                          <motion.span
                            key={tag}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: 0.6 + index * 0.1 + tagIndex * 0.05 }}
                            whileHover={{ scale: 1.1, y: -2 }}
                            className="px-3 py-1.5 text-xs font-semibold rounded-full bg-gradient-to-r from-secondary/50 to-secondary/30 text-foreground hover:from-primary/20 hover:to-primary/10 hover:text-primary transition-all duration-300 cursor-pointer"
                          >
                            {tag}
                          </motion.span>
                        ))}
                      </div>
                      
                      {/* Enhanced view details button */}
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full border-primary/50 hover:bg-primary/10 hover:border-primary hover:shadow-lg hover:shadow-primary/25 flex items-center gap-3 transition-all duration-300 group/btn"
                          onClick={() => setSelectedProject(project)}
                        >
                          <Eye size={18} />
                          <span>View Details</span>
                          <motion.div
                            className="ml-auto"
                            animate={{ x: [0, 5, 0] }}
                            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                          >
                            <Zap size={16} className="group-hover/btn:text-primary transition-colors duration-300" />
                          </motion.div>
                        </Button>
                      </motion.div>
                    </div>

                    {/* Animated border glow */}
                    <motion.div
                      className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-primary/30 transition-all duration-500"
                      animate={{
                        boxShadow: hoveredProject === index 
                          ? ["0 0 0 rgba(var(--primary), 0)", "0 0 30px rgba(var(--primary), 0.3)", "0 0 0 rgba(var(--primary), 0)"]
                          : "0 0 0 rgba(var(--primary), 0)",
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <ProjectDetailModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
};

export default ProjectsSection;
