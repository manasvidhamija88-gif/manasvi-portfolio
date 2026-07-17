import { motion } from "framer-motion";
import profile from "../../assets/images/Profile.png";
import heroPlatform from "../../assets/images/hero.png";
import FloatingBadge from "./FloatingBadge";

function HeroImage() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1 }}
      className="relative flex flex-1 items-center justify-center min-h-[720px] w-full"
    >
      {/* Animated Glow */}

      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.35, 0.55, 0.35],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute w-[520px] h-[520px] rounded-full bg-gradient-to-r from-blue-600/25 via-violet-500/20 to-cyan-500/25 blur-[120px]"
      />

      {/* Floating Badges */}

      <FloatingBadge
        title="React"
        icon="⚛️"
        delay={0.2}
        className="absolute top-[10%] left-[4%]"
      />

      <FloatingBadge
        title="Python"
        icon="🐍"
        delay={0.5}
        className="absolute bottom-[18%] left-[6%]"
      />

      <FloatingBadge
        title="OpenAI"
        icon="🤖"
        delay={0.8}
        className="absolute top-[10%] right-[4%]"
      />

      <FloatingBadge
        title="AI"
        icon="🧠"
        delay={1}
        className="absolute bottom-[18%] right-[6%]"
      />

      <FloatingBadge
        title="TensorFlow"
        icon="📊"
        delay={1.3}
        className="absolute top-[48%] -left-2"
      />

      <FloatingBadge
        title="Full Stack"
        icon="💻"
        delay={1.6}
        className="absolute top-[55%] -right-2"
      />

      {/* Portrait */}

      <motion.div
        animate={{
          y: [0, -12, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        whileHover={{
          rotateX: 4,
          rotateY: -4,
          scale: 1.02,
        }}
        className="relative z-20"
      >
        {/* Outer Glow */}

        <div className="absolute -inset-6 rounded-[45px] bg-gradient-to-r from-blue-500/40 via-violet-500/30 to-cyan-400/40 blur-3xl" />

        {/* Gradient Border */}

        <div className="relative rounded-[38px] bg-gradient-to-br from-blue-500 via-violet-500 to-cyan-400 p-[2px]">

          {/* Glass Card */}

          <div className="overflow-hidden rounded-[36px] bg-[#08111f]/90 backdrop-blur-xl">

            <img
              src={profile}
              alt="Manasvi Dhamija"
              draggable="false"
              className="w-[390px] lg:w-[440px] xl:w-[480px] object-contain select-none drop-shadow-[0_30px_60px_rgba(59,130,246,0.35)]"
            />

          </div>

        </div>
                {/* Floating Platform */}

        <motion.img
          animate={{
            y: [0, 10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          src={heroPlatform}
          alt="Floating Platform"
          draggable="false"
          className="
            absolute
            left-1/2
            -translate-x-1/2
            -bottom-14
            w-[420px]
            lg:w-[500px]
            xl:w-[560px]
            pointer-events-none
            select-none
            z-10
          "
        />

      </motion.div>

    </motion.div>
  );
}

export default HeroImage;