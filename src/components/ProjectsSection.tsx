import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, Eye } from "lucide-react";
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

  return (
    <>
      <section id="projects" className="py-24 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-20" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <motion.h2 
              className="section-heading text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Featured <span className="gradient-text">Projects</span>
            </motion.h2>
            
            <motion.p 
              className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Some of my recent work and side projects
            </motion.p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{ 
                    duration: 0.6, 
                    delay: 0.1 + index * 0.15,
                    type: "spring",
                    stiffness: 100
                  }}
                  whileHover={{ 
                    y: -10, 
                    scale: 1.02,
                    transition: { duration: 0.3 }
                  }}
                  className="glass-card overflow-hidden group relative"
                >
                  {/* Animated background gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Project Image */}
                  <div className="relative h-48 overflow-hidden">
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                    
                    {/* Floating action buttons */}
                    <motion.div 
                      className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-background/20 backdrop-blur-sm"
                      initial={{ scale: 0.8 }}
                      whileHover={{ scale: 1 }}
                    >
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-full bg-background/90 hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-lg"
                        aria-label="View GitHub repository"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Github size={20} />
                      </motion.a>
                      <motion.a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-full bg-background/90 hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-lg"
                        aria-label="View live demo"
                        whileHover={{ scale: 1.1, rotate: -5 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <ExternalLink size={20} />
                      </motion.a>
                    </motion.div>

                    {/* Animated corner accent */}
                    <div className="absolute top-4 right-4 w-8 h-8 bg-primary/20 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-150" />
                  </div>

                  {/* Project Info */}
                  <div className="p-6 relative z-10">
                    <motion.h3 
                      className="font-heading font-semibold text-xl mb-3 group-hover:text-primary transition-colors duration-300"
                      layoutId={`title-${project.title}`}
                    >
                      {project.title}
                    </motion.h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>
                    
                    {/* Animated tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.slice(0, 3).map((tag, tagIndex) => (
                        <motion.span
                          key={tag}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={isInView ? { opacity: 1, scale: 1 } : {}}
                          transition={{ delay: 0.3 + index * 0.1 + tagIndex * 0.05 }}
                          className="px-3 py-1 text-xs rounded-full bg-secondary/50 text-foreground font-medium hover:bg-primary/20 hover:text-primary transition-all duration-300"
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>
                    
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full border-primary/50 hover:bg-primary/10 hover:border-primary hover:shadow-lg flex items-center gap-2 transition-all duration-300"
                        onClick={() => setSelectedProject(project)}
                      >
                        <Eye size={16} />
                        View Details
                        <motion.div
                          className="ml-auto"
                          animate={{ x: [0, 4, 0] }}
                          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                        >
                          →
                        </motion.div>
                      </Button>
                    </motion.div>
                  </div>

                  {/* Subtle border animation */}
                  <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-all duration-500" />
                </motion.div>
              ))}
            </div>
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
