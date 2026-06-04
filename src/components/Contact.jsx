import { useState } from "react";
import emailjs from "@emailjs/browser";

import { FaGithub, FaLinkedin, FaMapMarkerAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { IoCall } from "react-icons/io5";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .send(
        "service_w46c16j",
        "template_zsvuso5",
        {
          name: form.name,
          email: form.email,
          message: form.message,
        },
        "Zgfb0TTHdGOJeYvvh"
      )
      .then(() => {
        alert("Message sent successfully!");

        setForm({
          name: "",
          email: "",
          message: "",
        });
      })
      .catch((error) => {
        console.log(error);
        alert("Failed to send message.");
      });
  };

  return (
    <section
      id="contact"
      className="bg-black text-white py-20 px-5 sm:px-10"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14">

        {/* Left Side */}
        <div>
          <form
            onSubmit={sendEmail}
            className="flex flex-col gap-7"
          >
            <div>
              <label className="block mb-3 text-lg">
                Your Name
              </label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full p-4 rounded-xl bg-[#2b2b2b] border border-gray-700 outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block mb-3 text-lg">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full p-4 rounded-xl bg-[#2b2b2b] border border-gray-700 outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block mb-3 text-lg">
                Message
              </label>

              <textarea
                rows="6"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                className="w-full p-4 rounded-xl bg-[#2b2b2b] border border-gray-700 outline-none focus:border-purple-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700 transition py-4 rounded-xl text-lg font-medium"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Right Side */}
        <div className="space-y-10">

          <div className="flex gap-4">
            <FaMapMarkerAlt className="text-purple-500 text-3xl mt-1" />

            <div>
              <h3 className="text-2xl font-semibold mb-2">
                Location
              </h3>

              <p className="text-gray-400 text-lg">
                Mumbai, Maharashtra
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <MdEmail className="text-purple-500 text-3xl mt-1" />

            <div>
              <h3 className="text-2xl font-semibold mb-2">
                Email Address
              </h3>

              <a
                href="mailto:pandeymuskancs232401@gmail.com"
                className="text-gray-400 text-lg hover:text-white"
              >
                pandeymuskancs232401@gmail.com
              </a>
            </div>
          </div>

          <div className="flex gap-4">
            <IoCall className="text-purple-500 text-3xl mt-1" />

            <div>
              <h3 className="text-2xl font-semibold mb-2">
                Phone Number
              </h3>

              <a
                href="tel:+919321634721"
                className="text-gray-400 text-lg hover:text-white"
              >
                +91 9321634721
              </a>
            </div>
          </div>

          <div className="pt-5">
            <h3 className="text-2xl font-semibold mb-5">
              Follow Me
            </h3>

            <div className="flex gap-5">

              <a
                href="https://github.com/pandeymuskan30"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-full bg-[#2b2b2b] flex items-center justify-center hover:bg-purple-600 transition"
              >
                <FaGithub className="text-2xl" />
              </a>

              <a
                href="https://www.linkedin.com/in/muskan-pandey-91a4012a7/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-full bg-[#2b2b2b] flex items-center justify-center hover:bg-purple-600 transition"
              >
                <FaLinkedin className="text-2xl" />
              </a>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;