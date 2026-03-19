import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  return (
    <div className="min-h-screen bg-darkbg flex items-center justify-center px-6">

      <div className="glass glow border border-cyan-400 rounded-2xl p-10 w-full max-w-3xl">

        <h2 className="text-4xl text-cyan-400 text-center mb-6">
          Contact Me
        </h2>


        {/* FORM */}

        <form className="flex flex-col gap-4">

          <input
            type="text"
            placeholder="Name"
            className="p-3 bg-transparent border border-cyan-400 rounded-lg text-white outline-none"
          />

          <input
            type="email"
            placeholder="Email"
            className="p-3 bg-transparent border border-cyan-400 rounded-lg text-white outline-none"
          />

          <textarea
            placeholder="Message"
            className="p-3 bg-transparent border border-cyan-400 rounded-lg text-white outline-none"
          />

          <motion.button
            whileHover={{ scale: 1.1 }}
            className="p-3 border border-purple-400 rounded-lg glow"
          >
            Send Message
          </motion.button>

        </form>


        {/* SOCIAL */}

        <div className="flex justify-center gap-6 mt-6 text-3xl text-cyan-400">

          <a href="https://github.com/" target="_blank">
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/koonmanoj18/"
            target="_blank"
          >
            <FaLinkedin />
          </a>

          <a href="mailto:yourmail@gmail.com">
            <FaEnvelope />
          </a>

        </div>

      </div>

    </div>
  );
}