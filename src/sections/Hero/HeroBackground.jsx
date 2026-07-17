import { motion } from "framer-motion";

function HeroBackground() {
  return (
    <>
      {/* Base Background */}
      <div className="hero-bg" />

      {/* Top Left Gradient */}
      <motion.div
        className="gradient gradient-one"
        animate={{
          x: [0, 80, 0],
          y: [0, -40, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Bottom Right Gradient */}
      <motion.div
        className="gradient gradient-two"
        animate={{
          x: [0, -70, 0],
          y: [0, 60, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Center Cyan Glow */}
      <motion.div
        className="gradient gradient-three"
        animate={{
          rotate: [0, 20, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Main Center Glow */}
      <motion.div
        className="center-glow"
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.25, 0.45, 0.25],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Animated Stars */}

      {Array.from({ length: 40 }).map((_, index) => (
        <motion.span
          key={index}
          className="star"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${2 + Math.random() * 3}px`,
            height: `${2 + Math.random() * 3}px`,
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [1, 1.8, 1],
            y: [0, -18, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 5,
            delay: Math.random() * 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Grid */}

      <div className="hero-grid" />

      {/* Noise */}

      <div className="hero-noise" />

      {/* Bottom Fade */}

      <div className="hero-bottom-fade" />
    </>
  );
}

export default HeroBackground;