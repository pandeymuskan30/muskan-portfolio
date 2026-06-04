function Hero() {
  return (

    <section className="min-h-screen bg-gradient-to-br from-black via-gray-950 to-gray-900 text-white flex flex-col justify-center items-center text-center px-6">

      {/* Small Intro */}
      <p className="text-gray-400 uppercase tracking-[4px] font-semibold mb-4">
        Welcome To My Portfolio
      </p>

      {/* Main Heading */}
      <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 leading-tight">
        Hi, I'm{" "}
        <span className="text-white">
          Muskan Pandey
        </span>
      </h1>

      {/* Role */}
      <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-300 mb-6">
Aspiring Full Stack Developer & Data Analytics Enthusiast
      </h2>

      {/* Description */}
      <p className="max-w-3xl text-base sm:text-lg md:text-xl text-gray-400 leading-8 mb-10">
        I build modern, scalable, and high-performance web applications
        with clean user interfaces and powerful backend systems using
        React.js, Node.js, MongoDB, SQL, and modern web technologies.
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-5">

        {/* View Projects */}
        <a
          href="#projects"
          className="bg-white text-black px-7 py-3 rounded-xl font-semibold hover:bg-gray-300 transition duration-300"
        >
          View Projects
        </a>

        {/* Contact */}
        <a
          href="#contact"
          className="border border-white px-7 py-3 rounded-xl font-semibold hover:bg-white hover:text-black transition duration-300"
        >
          Contact Me
        </a>

        {/* Download Resume */}
        <a
  href="https://drive.google.com/file/d/1M3ujgnL4pKzFPSHGZjQpA5A6ATIPBT54/view?usp=drive_link"
  target="_blank"
  rel="noopener noreferrer"
  className="bg-gray-800 text-white px-7 py-3 rounded-xl font-semibold hover:bg-gray-700 transition duration-300"
>
  View Resume
</a>

      </div>

    </section>

  );
}

export default Hero;