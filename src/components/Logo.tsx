import { motion } from "framer-motion";

const ReactLogo = ({ className }: { className?: string }) => (
  <svg
    width="28"
    height="28"
    viewBox="-11.5 -10.23174 23 20.46348"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="0" cy="0" r="2.05" fill="currentColor" />
    <g stroke="currentColor" strokeWidth="1" fill="none">
      <ellipse rx="11" ry="4.2" />
      <ellipse rx="11" ry="4.2" transform="rotate(60)" />
      <ellipse rx="11" ry="4.2" transform="rotate(120)" />
    </g>
  </svg>
);

const Logo = () => {
  return (
    <div className="flex items-center gap-2 group cursor-pointer">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="text-[#00d8ff]"
      >
        <ReactLogo />
      </motion.div>
      <span className="font-heading text-lg md:text-xl font-bold tracking-tight text-foreground/90 group-hover:text-primary transition-colors duration-300 uppercase">
        Mohammed Sana Ullah
      </span>
    </div>
  );
};

export default Logo;