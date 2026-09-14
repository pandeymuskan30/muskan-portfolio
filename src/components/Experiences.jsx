import {
  FaBriefcase,
  FaCode,
  FaDatabase,
  FaGlobe,
} from "react-icons/fa";

function Experiences() {
  const internshipTech = [
    "Firebase",
    "Node.js",
    "Next.js",
    "Express.js",
    "Socket.IO",
    "JavaScript",
  ];

  const hridhwaniTech = [
    "Vite",
    "React.js",
    "JavaScript",
    "Tailwind CSS",
    "Vercel",
  ];

  return (
    <section
      id="experience"
      className="
        bg-black
        text-white
        py-16
        sm:py-20
        lg:py-24
        px-4
        sm:px-6
        md:px-8
        overflow-hidden
      "
    >
      {/* Heading */}
      <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
        <h2
  className="
    text-purple-500!
    text-3xl
    sm:text-4xl
    md:text-5xl
    lg:text-6xl
    font-bold
    text-center
    mb-4
    leading-tight
  "
>
  Work Experience
</h2>

        <p
          className="
            text-gray-300
            text-sm
            sm:text-base
            leading-7
            px-2
          "
        >
          My professional experience in full-stack web development,
          backend systems, real-time applications, and responsive websites.
        </p>
      </div>

      {/* Experience Cards */}
      <div className="max-w-5xl mx-auto space-y-8">

        {/* =====================================================
            EXPERIENCE 1
        ====================================================== */}
        <div
          className="
            bg-[#111111]
            border
            border-gray-800
            rounded-2xl
            sm:rounded-3xl
            p-5
            sm:p-8
            md:p-9
            shadow-2xl
            hover:border-gray-600
            transition
            duration-300
            w-full
          "
        >

          {/* Header */}
          <div
            className="
              flex
              flex-col
              sm:flex-row
              sm:items-center
              gap-5
              mb-8
            "
          >

            <div
              className="
                w-14
                h-14
                shrink-0
                rounded-2xl
                bg-white
                text-black
                flex
                items-center
                justify-center
              "
            >
              <FaBriefcase className="text-2xl" />
            </div>

            <div className="min-w-0">
              <h3
                className="
                  text-xl
                  sm:text-2xl
                  font-bold
                  text-white
                  leading-snug
                  mb-2
                "
              >
                Trainee Software Developer Intern
              </h3>

              <p className="text-base sm:text-lg text-gray-200">
                Radoms Digital
              </p>

              <p className="text-gray-400 mt-1 text-sm">
                12-Month Internship
              </p>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="mb-8">
            <h4
              className="
                text-lg
                sm:text-xl
                font-semibold
                text-white
                mb-4
              "
            >
              Tech Stack
            </h4>

            <div className="flex flex-wrap gap-2.5">
              {internshipTech.map((tech) => (
                <span
                  key={tech}
                  className="
                    px-3
                    sm:px-3.5
                    py-2
                    bg-gray-900
                    border
                    border-gray-700
                    rounded-full
                    text-xs
                    sm:text-sm
                    text-gray-200
                    hover:border-gray-500
                    transition
                    duration-300
                  "
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Responsibilities */}
          <div>
            <h4
              className="
                text-lg
                sm:text-xl
                font-semibold
                text-white
                mb-5
              "
            >
              Responsibilities
            </h4>

            <div className="space-y-5">

              <div className="flex gap-3 sm:gap-4 items-start">
                <FaCode
                  className="
                    mt-1.5
                    shrink-0
                    text-gray-200
                  "
                />

                <p
                  className="
                    text-gray-300
                    leading-7
                    text-sm
                    sm:text-base
                  "
                >
                  Developed and maintained full-stack web applications
                  using Next.js for frontend development and Node.js
                  with Express.js for backend APIs and server-side logic.
                </p>
              </div>

              <div className="flex gap-3 sm:gap-4 items-start">
                <FaDatabase
                  className="
                    mt-1.5
                    shrink-0
                    text-gray-200
                  "
                />

                <p
                  className="
                    text-gray-300
                    leading-7
                    text-sm
                    sm:text-base
                  "
                >
                  Integrated Firebase for real-time database operations,
                  authentication workflows, and cloud storage management.
                </p>
              </div>

              <div className="flex gap-3 sm:gap-4 items-start">
                <FaCode
                  className="
                    mt-1.5
                    shrink-0
                    text-gray-200
                  "
                />

                <p
                  className="
                    text-gray-300
                    leading-7
                    text-sm
                    sm:text-base
                  "
                >
                  Worked with scalable backend systems, Socket.IO
                  real-time communication, and responsive user interface
                  development.
                </p>
              </div>

            </div>
          </div>
        </div>


        {/* =====================================================
            EXPERIENCE 2
        ====================================================== */}
        <div
          className="
            bg-[#111111]
            border
            border-gray-800
            rounded-2xl
            sm:rounded-3xl
            p-5
            sm:p-8
            md:p-9
            shadow-2xl
            hover:border-gray-600
            transition
            duration-300
            w-full
          "
        >

          {/* Header */}
          <div
            className="
              flex
              flex-col
              sm:flex-row
              sm:items-center
              gap-5
              mb-8
            "
          >

            <div
              className="
                w-14
                h-14
                shrink-0
                rounded-2xl
                bg-white
                text-black
                flex
                items-center
                justify-center
              "
            >
              <FaGlobe className="text-2xl" />
            </div>

            <div className="min-w-0">
              <h3
                className="
                  text-xl
                  sm:text-2xl
                  font-bold
                  text-white
                  leading-snug
                  mb-2
                "
              >
                Hridhwani Group Website Development
              </h3>

              <p className="text-base sm:text-lg text-gray-200">
                Hridhwani Group
              </p>

              <p className="text-gray-400 mt-1 text-sm">
                Real Estate Website Development
              </p>
            </div>
          </div>


          {/* Website */}
          <div className="mb-8">
            <h4
              className="
                text-lg
                sm:text-xl
                font-semibold
                text-white
                mb-3
              "
            >
              Website
            </h4>

            <a
              href="https://www.hridhwanigroup.com"
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex
                items-center
                gap-2
                text-gray-200
                hover:text-white
                transition
                duration-300
                text-sm
                sm:text-base
                break-all
                max-w-full
              "
            >
              <FaGlobe className="shrink-0" />

              <span>
                www.hridhwanigroup.com
              </span>
            </a>
          </div>


          {/* Tech Stack */}
          <div className="mb-8">
            <h4
              className="
                text-lg
                sm:text-xl
                font-semibold
                text-white
                mb-4
              "
            >
              Tech Stack
            </h4>

            <div className="flex flex-wrap gap-2.5">
              {hridhwaniTech.map((tech) => (
                <span
                  key={tech}
                  className="
                    px-3
                    sm:px-3.5
                    py-2
                    bg-gray-900
                    border
                    border-gray-700
                    rounded-full
                    text-xs
                    sm:text-sm
                    text-gray-200
                    hover:border-gray-500
                    transition
                    duration-300
                  "
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>


          {/* Responsibilities */}
          <div>
            <h4
              className="
                text-lg
                sm:text-xl
                font-semibold
                text-white
                mb-5
              "
            >
              Responsibilities
            </h4>

            <div className="space-y-5">

              <div className="flex gap-3 sm:gap-4 items-start">
                <FaCode
                  className="
                    mt-1.5
                    shrink-0
                    text-gray-200
                  "
                />

                <p
                  className="
                    text-gray-300
                    leading-7
                    text-sm
                    sm:text-base
                  "
                >
                  Designed and developed a responsive real-estate website
                  using Vite, React.js, JavaScript, and Tailwind CSS to
                  showcase residential projects and company information.
                </p>
              </div>

              <div className="flex gap-3 sm:gap-4 items-start">
                <FaCode
                  className="
                    mt-1.5
                    shrink-0
                    text-gray-200
                  "
                />

                <p
                  className="
                    text-gray-300
                    leading-7
                    text-sm
                    sm:text-base
                  "
                >
                  Built reusable React components with modern UI design,
                  responsive layouts, smooth navigation, and
                  mobile-friendly user experiences.
                </p>
              </div>

              <div className="flex gap-3 sm:gap-4 items-start">
                <FaGlobe
                  className="
                    mt-1.5
                    shrink-0
                    text-gray-200
                  "
                />

                <p
                  className="
                    text-gray-300
                    leading-7
                    text-sm
                    sm:text-base
                  "
                >
                  Deployed and configured the production website using
                  Vercel for reliable hosting and public accessibility.
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Experiences;