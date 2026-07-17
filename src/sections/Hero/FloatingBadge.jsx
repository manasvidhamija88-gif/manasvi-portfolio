import { motion } from "framer-motion";

function FloatingBadge({
  title,
  icon,
  className = "",
  delay = 0,
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.8,
        y: 30,
      }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -12, 0],
      }}
      transition={{
        opacity: {
          duration: 0.7,
          delay,
        },
        scale: {
          duration: 0.7,
          delay,
        },
        y: {
          duration: 3.5 + delay,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      whileHover={{
        scale: 1.08,
        y: -6,
        transition: {
          duration: 0.25,
        },
      }}
      className={`
        floating-badge
        ${className}
      `}
    >
      {/* Icon */}

      <div className="floating-badge-icon">
        {icon}
      </div>

      {/* Text */}

      <span className="floating-badge-title">
        {title}
      </span>
    </motion.div>
  );
}

export default FloatingBadge;