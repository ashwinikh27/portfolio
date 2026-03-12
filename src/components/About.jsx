function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col justify-center py-32"
    >
      <h2 className="text-4xl font-semibold text-center mb-16 text-white">
        About Me
      </h2>

      <div className="max-w-3xl mx-auto text-center text-slate-400 px-6 space-y-6">

        <p className="leading-relaxed">
          I am a final year CSE (Data Science) student interested in software
          development, full-stack web applications, and data-driven problem solving.
        </p>

        <p className="leading-relaxed">
          I enjoy building practical projects and continuously improving
          my skills through hands-on learning and real-world development.
        </p>

      </div>

    </section>
  );
}

export default About;