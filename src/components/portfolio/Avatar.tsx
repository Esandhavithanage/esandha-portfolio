import { motion } from "framer-motion";
import avatarImage from "@/assets/avatar.jpg";

const Avatar = () => {
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      {/* Outer glow ring */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 via-secondary/20 to-primary/10 blur-2xl animate-pulse-slow" />
      
      {/* Avatar container with glow border */}
      <motion.div
        className="relative w-56 h-56 md:w-72 md:h-72 rounded-full p-1.5 bg-gradient-to-br from-primary/60 via-secondary/40 to-primary/20 animate-glow"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <div className="w-full h-full rounded-full overflow-hidden bg-surface border-2 border-border/50">
          <img
            src={avatarImage}
            alt="Esandha Dilpahan Vithanage - Senior Software Engineer"
            className="w-full h-full object-cover"
          />
        </div>
      </motion.div>

      {/* Floating decorative elements */}
      <motion.div
        className="absolute -top-4 -right-4 w-8 h-8 rounded-full bg-primary/30 blur-sm"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-2 -left-6 w-6 h-6 rounded-full bg-secondary/40 blur-sm"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
    </motion.div>
  );
};

export default Avatar;
