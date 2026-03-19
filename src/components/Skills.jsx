import { motion } from "framer-motion";

const skills = [
  "Python",
  "Machine Learning",
  "HTML",
  "CSS",
  "JavaScript",
  "Django",
  "MySQL",
  "GitHub",
  "Data Science",
  "IoT",
  "React",
  "Three.js",
];

export default function Skills() {
  return (
    <div className="min-h-screen bg-darkbg text-white py-20">

      <h2 className="text-4xl text-center text-cyan-400 mb-12">
        Skills
      </h2>

      <div className="grid md:grid-cols-4 gap-8 px-10">

        {skills.map((s, i) => (

          <motion.div
            key={i}
            whileHover={{ scale: 1.1, rotate: 2 }}
            className="glass glow border border-cyan-400 rounded-xl p-6 text-center"
          >

            <h3 className="text-lg text-purple-300">
              {s}
            </h3>

          </motion.div>

        ))}

      </div>

    </div>
  );
}