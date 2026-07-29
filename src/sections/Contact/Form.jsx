const Form = () => {
  return (
    <form className="w-full rounded-2xl border border-cyan-400/20 bg-white/5 backdrop-blur-xl p-8 shadow-[0_0_30px_rgba(34,211,238,0.08)]">

      <div className="mb-6">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full rounded-xl border border-white/10 bg-transparent px-5 py-4 text-white placeholder-gray-500 outline-none transition duration-300 focus:border-cyan-400 focus:shadow-[0_0_15px_rgba(34,211,238,0.25)]"
        />
      </div>

      <div className="mb-6">
        <input
          type="email"
          placeholder="Your Email"
          className="w-full rounded-xl border border-white/10 bg-transparent px-5 py-4 text-white placeholder-gray-500 outline-none transition duration-300 focus:border-cyan-400 focus:shadow-[0_0_15px_rgba(34,211,238,0.25)]"
        />
      </div>

      <div className="mb-8">
        <textarea
          rows="6"
          placeholder="Your Message"
          className="w-full resize-none rounded-xl border border-white/10 bg-transparent px-5 py-4 text-white placeholder-gray-500 outline-none transition duration-300 focus:border-cyan-400 focus:shadow-[0_0_15px_rgba(34,211,238,0.25)]"
        ></textarea>
      </div>

      <button
        type="submit"
        className="w-full rounded-xl bg-cyan-400 py-4 font-semibold text-black transition duration-300 hover:scale-[1.02] hover:bg-cyan-300 hover:shadow-[0_0_25px_rgba(34,211,238,0.45)]"
      >
        Send Message →
      </button>

    </form>
  );
};

export default Form;