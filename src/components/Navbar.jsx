function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-6 bg-slate-950 border-b border-slate-800 sticky top-0 z-50">

      <h1 className="font-semibold text-lg text-white tracking-wide">
        Ashwini
      </h1>

      <div className="flex gap-8 text-sm font-medium text-slate-300">

        <a
          href="#home"
          className="relative hover:text-blue-400 transition"
        >
          Home
        </a>

        <a
          href="#about"
          className="relative hover:text-blue-400 transition"
        >
          About
        </a>

        <a
          href="#skills"
          className="relative hover:text-blue-400 transition"
        >
          Skills
        </a>

        <a
          href="#projects"
          className="relative hover:text-blue-400 transition"
        >
          Projects
        </a>

        <a
          href="#contact"
          className="relative hover:text-blue-400 transition"
        >
          Contact
        </a>

      </div>
    </nav>
  );
}

export default Navbar;