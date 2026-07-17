import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPython,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import { SiMongodb, SiMysql, SiTailwindcss } from "react-icons/si";

const skills = [
  { name: "HTML5", icon: <FaHtml5 size={45} className="text-orange-500" /> },
  { name: "CSS3", icon: <FaCss3Alt size={45} className="text-blue-500" /> },
  { name: "JavaScript", icon: <FaJs size={45} className="text-yellow-400" /> },
  { name: "React", icon: <FaReact size={45} className="text-cyan-400" /> },
  { name: "Tailwind", icon: <SiTailwindcss size={45} className="text-sky-400" /> },
  { name: "Python", icon: <FaPython size={45} className="text-yellow-500" /> },
  { name: "Node.js", icon: <FaNodeJs size={45} className="text-green-500" /> },
  { name: "MongoDB", icon: <SiMongodb size={45} className="text-green-400" /> },
  { name: "MySQL", icon: <SiMysql size={45} className="text-blue-400" /> },
  { name: "Git", icon: <FaGitAlt size={45} className="text-orange-600" /> },
  { name: "GitHub", icon: <FaGithub size={45} className="text-white" /> },
];

function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#070B14] py-24 px-8"
      data-aos="fade-up"
    >
      <div className="max-w-7xl mx-auto">

        <h4 className="text-blue-400 text-center text-lg mb-2">
          MY SKILLS
        </h4>

        <h2 className="text-5xl font-bold text-center text-white mb-16">
          Technologies I Work With
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-[#111827] rounded-2xl p-8 flex flex-col items-center justify-center border border-gray-700 hover:border-blue-500 hover:-translate-y-3 transition duration-300 shadow-lg"
            >
              {skill.icon}

              <h3 className="text-white mt-5 text-lg font-semibold">
                {skill.name}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;