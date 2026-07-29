import "./ConstellationNode.css";

const ConstellationNode = ({
  skill,
  active,
  onMouseEnter,
  onMouseLeave,
}) => {
  const Icon = skill.icon;

  return (
    <div
      className={`constellation-node ${active ? "active" : ""}`}
      style={{
        left: `${skill.x}%`,
        top: `${skill.y}%`,
      }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="node-glow"></div>

      <div className="node-circle">
        <Icon className="node-icon" />
      </div>

      <div className="node-tooltip">
        <h4>{skill.name}</h4>
        <span>{skill.level}</span>
      </div>
    </div>
  );
};

export default ConstellationNode;