import "./ShootingStars.css";

const ShootingStars = () => {
  const stars = Array.from({ length: 6 });

  return (
    <div className="shooting-stars">
      {stars.map((_, index) => (
        <span
          key={index}
          className="shooting-star"
          style={{
            top: `${10 + Math.random() * 70}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${2 + Math.random() * 2}s`,
          }}
        />
      ))}
    </div>
  );
};

export default ShootingStars;