import { FaBriefcase, FaCode, FaDatabase } from "react-icons/fa";

function Experience() {
  return (
    <section
      id="experience"
      className="bg-black text-white py-16 px-5 sm:px-8"
    >
      {/* Heading */}
      <div className="w-full flex flex-col items-center justify-center text-center mb-14">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Work Experience
        </h2>

        <p className="text-gray-400 text-sm sm:text-base leading-7 max-w-2xl mx-auto">
          My professional experience in full-stack web development,
          backend systems, and real-time application development.
        </p>
      </div>

      {/* Experience Card */}
      <div className="max-w-5xl mx-auto">
        <div className="bg-[#111111] border border-gray-800 rounded-3xl p-6 sm:p-8 hover:border-purple-500 transition duration-300 shadow-2xl">
          {/* Top Section */}
          <div className="flex flex-col md:flex-row md:items-center gap-5 mb-8">
            {/* Icon */}
            <div className="w-14 h-14 rounded-2xl bg-purple-600 flex items-center justify-center">
              <FaBriefcase className="text-2xl" />
            </div>

            {/* Job Details */}
            <div>
              <h3 className="text-2xl font-bold mb-2">
                Trainee Software Developer Intern
              </h3>

              <p className="text-lg text-purple-400">
                Randoms Digital
              </p>

              <p className="text-gray-400 mt-1 text-sm">
                12-Month Internship
              </p>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="mb-8">
            <h4 className="text-xl font-semibold mb-4">
              Tech Stack
            </h4>

            <div className="flex flex-wrap gap-3">
              {[
                "Firebase",
                "Node.js",
                "Next.js",
                "Express.js",
                "Socket.IO",
                "JavaScript",
              ].map((tech, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-purple-600/20 border border-purple-500 rounded-full text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Responsibilities */}
          <div>
            <h4 className="text-xl font-semibold mb-5">
              Responsibilities
            </h4>

            <div className="space-y-5">
              {/* Point 1 */}
              <div className="flex gap-4 items-start">
                <div className="mt-1 text-purple-500">
                  <FaCode />
                </div>

                <p className="text-gray-300 leading-7 text-sm sm:text-base">
                  Developed and maintained full-stack web applications
                  using Next.js for frontend development and Node.js
                  with Express.js for backend APIs and server-side logic.
                </p>
              </div>

              {/* Point 2 */}
              <div className="flex gap-4 items-start">
                <div className="mt-1 text-purple-500">
                  <FaDatabase />
                </div>

                <p className="text-gray-300 leading-7 text-sm sm:text-base">
                  Integrated Firebase for real-time database operations,
                  authentication workflows, and cloud storage management.
                </p>
              </div>

              {/* Point 3 */}
              <div className="flex gap-4 items-start">
                <div className="mt-1 text-purple-500">
                  <FaCode />
                </div>

                <p className="text-gray-300 leading-7 text-sm sm:text-base">
                  Worked with  scalable backend systems,
                  Socket.IO real-time communication, and responsive UI
                  design.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;