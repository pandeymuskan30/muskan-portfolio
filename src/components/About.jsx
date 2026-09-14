function About() {
  return (
    <section
      id="about"
      className="
        w-full
        min-h-screen
        bg-gray-950
        text-white
        flex
        flex-col
        items-center
        px-5
        sm:px-8
        md:px-12
        pt-24
        pb-16
        sm:pt-28
        sm:pb-20
        md:pt-32
        md:pb-24
      "
    >
      <div className="w-full max-w-4xl">

        <h2
          className="
            text-4xl
            sm:text-5xl
            md:text-6xl
            font-bold
            mb-8
            text-center
            leading-tight
          "
        >
          <span className="text-purple-500">
            About Me
          </span>
        </h2>

        <p
          className="
            w-full
            text-center
            text-gray-200
            text-base
            sm:text-lg
            md:text-xl
            leading-7
            sm:leading-8
            md:leading-9
            font-normal
          "
        >
          I am a passionate Computer Science student with a strong interest in 
          Full Stack Web Development, Data Analytics, and AI-based applications. 
          I enjoy creating modern and scalable web applications using 
          React.js, Node.js, MongoDB, Python, SQL, and Tailwind CSS. 
          <br /><br /> 
          
          I love solving real-world problems through technology and continuously 
          improving my development skills by building projects and learning new 
          technologies. My goal is to become a skilled software developer and 
          create impactful digital solutions with clean UI and efficient backend systems. 
        </p>

      </div>
    </section>
  );
}

export default About;