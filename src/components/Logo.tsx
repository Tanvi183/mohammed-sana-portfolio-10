import { motion } from "framer-motion";

const Logo = () => {
  return (
    <motion.div
      className="flex items-center gap-3"
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
    >
      {/* Logo Icon */}
      <div className="relative">
        <motion.div
          className="w-12 h-12 relative"
          whileHover={{ rotate: 5 }}
          transition={{ duration: 0.3 }}
        >
          {/* Background circle with gradient */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary via-primary/80 to-primary/60 shadow-lg" />
          
          {/* Geometric pattern */}
          <div className="absolute inset-0 flex items-center justify-center">
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-primary-foreground"
            >
              {/* Modern M with geometric style */}
              <path
                d="M4 22V8L8 14L14 6L20 14L24 8V22H20V14L16 18L14 16L12 18L8 14V22H4Z"
                fill="currentColor"
                fillOpacity="0.9"
              />
              {/* Accent elements */}
              <circle cx="14" cy="4" r="2" fill="currentColor" fillOpacity="0.7" />
              <rect x="12" y="24" width="4" height="2" rx="1" fill="currentColor" fillOpacity="0.7" />
            </svg>
          </div>
          
          {/* Animated border */}
          <motion.div
            className="absolute inset-0 rounded-2xl border-2 border-primary/30"
            animate={{
              borderColor: ["hsl(175 80% 50% / 0.3)", "hsl(175 80% 50% / 0.6)", "hsl(175 80% 50% / 0.3)"],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>
        
        {/* Subtle glow effect */}
        <motion.div
          className="absolute inset-0 rounded-2xl bg-primary/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>
      
      {/* Logo Text */}
      <div className="flex flex-col">
        <motion.span
          className="text-xl font-heading font-bold gradient-text leading-tight"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          Mohammed
        </motion.span>
        <motion.span
          className="text-xs text-muted-foreground font-medium tracking-wider leading-tight uppercase"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          Developer
        </motion.span>
      </div>
    </motion.div>
  );
};

export default Logo;