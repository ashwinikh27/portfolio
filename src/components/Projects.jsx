const individualProjects = [
  {
    title: "Smart Bookmark App",
    description:
      "Full-stack bookmark manager built with Next.js, Supabase, and Tailwind CSS. Implements Google OAuth authentication, secure database access using Row Level Security, and real-time updates.",
  },
  {
    title: "AI Personal Finance Manager",
    description:
      "Expense tracking application built using React, Node.js, Express, and MongoDB. Allows users to record income and expenses and visualize spending patterns using dashboard charts.",
  },
  {
    title: "Contact Identity Service",
    description:
      "Backend service built with Node.js, Express, Prisma ORM, and PostgreSQL that performs identity reconciliation by linking contacts based on email and phone number.",
  },
  {
    title: "Movie Recommendation System",
    description:
      "Recommendation system built using Python and collaborative filtering techniques on the MovieLens dataset to suggest movies based on user similarity and rating patterns.",
  },
  {
    title: "Campaign Tracker",
    description:
      "CRUD-based MERN application for managing marketing campaigns with REST APIs and MongoDB database.",
  },
  {
    title: "MERN E-commerce Website",
    description:
      "Full-stack e-commerce web application built using MongoDB, Express, React, and Node.js with product listing, cart functionality, and checkout workflow.",
  },
];

const groupProjects = [
  {
    title: "ShopSmart Hub",
    description:
      "Web platform that compares smartphone prices across multiple e-commerce websites using Python web scraping with BeautifulSoup and Selenium.",
  },
  {
    title: "TrackMyBus",
    description:
      "Mobile application developed using Flutter and Firebase providing real-time GPS tracking of school buses with ETA estimation using Google Maps API.",
  },
];

function Projects() {
  return (
<section id="projects" className="min-h-screen flex flex-col justify-center py-32">      {/* Individual Projects */}
      <h2 className="text-3xl font-bold text-center mb-14 text-white tracking-tight">
        Individual Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6 mb-20">

        {individualProjects.map((project, index) => (
          <div
            key={index}
className="p-6 bg-slate-800/80 backdrop-blur border border-slate-700 rounded-xl shadow-lg shadow-black/30 hover:shadow-blue-500/10 hover:border-blue-400 hover:-translate-y-2 transition-all duration-300"          >
            <h3 className="text-xl font-semibold mb-3 text-white">
              {project.title}
            </h3>

            <p className="text-slate-400 text-sm leading-relaxed">
              {project.description}
            </p>
          </div>
        ))}

      </div>


      {/* Group Projects */}
      <h2 className="text-3xl font-bold text-center mb-14 text-white tracking-tight">
        Group Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto px-6">

        {groupProjects.map((project, index) => (
          <div
            key={index}
className="p-6 bg-slate-800/80 backdrop-blur border border-slate-700 rounded-xl shadow-lg shadow-black/30 hover:shadow-blue-500/10 hover:border-blue-400 hover:-translate-y-2 transition-all duration-300"          >
            <h3 className="text-xl font-semibold mb-3 text-white">
              {project.title}
            </h3>

            <p className="text-slate-400 text-sm leading-relaxed">
              {project.description}
            </p>
          </div>
        ))}

      </div>

    </section>
  );
}

export default Projects;