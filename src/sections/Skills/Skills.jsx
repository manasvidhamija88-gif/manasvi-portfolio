import { useState } from "react";

import skillsData from "../../data/skillsData";

import Button from "../../components/ui/Button";
import ParticleBackground from "../../components/ui/ParticleBackground";
import ShootingStars from "../../components/ui/ShootingStars";
import ConstellationCenter from "../../components/ui/ConstellationCenter";
import ConstellationLines from "../../components/ui/ConstellationLines";
import ConstellationNode from "../../components/ui/ConstellationNode";

import "./Skills.css";

const Skills = () => {
  const [activeSkill, setActiveSkill] = useState(null);

  return (
    <section id="skills" className="skills-section">
      <ParticleBackground />
      <ShootingStars />

      <div className="skills-container">

        {/* Left Content */}

        <div className="skills-content">

          <span className="skills-tag">
            MY SKILLS
          </span>

          <h2>
            Building Digital Experiences
            <span> with Modern Technologies.</span>
          </h2>

          <p>
            I enjoy transforming ideas into interactive, responsive,
            and visually appealing web applications. My focus is on
            writing clean code, creating seamless user experiences,
            and continuously learning new technologies.
          </p>

          <Button href="#projects" primary>
            View Projects
          </Button>

        </div>

        {/* Right Side */}

        <div className="skills-visual">

          <ConstellationLines
            skills={skillsData}
            activeSkill={activeSkill}
          />

          <ConstellationCenter />

          {skillsData.map((skill) => (
            <ConstellationNode
              key={skill.id}
              skill={skill}
              active={activeSkill?.id === skill.id}
              onMouseEnter={() => setActiveSkill(skill)}
              onMouseLeave={() => setActiveSkill(null)}
            />
          ))}

        </div>

      </div>
    </section>
  );
};

export default Skills;