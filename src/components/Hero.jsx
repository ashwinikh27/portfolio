function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center text-center px-6"
    >

      <h1 className="text-6xl md:text-7xl font-bold text-white">
        Hi 👋, I'm <span className="text-blue-400">Ashwini</span>
      </h1>

      <p className="mt-8 text-lg text-slate-400 max-w-2xl leading-relaxed">
        Final year engineering student interested in software development
        and full-stack web applications. I enjoy building real-world
        projects and continuously improving my technical skills.
      </p>

      <div className="flex gap-4 mt-10">

        <a
          href="#projects"
          className="px-7 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg shadow-lg hover:scale-105 transition"
        >
          View Projects
        </a>

        <a
          href="#contact"
          className="px-7 py-3 border border-slate-600 text-slate-200 rounded-lg hover:bg-slate-800 transition"
        >
          Contact Me
        </a>

      </div>

    </section>
  );
}

export default Hero;