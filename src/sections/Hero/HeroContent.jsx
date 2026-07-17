import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowRight,
  FaDownload,
} from "react-icons/fa";

function HeroContent() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="hero-content flex-1"
    >
      {/* Subtitle */}

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="hero-subtitle"
      >
        👋 HELLO, I'M
      </motion.p>

      {/* Name */}

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="hero-title"
      >
        Manasvi
        <br />
        <span className="hero-gradient">
          Dhamija
        </span>
      </motion.h1>

      {/* Typewriter */}

      <div className="hero-typewriter">
        <TypeAnimation
          sequence={[
            "AI Engineer",
            2000,
            "Full Stack Developer",
            2000,
            "Machine Learning Enthusiast",
            2000,
            "Python Developer",
            2000,
            "Building Intelligent Solutions",
            2000,
          ]}
          speed={50}
          repeat={Infinity}
        />
      </div>

      {/* Description */}

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="hero-description"
      >
        Passionate about building intelligent software using
        Artificial Intelligence, Machine Learning and modern web
        technologies. I enjoy creating impactful digital products
        with clean UI, scalable architecture and real-world problem
        solving.
      </motion.p>

      {/* Tech Stack */}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="hero-tech"
      >
        <span>AI</span>
        <span>Machine Learning</span>
        <span>Python</span>
        <span>React</span>
        <span>Full Stack</span>
      </motion.div>

      {/* Buttons */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="hero-buttons"
      >
        <motion.a
          href="#projects"
          whileHover={{
            scale: 1.05,
            y: -5,
          }}
          whileTap={{
            scale: 0.95,
          }}
          className="primary-btn"
        >
          View Projects
          <FaArrowRight />
        </motion.a>

        <motion.a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{
            scale: 1.05,
            y: -5,
          }}
          whileTap={{
            scale: 0.95,
          }}
          className="secondary-btn"
        >
          <FaDownload />
          Resume
        </motion.a>
      </motion.div>

      {/* Social Icons */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="hero-social"
      >
        <motion.a
          whileHover={{ y: -6 }}
          href="https://github.com/manasvidhamija88-gif"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub />
        </motion.a>

        <motion.a
          whileHover={{ y: -6 }}
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin />
        </motion.a>

        <motion.a
          whileHover={{ y: -6 }}
          href="mailto:manasvidhamija88@gmail.com"
        >
          <FaEnvelope />
        </motion.a>
      </motion.div>
    </motion.div>
  );
}

export default HeroContent;