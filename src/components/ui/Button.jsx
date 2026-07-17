function Button({ children, href, primary = false }) {
  return (
    <a
      href={href}
      className={`px-8 py-4 rounded-xl font-semibold transition duration-300
      ${
        primary
          ? "bg-gradient-to-r from-blue-600 to-violet-600 hover:scale-105 text-white shadow-lg shadow-blue-500/30"
          : "border border-gray-600 hover:border-blue-500 text-white hover:bg-blue-600/20 hover:scale-105"
      }`}
    >
      {children}
    </a>
  );
}

export default Button;