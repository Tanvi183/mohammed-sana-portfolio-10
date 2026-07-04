import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Github, ChevronLeft, ChevronRight, Eye } from "lucide-react";
import { useState, useEffect } from "react";

export interface Project {
  title: string;
  description: string;
  fullDescription: string;
  tags: string[];
  image: string;
  images?: string[];
  github: string;
  demo: string;
  demoCredentials?: {
    email?: string;
    password?: string;
  };
  techStack: string[];
  features: string[];
  challenges?: string[];
  futureImprovements?: string[];
}

interface ProjectDetailModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProjectDetailModal = ({ project, isOpen, onClose }: ProjectDetailModalProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const imagesList = project ? (project.images && project.images.length > 0 ? project.images : [project.image]) : [];

  useEffect(() => {
    if (isOpen) {
      setCurrentImageIndex(0);
    }
  }, [isOpen, project]);

  useEffect(() => {
    if (!isOpen || imagesList.length <= 1) return;

    const intervalId = setInterval(() => {
      setCurrentImageIndex((prev) => (prev === imagesList.length - 1 ? 0 : prev + 1));
    }, 3000);

    return () => clearInterval(intervalId);
  }, [isOpen, imagesList.length]);

  if (!project) return null;

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === imagesList.length - 1 ? 0 : prev + 1));
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? imagesList.length - 1 : prev - 1));
  };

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
            className="fixed inset-0 bg-background/90 backdrop-blur-md z-50 flex items-center justify-center p-4 md:p-8"
          >
            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] bg-[#0A0A0F] rounded-2xl overflow-y-auto flex flex-col border border-border/20 shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-black/50 hover:bg-black/80 text-white transition-colors z-20 backdrop-blur-sm border border-white/10"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>

              {/* Top: Image Section (Slider) */}
              <div className="relative w-full h-[40vh] md:h-[50vh] shrink-0 bg-secondary/20 group">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImageIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    src={imagesList[currentImageIndex]}
                    alt={`${project.title} screenshot ${currentImageIndex + 1}`}
                    className="w-full h-full object-cover object-top"
                  />
                </AnimatePresence>

                {/* Slider Controls */}
                {imagesList.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-primary text-white opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-sm border border-white/10"
                    >
                      <ChevronLeft size={24} />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-primary text-white opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-sm border border-white/10"
                    >
                      <ChevronRight size={24} />
                    </button>

                    {/* Dots Indicator */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10 bg-black/30 px-3 py-1.5 rounded-full backdrop-blur-sm">
                      {imagesList.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={(e) => {
                            e.stopPropagation();
                            setCurrentImageIndex(idx);
                          }}
                          className={`w-2 h-2 rounded-full transition-all duration-300 ${
                            currentImageIndex === idx ? "bg-primary w-4" : "bg-white/50 hover:bg-white"
                          }`}
                          aria-label={`Go to slide ${idx + 1}`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Bottom: Content Section */}
              <div className="p-8 md:p-10 flex flex-col">
                <div className="flex-1">
                  {/* Project Title */}
                  <h2 className="font-heading font-bold text-4xl md:text-5xl text-white mb-4">
                    {project.title}
                  </h2>

                  {/* Tags */}
                  <div className="flex flex-wrap items-center gap-3 mb-8">
                    <span className="px-3 py-1 text-[10px] md:text-xs font-mono font-medium tracking-widest uppercase rounded border border-primary/30 text-primary bg-primary/5">
                      FULL STACK
                    </span>
                    <span className="text-muted-foreground/60 text-xs font-mono tracking-widest">
                      2025
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground md:text-lg leading-relaxed text-left mb-10">
                    {project.fullDescription}
                  </p>

                  {/* Demo Credentials */}
                  {project.demoCredentials && (
                    <div className="mb-10 p-5 rounded-xl border border-primary/10 bg-primary/5 backdrop-blur-sm">
                      <h3 className="flex items-center gap-2 font-bold text-white mb-5">
                        <Eye size={18} /> Demo Credentials
                      </h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-[10px] font-mono font-medium tracking-[0.2em] text-muted-foreground/70 uppercase mb-1.5">
                            Email
                          </p>
                          <p className="font-mono text-sm text-white/90">
                            {project.demoCredentials.email}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] font-mono font-medium tracking-[0.2em] text-muted-foreground/70 uppercase mb-1.5">
                            Password
                          </p>
                          <p className="font-mono text-sm text-white/90">
                            {project.demoCredentials.password}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Key Features */}
                  {project.features && project.features.length > 0 && (
                    <div className="mb-10">
                      <h3 className="font-heading font-bold text-xl text-white mb-5">
                        Key Features
                      </h3>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
                        {project.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-muted-foreground/80 text-sm md:text-base leading-relaxed">
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary/80 shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Tech Stack */}
                  {project.techStack && project.techStack.length > 0 && (
                    <div className="mb-8">
                      <h3 className="font-heading font-bold text-xl text-white mb-5">
                        Tech Stack
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1.5 text-[10px] md:text-xs font-mono tracking-widest uppercase rounded border border-border/30 text-muted-foreground/80 bg-secondary/10"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom Action Buttons */}
                <div className="pt-8 border-t border-border/10 flex flex-col sm:flex-row gap-4 mt-10">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-6 py-4 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl flex items-center justify-center gap-3 transition-colors uppercase tracking-widest text-sm"
                  >
                    <ExternalLink size={18} />
                    LIVE DEMO
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-6 py-4 bg-transparent border border-border/30 hover:bg-primary/5 hover:border-primary/50 text-foreground font-semibold rounded-xl flex items-center justify-center gap-3 transition-colors uppercase tracking-widest text-sm"
                  >
                    <Github size={18} />
                    FULL STACK CODE
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProjectDetailModal;
