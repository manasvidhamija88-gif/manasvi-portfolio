const Card = ({ title, subtitle, icon: Icon, link }) => {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group rounded-2xl border border-cyan-400/20 bg-white/5 backdrop-blur-lg p-6 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.35)]"
    >
      <Icon className="mb-4 text-3xl text-cyan-400 transition-transform duration-300 group-hover:scale-110" />

      <h3 className="text-xl font-semibold text-white">
        {title}
      </h3>

      <p className="mt-2 text-gray-400">
        {subtitle}
      </p>

      <span className="mt-5 inline-block text-cyan-400 transition-transform duration-300 group-hover:translate-x-2">
        →
      </span>
    </a>
  );
};

export default Card;