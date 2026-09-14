function Hero() {
  return (
    <section
      className="
        min-h-screen
        bg-linear-to-br from-black via-gray-950 to-gray-900
        text-white
        flex flex-col justify-center items-center
        text-center
        px-5 sm:px-6
        py-24
      "
    >
      {/* Small Intro */}
      <p
        className="
          text-gray-200
          uppercase
          tracking-[3px] sm:tracking-[5px]
          font-semibold
          text-xs sm:text-sm
          mb-5
        "
      >
        Welcome To My Portfolio
      </p>

      {/* Main Heading */}
      <h1
        className="
          text-4xl
          sm:text-5xl
          md:text-6xl
          lg:text-7xl
          font-bold
          mb-6
          leading-tight
          text-white
        "
      >
        Hi, I'm{" "}
        <span className="text-white">
          Muskan Pandey
        </span>
      </h1>


      {/* Description */}
      <p
        className="
          max-w-3xl
          text-sm
          sm:text-base
          md:text-lg
          lg:text-xl
          text-gray-300
          leading-7
          sm:leading-8
          mb-10
        "
      >
        I build modern, scalable, and high-performance web applications
        with clean user interfaces and powerful backend systems using
        React.js, Node.js, MongoDB, SQL, and modern web technologies.
      </p>

      {/* Buttons */}
      <div
        className="
          flex
          flex-col
          sm:flex-row
          flex-wrap
          justify-center
          gap-4
          sm:gap-5
          w-full
          max-w-3xl
        "
      >
        {/* View Projects */}
        <a
          href="#projects"
          className="
            bg-white
            text-black
            px-7
            py-3.5
            rounded-xl
            font-semibold
            text-sm sm:text-base
            hover:bg-gray-200
            transition-all
            duration-300
            shadow-lg
            w-full sm:w-auto
          "
        >
          View Projects
        </a>

        {/* Contact */}
        <a
          href="#contact"
          className="
            border-2
            border-white
            text-white
            px-7
            py-3.5
            rounded-xl
            font-semibold
            text-sm sm:text-base
            hover:bg-white
            hover:text-black
            transition-all
            duration-300
            w-full sm:w-auto
          "
        >
          Contact Me
        </a>

        {/* View Resume */}
        <a
          href="https://drive.google.com/file/d/1M3ujgnL4pKzFPSHGZjQpA5A6ATIPBT54/view?usp=drive_link"
          target="_blank"
          rel="noopener noreferrer"
          className="
            bg-gray-800
            border-2
            border-gray-700
            text-white
            px-7
            py-3.5
            rounded-xl
            font-semibold
            text-sm sm:text-base
            hover:bg-gray-700
            hover:border-gray-500
            transition-all
            duration-300
            w-full sm:w-auto
          "
        >
          View Resume
        </a>
      </div>
    </section>
  );
}

export default Hero;