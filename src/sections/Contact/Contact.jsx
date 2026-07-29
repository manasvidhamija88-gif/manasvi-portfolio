import { contactData } from "./data";
import Card from "./Card";
import Form from "./Form";

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative min-h-screen bg-[#050816] py-24 px-6"
    >
      {/* Background Glow */}
      <div className="absolute left-1/2 top-32 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl"></div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Heading */}
        <div className="text-center">
          <h2 className="text-5xl font-bold text-white">
            Let's Build Something{" "}
            <span className="text-cyan-400">Great Together</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-400">
            I'm always open to internship opportunities, exciting projects,
            and meaningful collaborations. Feel free to reach out—I'd love to
            connect with you.
          </p>

          {/* Availability Badge */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <span className="h-3 w-3 rounded-full bg-green-400 animate-pulse"></span>

            <span className="font-medium text-gray-300">
              Available for Internships & Collaborations
            </span>
          </div>
        </div>

        {/* Contact Cards */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {contactData.map((item) => (
            <Card key={item.id} {...item} />
          ))}
        </div>

        {/* Contact Form */}
        <div className="mx-auto mt-16 max-w-3xl">
          <Form />
        </div>
      </div>
    </section>
  );
};

export default Contact;