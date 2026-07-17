function Experience() {
  const timeline = [
    {
      year: "2024 - Present",
      title: "Bachelor of Computer Science Engineering",
      company: "Chandigarh University",
      description:
        "Currently pursuing B.Tech in Computer Science Engineering with a focus on software development, AI, and problem-solving.",
    },
    {
      year: "2025 - Present",
      title: "Executive Member",
      company: "NexaSoul",
      description:
        "Contributing to technical and event activities while collaborating with teams on student initiatives and web-based projects.",
    },
    {
      year: "2025",
      title: "Python Data Analytics",
      company: "Meta | Coursera",
      description:
        "Completed Python Data Analytics certification focusing on data handling and analysis.",
    },
    {
      year: "2025",
      title: "Full Stack Web Development",
      company: "LinkedIn Learning",
      description:
        "Completed Full Stack Web Development course covering modern frontend and backend concepts.",
    },
  ];

  return (
    <section
      id="experience"
      className="bg-[#070B14] py-24 px-8"
      data-aos="fade-up"
    >
      <div className="max-w-5xl mx-auto">

        <h4 className="text-blue-400 text-center mb-2 text-lg">
          EXPERIENCE
        </h4>

        <h2 className="text-5xl font-bold text-center text-white mb-16">
          Education & Journey
        </h2>

        <div className="relative border-l-2 border-blue-500">

          {timeline.map((item, index) => (
            <div key={index} className="mb-14 ml-8 relative">

              <span className="absolute -left-[42px] w-5 h-5 bg-blue-500 rounded-full border-4 border-[#070B14]"></span>

              <p className="text-blue-400 font-semibold mb-2">
                {item.year}
              </p>

              <h3 className="text-white text-2xl font-bold">
                {item.title}
              </h3>

              <h4 className="text-gray-300 mt-1">
                {item.company}
              </h4>

              <p className="text-gray-400 mt-3 leading-7">
                {item.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Experience;