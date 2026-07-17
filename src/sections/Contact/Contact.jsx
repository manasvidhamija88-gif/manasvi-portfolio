import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#070B14] py-24 px-8"
      data-aos="fade-up"
    >
      <div className="max-w-5xl mx-auto">

        <h4 className="text-blue-400 text-center mb-2 text-lg">
          CONTACT
        </h4>

        <h2 className="text-5xl font-bold text-center text-white mb-16">
          Let's Connect
        </h2>

        <div className="grid md:grid-cols-2 gap-12">

          {/* Left */}
          <div>

            <h3 className="text-3xl font-bold text-white mb-6">
              Get in Touch
            </h3>

            <p className="text-gray-400 leading-8">
              I'm always open to discussing new opportunities,
              collaborations, internships, or exciting projects.
            </p>

            <div className="mt-10 space-y-5">

              <a
                href="mailto:manasvidhamija88@gmail.com"
                className="flex items-center gap-4 text-gray-300 hover:text-blue-400"
              >
                <FaEnvelope />
                manasvidhamija88@gmail.com
              </a>

              <a
                href="https://github.com/manasvidhamija88-gif"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 text-gray-300 hover:text-blue-400"
              >
                <FaGithub />
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/manasvi-dhamija8-0b298931b/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 text-gray-300 hover:text-blue-400"
              >
                <FaLinkedin />
                LinkedIn
              </a>

            </div>

          </div>

          {/* Right */}

          <form className="space-y-5">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-[#111827] p-4 rounded-xl border border-gray-700 focus:border-blue-500 outline-none"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full bg-[#111827] p-4 rounded-xl border border-gray-700 focus:border-blue-500 outline-none"
            />

            <textarea
              rows="6"
              placeholder="Your Message"
              className="w-full bg-[#111827] p-4 rounded-xl border border-gray-700 focus:border-blue-500 outline-none"
            ></textarea>

            <button
              className="bg-blue-600 px-8 py-3 rounded-xl hover:bg-blue-700 transition"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}

export default Contact;