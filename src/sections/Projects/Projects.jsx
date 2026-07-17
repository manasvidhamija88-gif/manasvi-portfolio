import {
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";

const projects = [
  {
    title: "ResumeGenie",
    description:
      "AI-powered resume builder with customizable templates, live preview, and resume optimization.",
    tech: "HTML • CSS • JavaScript",
    github: "https://github.com/manasvidhamija88-gif/ResumeGenie.git",
    demo: "#",
  },

  {
    title: "LearnCodeHub",
    description:
      "Beginner-friendly coding learning platform with quizzes and interactive coding practice.",
    tech: "HTML • CSS • JavaScript",
    github:
      "https://github.com/manasvidhamija88-gif/LearnCode-Hub.git",
    demo: "#",
  },

  {
    title: "Snake Game",
    description:
      "Classic Snake Game built using HTML, CSS and JavaScript with score tracking.",
    tech: "HTML • CSS • JavaScript",
    github: "#",
    demo: "#",
  },

  {
    title: "Stone Paper Scissors",
    description:
      "Interactive browser game with responsive UI and game logic.",
    tech: "HTML • CSS • JavaScript",
    github: "#",
    demo: "#",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#070B14] py-24 px-8"
      data-aos="fade-up"
    >
      <div className="max-w-7xl mx-auto">

        <h4 className="text-blue-400 text-center mb-2 text-lg">
          PROJECTS
        </h4>

        <h2 className="text-5xl font-bold text-white text-center mb-16">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-[#111827] rounded-3xl p-8 border border-gray-700 hover:border-blue-500 transition hover:-translate-y-2"
            >
              <h3 className="text-3xl text-white font-bold">
                {project.title}
              </h3>

              <p className="text-gray-400 mt-5 leading-7">
                {project.description}
              </p>

              <p className="text-blue-400 mt-5">
                {project.tech}
              </p>

              <div className="flex gap-5 mt-8">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 bg-blue-600 px-5 py-3 rounded-xl hover:bg-blue-700 transition"
                >
                  <FaGithub />
                  GitHub
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 border border-blue-500 px-5 py-3 rounded-xl hover:bg-blue-600 transition"
                >
                  <FaExternalLinkAlt />
                  Live Demo
                </a>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;