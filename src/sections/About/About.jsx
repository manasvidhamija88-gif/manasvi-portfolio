import profile from "../../assets/images/manasvi.jpg";

function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-[#070B14] flex items-center justify-center px-8 py-20"
      data-aos="fade-up"
    >
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <div className="flex justify-center">
          <img
            src={profile}
            alt="Manasvi"
            className="w-80 h-96 object-cover rounded-3xl border-2 border-blue-500 shadow-2xl hover:scale-105 transition duration-500"
          />
        </div>

        {/* Right Side */}
        <div>

          <h4 className="text-blue-400 text-lg mb-2">
            ABOUT ME
          </h4>

          <h2 className="text-5xl font-bold text-white mb-6">
            Who am I?
          </h2>

          <p className="text-gray-400 leading-8 text-lg">
            I'm <span className="text-white font-semibold">Manasvi Dhamija</span>,
            a Computer Science student passionate about Full Stack Development,
            Artificial Intelligence, and building impactful digital solutions.
          </p>

          <p className="text-gray-400 leading-8 text-lg mt-6">
            I enjoy solving real-world problems through technology and constantly
            learning new tools to become a better software engineer.
          </p>

          <div className="grid grid-cols-2 gap-6 mt-10">

            <div>
              <h3 className="text-white font-semibold">Education</h3>
              <p className="text-gray-400">
                B.Tech CSE
              </p>
            </div>

            <div>
              <h3 className="text-white font-semibold">University</h3>
              <p className="text-gray-400">
                Chandigarh University
              </p>
            </div>

            <div>
              <h3 className="text-white font-semibold">Interest</h3>
              <p className="text-gray-400">
                AI • Web Development
              </p>
            </div>

            <div>
              <h3 className="text-white font-semibold">Location</h3>
              <p className="text-gray-400">
                India
              </p>
            </div>

          </div>

          <button className="mt-10 px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 transition text-white font-semibold">
            Download Resume
          </button>

        </div>

      </div>
    </section>
  );
}

export default About;