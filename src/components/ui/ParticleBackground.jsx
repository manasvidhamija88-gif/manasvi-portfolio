import "./ParticleBackground.css";

const ParticleBackground = () => {
  const particles = Array.from({ length: 35 });

  return (
    <div className="particle-background">
      {particles.map((_, index) => (
        <span
          key={index}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 10}s`,
            animationDuration: `${6 + Math.random() * 8}s`,
          }}
        />
      ))}
    </div>
  );
};

export default ParticleBackground;