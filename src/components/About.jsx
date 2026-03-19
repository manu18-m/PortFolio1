import { motion } from "framer-motion";
import { FaPython, FaDatabase, FaCloud, FaCode } from "react-icons/fa";
import { GiArtificialIntelligence } from "react-icons/gi";

export default function About() {
  return (
    <div className="min-h-screen bg-darkbg flex items-center justify-center px-6">

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="glass glow border border-cyan-400 rounded-2xl p-10 max-w-3xl text-center"
      >

        <h2 className="text-4xl text-cyan-400 mb-6">
          About Me
        </h2>

        <p className="text-lg text-purple-300">
          I am an engineering student passionate about Machine Learning,
          Artificial Intelligence, Web Development, and building real world
          problem solving systems. I love creating innovative technology
          projects using modern tools and futuristic UI.
        </p>


        {/* Icons */}

        <div className="flex justify-center gap-6 mt-8 text-3xl text-cyan-400">

          <FaPython />
          <GiArtificialIntelligence />
          <FaCode />
          <FaDatabase />
          <FaCloud />

        </div>

      </motion.div>

    </div>
  );
}