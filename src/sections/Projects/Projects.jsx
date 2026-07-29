import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { projects } from "../../data/projects";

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

          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-[#111827] rounded-3xl p-8 border border-gray-700 hover:border-blue-500 transition duration-300 hover:-translate-y-2"
            >
              <h3 className="text-3xl text-white font-bold">
                {project.title}
              </h3>

              <h4 className="text-blue-400 mt-2 font-medium">
                {project.subtitle}
              </h4>

              <p className="text-gray-400 mt-5 leading-7">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-5">
                {project.tech.map((tech, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-5 mt-8">

                <a
                  href={project.github || "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 bg-blue-600 px-5 py-3 rounded-xl hover:bg-blue-700 transition"
                >
                  <FaGithub />
                  GitHub
                </a>

                <a
                  href={project.live || "#"}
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