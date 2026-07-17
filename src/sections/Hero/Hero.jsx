import "./Hero.css";

import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";

function Hero() {
  return (
    <section
      id="home"
      className="hero relative min-h-screen overflow-hidden"
      aria-label="Hero Section"
    >
      {/* Animated Background */}
      <HeroBackground />

      {/* Main Hero Content */}
      <div className="hero-container">
        <HeroContent />
        <HeroImage />
      </div>
    </section>
  );
}

export default Hero;