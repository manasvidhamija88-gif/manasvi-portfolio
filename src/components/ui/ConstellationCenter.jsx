import "./ConstellationCenter.css";

const ConstellationCenter = () => {
  return (
    <div className="constellation-center">
      <div className="center-glow"></div>

      <div className="center-circle">
        <span>Skills</span>
      </div>

      <div className="pulse-ring ring1"></div>
      <div className="pulse-ring ring2"></div>
    </div>
  );
};

export default ConstellationCenter;