function Skills() {
  return (
    <section
      id="skills"
      className="min-h-screen flex flex-col justify-center py-32"
    >
      <h2 className="text-4xl font-semibold text-center mb-16 text-white">
        Tech Stack
      </h2>

      <div className="grid md:grid-cols-4 gap-10 max-w-6xl mx-auto px-6">

        <div className="p-8 bg-slate-800 border border-slate-700 rounded-xl shadow-lg shadow-black/30 text-center hover:scale-[1.02] transition">
          <h3 className="font-semibold mb-3 text-white">Languages</h3>
          <p className="text-slate-400">Java • Python • JavaScript • C</p>
        </div>

        <div className="p-8 bg-slate-800 border border-slate-700 rounded-xl shadow-lg shadow-black/30 text-center hover:scale-[1.02] transition">
          <h3 className="font-semibold mb-3 text-white">Frontend</h3>
          <p className="text-slate-400">HTML • CSS • React</p>
        </div>

        <div className="p-8 bg-slate-800 border border-slate-700 rounded-xl shadow-lg shadow-black/30 text-center hover:scale-[1.02] transition">
          <h3 className="font-semibold mb-3 text-white">Backend & Database</h3>
          <p className="text-slate-400">Node.js • Express • MongoDB • SQL</p>
        </div>

        <div className="p-8 bg-slate-800 border border-slate-700 rounded-xl shadow-lg shadow-black/30 text-center hover:scale-[1.02] transition">
          <h3 className="font-semibold mb-3 text-white">Tools</h3>
          <p className="text-slate-400">
            Git • GitHub • VS Code • Postman • Tableau • Power BI
          </p>
        </div>

      </div>

    </section>
  );
}

export default Skills;