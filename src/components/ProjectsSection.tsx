import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProjectDetailModal, { Project } from "./ProjectDetailModal";

const projects: Project[] = [
  {
    title: "E-Commerce Platform",
    description:
      "A modern e-commerce platform built with React and Redux. Features include product filtering, cart management, and secure checkout.",
    fullDescription:
      "A fully-featured e-commerce platform that provides a seamless shopping experience. Users can browse products by categories, filter by price and ratings, add items to cart, and complete purchases through a secure checkout process. The admin panel allows for product management, order tracking, and analytics.",
    tags: ["React", "Redux", "Tailwind CSS", "Stripe"],
    techStack: ["React", "Redux Toolkit", "Tailwind CSS", "Stripe API", "Node.js", "MongoDB"],
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=600&h=400&fit=crop",
    github: "https://github.com",
    demo: "https://example.com",
    challenges: [
      "Implementing real-time inventory management to prevent overselling",
      "Integrating Stripe payment gateway with proper error handling",
      "Optimizing product search and filtering for large catalogs",
    ],
    futureImprovements: [
      "Add wishlist functionality and product recommendations",
      "Implement a review and rating system with image uploads",
      "Add multi-currency support and international shipping",
    ],
  },
  {
    title: "Task Management App",
    description:
      "A collaborative task management application with real-time updates, drag-and-drop functionality, and team workspaces.",
    fullDescription:
      "A powerful task management solution designed for teams. Features include kanban boards with drag-and-drop, real-time collaboration, task assignments, due dates, labels, and project milestones. The app supports multiple workspaces and team member roles.",
    tags: ["Next.js", "TypeScript", "Socket.io", "MongoDB"],
    techStack: ["Next.js", "TypeScript", "Socket.io", "MongoDB", "Prisma", "TailwindCSS"],
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
    github: "https://github.com",
    demo: "https://example.com",
    challenges: [
      "Implementing real-time synchronization across multiple clients",
      "Building a performant drag-and-drop system with proper state management",
      "Handling offline mode and conflict resolution",
    ],
    futureImprovements: [
      "Add Gantt chart view for project timeline visualization",
      "Implement time tracking and reporting features",
      "Add integration with popular tools like Slack and GitHub",
    ],
  },
  {
    title: "Weather Dashboard",
    description:
      "A beautiful weather dashboard with location-based forecasts, interactive maps, and detailed weather analytics.",
    fullDescription:
      "An intuitive weather application that provides comprehensive weather information. Features include current conditions, hourly and 7-day forecasts, interactive radar maps, severe weather alerts, and air quality index. Users can save multiple locations and receive notifications.",
    tags: ["React", "OpenWeather API", "Chart.js", "Geolocation"],
    techStack: ["React", "OpenWeather API", "Chart.js", "Mapbox GL", "PWA", "Geolocation API"],
    image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=600&h=400&fit=crop",
    github: "https://github.com",
    demo: "https://example.com",
    challenges: [
      "Handling API rate limits and implementing efficient caching strategies",
      "Creating responsive charts that work well on all screen sizes",
      "Implementing accurate geolocation with fallback options",
    ],
    futureImprovements: [
      "Add historical weather data and trend analysis",
      "Implement weather-based activity recommendations",
      "Add widget support for mobile home screens",
    ],
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
      <section id="projects" className="py-24 relative">
        <div className="container mx-auto px-6">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-heading text-center">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            
            <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
              Some of my recent work and side projects
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                  className="glass-card overflow-hidden group"
                >
                  {/* Project Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
                    
                    {/* Overlay Links */}
                    <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-background/50 backdrop-blur-sm">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                        aria-label="View GitHub repository"
                      >
                        <Github size={20} />
                      </a>
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                        aria-label="View live demo"
                      >
                        <ExternalLink size={20} />
                      </a>
                    </div>
                  </div>

                  {/* Project Info */}
                  <div className="p-6">
                    <h3 className="font-heading font-semibold text-xl mb-3">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 text-xs rounded bg-secondary text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full border-primary/50 hover:bg-primary/10 flex items-center gap-2"
                      onClick={() => setSelectedProject(project)}
                    >
                      <Eye size={16} />
                      View Details
                    </Button>
                  </div>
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
