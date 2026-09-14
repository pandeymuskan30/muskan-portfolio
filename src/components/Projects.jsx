function Projects() {
  const projects = [
    {
      title: "SkillSwap",
      description:
        "A peer-to-peer skill exchange platform where users can learn and teach skills through collaboration and real-time interaction.",
      tech: "React, JavaScript, Node.js, Express.js, MongoDB",
      live: "https://skillswap-xi-rouge.vercel.app/",
      github: "https://github.com/pandeymuskan30/skillswap",
    },
    {
    title: "WaveTalk",
    description:
      "A real-time chat application with secure authentication, instant messaging, file sharing and responsive design. Built using modern web technologies for seamless communication.",
    tech: "Next.js, Firebase , Socket.IO, Node.js, Express.js, Tailwind CSS",
    github: "https://github.com/pandeymuskan30/wavetalk",
  },

    {
      title: "Campus Event Website",
      description:
        "A platform for students and organizers to manage campus events, registrations, notifications, and certificates.",
      tech: "Html, Css, Javascript, Node.js, Express, SQL",
      github:
        "https://github.com/pandeymuskan30/Campus-Events-.git",
    },
  ];

  return (
    <section
      id="projects"
      className="bg-gray-950 text-white py-20 px-6 md:px-12"
    >
     <h2 className="text-purple-500! text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-center mb-20 leading-tight">
  Projects
</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-black border border-gray-800 rounded-2xl p-7 hover:-translate-y-2 hover:border-gray-600 transition duration-300 shadow-lg"
          >
            <h3 className="text-2xl font-bold mb-4">
              {project.title}
            </h3>

            <p className="text-gray-400 leading-7 mb-5">
              {project.description}
            </p>

            <p className="text-sm text-gray-500 mb-6">
              {project.tech}
            </p>

            <div className="flex flex-wrap gap-4">

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-white text-black px-5 py-2 rounded-xl font-semibold hover:bg-gray-300 transition"
                >
                  Live Demo
                </a>
              )}

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-white px-5 py-2 rounded-xl hover:bg-white hover:text-black transition"
                >
                  GitHub
                </a>
              )}

            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;