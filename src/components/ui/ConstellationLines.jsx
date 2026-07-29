import "./ConstellationLines.css";

const ConstellationLines = ({ skills, activeSkill }) => {
  return (
    <svg className="constellation-lines">
      {skills.map((skill) => {
        const isActive = activeSkill?.id === skill.id;

        return (
          <line
            key={skill.id}
            x1="50%"
            y1="50%"
            x2={`${skill.x}%`}
            y2={`${skill.y}%`}
            className={isActive ? "line active" : "line"}
          />
        );
      })}
    </svg>
  );
};

export default ConstellationLines;