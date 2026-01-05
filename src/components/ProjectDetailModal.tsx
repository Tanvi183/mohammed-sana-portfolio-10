import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Github, Lightbulb, AlertTriangle, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface Project {
  title: string;
  description: string;
  fullDescription: string;
  tags: string[];
  image: string;
  github: string;
  demo: string;
  techStack: string[];
  challenges: string[];
  futureImprovements: string[];
}

interface ProjectDetailModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProjectDetailModal = ({ project, isOpen, onClose }: ProjectDetailModalProps) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-4 md:inset-10 lg:inset-20 z-50 overflow-y-auto"
          >
            <div className="glass-card p-6 md:p-8 lg:p-10 min-h-full">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-full bg-secondary hover:bg-secondary/80 transition-colors"
                aria-label="Close modal"
              >
                <X size={24} />
              </button>

              {/* Project Image */}
              <div className="relative h-48 md:h-64 lg:h-80 rounded-lg overflow-hidden mb-8">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
              </div>

              {/* Project Title */}
              <h2 className="font-heading font-bold text-2xl md:text-3xl lg:text-4xl mb-4">
                {project.title}
              </h2>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 mb-8">
                <Button
                  className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full flex items-center gap-2"
                  asChild
                >
                  <a href={project.demo} target="_blank" rel="noopener noreferrer">
                    <ExternalLink size={18} />
                    Live Demo
                  </a>
                </Button>
                <Button
                  variant="outline"
                  className="border-primary/50 hover:bg-primary/10 rounded-full flex items-center gap-2"
                  asChild
                >
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Github size={18} />
                    View Code
                  </a>
                </Button>
              </div>

              {/* Tech Stack */}
              <div className="mb-8">
                <h3 className="font-heading font-semibold text-lg mb-3 flex items-center gap-2">
                  <Rocket className="text-primary" size={20} />
                  Technology Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 text-sm rounded-full bg-primary/10 text-primary font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h3 className="font-heading font-semibold text-lg mb-3">Description</h3>
                <p className="text-muted-foreground leading-relaxed">{project.fullDescription}</p>
              </div>

              {/* Challenges */}
              <div className="mb-8">
                <h3 className="font-heading font-semibold text-lg mb-3 flex items-center gap-2">
                  <AlertTriangle className="text-yellow-500" size={20} />
                  Challenges Faced
                </h3>
                <ul className="space-y-2">
                  {project.challenges.map((challenge, index) => (
                    <li key={index} className="text-muted-foreground flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Future Improvements */}
              <div className="mb-8">
                <h3 className="font-heading font-semibold text-lg mb-3 flex items-center gap-2">
                  <Lightbulb className="text-primary" size={20} />
                  Future Improvements
                </h3>
                <ul className="space-y-2">
                  {project.futureImprovements.map((improvement, index) => (
                    <li key={index} className="text-muted-foreground flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>{improvement}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tags */}
              <div className="pt-6 border-t border-border">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs rounded bg-secondary text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProjectDetailModal;
