import {
  FaTrophy,
  FaCertificate,
  FaUsers,
  FaExternalLinkAlt,
} from "react-icons/fa";

function Achievements() {
  return (
    <section
      id="achievements"
      className="bg-black text-white py-24 px-5 sm:px-10"
    >
      {/* Heading */}
      <div className="text-center mb-20">
        <h2 className="text-4xl sm:text-5xl font-bold mb-6">
          Achievements & Certifications
        </h2>

  
      </div>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">

        {/* Achievements */}
        <div className="bg-[#111111] border border-gray-800 rounded-3xl p-8 hover:border-purple-500 transition duration-300">

          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 rounded-2xl bg-purple-600 flex items-center justify-center">
              <FaTrophy className="text-2xl" />
            </div>

            <h3 className="text-3xl font-bold">
              Achievements
            </h3>
          </div>

          <div className="space-y-6">

            {/* Card */}
            <div className="bg-black border border-gray-800 rounded-2xl p-5">
              <h4 className="text-xl font-semibold mb-2">
                Academic Excellence
              </h4>

              <p className="text-gray-400 leading-7 mb-4">
                Secured 1st Rank in First Year Computer Science Examination.
              </p>

              <a
              href="https://drive.google.com/file/d/1XpAW7OjKXEpHlB70HeLqmczo_ni1luUk/view?usp=drive_link"
              target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300"
              >
                View Certificate
                <FaExternalLinkAlt />
              </a>
            </div>

            {/* Card */}
            <div className="bg-black border border-gray-800 rounded-2xl p-5">
              <h4 className="text-xl font-semibold mb-2">
                Academic Excellence
              </h4>

              <p className="text-gray-400 leading-7 mb-4">
                Secured 2nd Rank in Second Year Computer Science Examination.
              </p>

              <a
                href="https://drive.google.com/file/d/1s6olGXLeYK2HhGTpXbS9KVZMADgI7YND/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300"
              >
                View Certificate
                <FaExternalLinkAlt />
              </a>
            </div>

             <div className="bg-black border border-gray-800 rounded-2xl p-5">
              <h4 className="text-xl font-semibold mb-2">
                Academic Excellence
              </h4>

              <p className="text-gray-400 leading-7 mb-4">
                Secured 2nd Rank in Third Year Computer Science Examination.
              </p>

              <a
                href="https://drive.google.com/file/d/1jR99sfkqiE0a9pdn6sKTWSDVwN3Tdu6F/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300"
              >
                View Certificate
                <FaExternalLinkAlt />
              </a>
            </div>

            {/* Card */}
            <div className="bg-black border border-gray-800 rounded-2xl p-5">
              <h4 className="text-xl font-semibold mb-2">
                MVLU Hackathon
              </h4>

              <p className="text-gray-400 leading-7 mb-4">
                Secured 4th Position in MVLU Hackathon competition.
              </p>

              <a
                href="https://drive.google.com/file/d/1c-tBN-P4XD66039dEncCNSqn3-5cDpy9/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300"
              >
                View Certificate
                <FaExternalLinkAlt />
              </a>
            </div>

          </div>
        </div>

        {/* Certifications */}
        <div className="bg-[#111111] border border-gray-800 rounded-3xl p-8 hover:border-purple-500 transition duration-300">

          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 rounded-2xl bg-purple-600 flex items-center justify-center">
              <FaCertificate className="text-2xl" />
            </div>

            <h3 className="text-3xl font-bold">
              Certifications
            </h3>
          </div>

          <div className="space-y-6">

            <div className="bg-black border border-gray-800 rounded-2xl p-5">
              <h4 className="text-xl font-semibold mb-2">
                Prompt Engineering
              </h4>

              <p className="text-gray-400 leading-7 mb-4">
                Completed certification in AI Prompt Engineering.
              </p>

              <a
              href="https://drive.google.com/file/d/1m3NkcGsdpoqVcXl93_nwiTen3EdEfJx1/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300"
              >
                View Certificate
                <FaExternalLinkAlt />
              </a>
            </div>

            <div className="bg-black border border-gray-800 rounded-2xl p-5">
              <h4 className="text-xl font-semibold mb-2">
                Python 
              </h4>

              <p className="text-gray-400 leading-7 mb-4">
                Completed certification in Python
              </p>

              <a
              href="https://drive.google.com/file/d/1_FwfNew9P_IIocT0Afgu0uKsR7FuRz9D/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300"
              >
                View Certificate
                <FaExternalLinkAlt />
              </a>
            </div>


            <div className="bg-black border border-gray-800 rounded-2xl p-5">
              <h4 className="text-xl font-semibold mb-2">
                DBMS 
              </h4>

              <p className="text-gray-400 leading-7 mb-4">
                Completed certification in DBMS .
              </p>

              <a
              href="https://drive.google.com/file/d/1oV31KARqaBq_I08xACa284hvhJwSGSev/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300"
              >
                View Certificate
                <FaExternalLinkAlt />
              </a>
            </div>

          </div>
        </div>

        {/* Activities */}
        <div className="bg-[#111111] border border-gray-800 rounded-3xl p-8 hover:border-purple-500 transition duration-300">

          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 rounded-2xl bg-purple-600 flex items-center justify-center">
              <FaUsers className="text-2xl" />
            </div>

            <h3 className="text-3xl font-bold">
              Activities
            </h3>
          </div>

          <div className="space-y-6">

            <div className="bg-black border border-gray-800 rounded-2xl p-5">
              <h4 className="text-xl font-semibold mb-2">
                DLLE 
              </h4>

              <p className="text-gray-400 leading-7 mb-4">
                Successfully completed DLLE social activity programs.
              </p>

              <a
                href="https://drive.google.com/file/d/11Odl8kAidMOUawP8AcZfTd2FkMK0vU_B/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300"
              >
                View Certificate
                <FaExternalLinkAlt />
              </a>
            </div>

            <div className="bg-black border border-gray-800 rounded-2xl p-5">
              <h4 className="text-xl font-semibold mb-2">
                Volunteer Beach Clean-Up Drive
              </h4>

              <p className="text-gray-400 leading-7 mb-4">
                Participated in environmental awareness and clean-up drive.
              </p>

              <a
                href="https://drive.google.com/file/d/1351CG2-m41NfWbYm5h-nk88-k6unT185/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300"
              >
                View Certificate
                <FaExternalLinkAlt />
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Achievements;