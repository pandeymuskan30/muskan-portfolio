import {
  Code2,
  Database,
  Server,
  Wrench,
} from "lucide-react";

function Skills() {

  const skillCategories = [

    {
      title: "Frontend Development",
      description:
        "Building responsive and interactive user interfaces with modern frameworks.",
      icon: <Code2 size={38} />,
      skills: ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
    },

    {
      title: "Backend Development",
      description:
        "Creating robust server-side applications and RESTful APIs.",
      icon: <Server size={38} />,
      skills: ["Node.js", "Express.js", "Flask", "Python"],
    },
    {
  title: "Data Analytics",
  description:
    "Analyzing, cleaning, and visualizing data to extract meaningful insights and support decision-making.",
  icon: <Database size={38} />,
  skills: [
    "Python",
    "Pandas",
    "NumPy",
    "Matplotlib",
    "SQL",
    "Excel",
    "colab"
  ],
},

    {
      title: "Database Management",
      description:
        "Designing and optimizing databases for performance and scalability.",
      icon: <Database size={38} />,
      skills: ["MongoDB", "SQL", "Firebase"],
    },

    {
      title: "Tools & Technologies",
      description:
        "Essential tools and technologies I use in my development workflow.",
      icon: <Wrench size={38} />,
      skills: ["Git", "GitHub", "ChatGPT"],
    },

  ];

  return (

    <section
      id="skills"
      className="w-full min-h-screen bg-gradient-to-br from-[#0f172a] via-black to-[#1e293b] text-white py-24 px-6 md:px-16"
    >

      {/* Heading */}
<div className="text-center mb-20 flex flex-col items-center">
        <h2 className="text-5xl md:text-6xl font-bold mb-6">
          My{" "}
          <span className="text-purple-500">
            Skills
          </span>
        </h2>

        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Technologies I use to build scalable and high-performance applications.
          I focus on creating modern digital experiences using the MERN stack,
  databases, APIs, and latest web technologies.

        </p>

      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">

        {skillCategories.map((category, index) => (

          <div
            key={index}
            className="bg-white/5 border border-white/10 backdrop-blur-lg rounded-3xl p-8 hover:border-purple-500 hover:-translate-y-2 transition-all duration-300 shadow-2xl"
          >

            {/* Icon */}
            <div className="bg-purple-600/20 text-purple-400 w-fit p-4 rounded-2xl mb-6">
              {category.icon}
            </div>

            {/* Title */}
            <h3 className="text-3xl font-bold mb-5">
              {category.title}
            </h3>

            {/* Description */}
            <p className="text-gray-400 leading-8 mb-8">
              {category.description}
            </p>

            {/* Skills */}
            <div className="flex flex-wrap gap-3">

              {category.skills.map((skill, idx) => (

                <span
                  key={idx}
                  className="bg-gray-800/70 border border-gray-700 px-4 py-2 rounded-full text-sm hover:border-purple-500 hover:text-purple-400 transition duration-300"
                >
                  {skill}
                </span>

              ))}

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Skills;