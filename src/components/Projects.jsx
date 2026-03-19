import { motion } from "framer-motion";

const projects = [
  {
    title: "Women Safety Smart Necklace",
    desc: "IoT based emergency alert system",
  },
  {
    title: "Swastya Setu Health Website",
    desc: "Health tracking web application",
  },
  {
    title: "Depression Detection using ECG",
    desc: "Machine learning health project",
  },
  {
    title: "Energy Economy Prediction",
    desc: "ML for electric buses",
  },
  {
    title: "Student Management System",
    desc: "Full stack project",
  },
];

export default function Projects() {
  return (
    <div className="min-h-screen bg-darkbg text-white py-20">

      <h2 className="text-4xl text-center text-cyan-400 mb-12">
        Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-10 px-10">

        {projects.map((p, i) => (

          <motion.div
            key={i}
            whileHover={{ scale: 1.07, rotateX: 5, rotateY: 5 }}
            className="glass glow border border-cyan-400 rounded-xl p-6"
          >

            <h3 className="text-xl text-cyan-300 mb-2">
              {p.title}
            </h3>

            <p className="text-purple-300 mb-4">
              {p.desc}
            </p>

            <div className="flex gap-4">

              <button className="px-4 py-2 border border-cyan-400 rounded-lg glow">
                View
              </button>

              <button className="px-4 py-2 border border-purple-400 rounded-lg glow">
                GitHub
              </button>

            </div>

          </motion.div>

        ))}

      </div>

    </div>
  );
}