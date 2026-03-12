function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col justify-center py-32"
    >
      <h2 className="text-4xl font-semibold text-center mb-12 text-white">
        Contact
      </h2>

      <div className="max-w-xl mx-auto text-center text-slate-400 space-y-6">

        <p>
          If you would like to connect or discuss opportunities,
          feel free to reach out.
        </p>

        <p>
          📧 Email:
          <a href="mailto:ashwinikh027@gmail.com" className="text-blue-400 ml-2">
            ashwinikh027@gmail.com
          </a>
        </p>

        <p>
          💻 GitHub:
          <a
            href="https://github.com/ashwinikh27"
            className="text-blue-400 ml-2"
          >
            github.com/ashwinikh27
          </a>
        </p>

        <p>
          🔗 LinkedIn:
          <a
            href="https://linkedin.com"
            className="text-blue-400 ml-2"
          >
            linkedin.com/in/ashwini
          </a>
        </p>

      </div>

    </section>
  );
}

export default Contact;