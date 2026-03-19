import { motion } from "framer-motion";

import c1 from "../assets/certificates/AI FUNDAMENTALS.jpeg";
import c2 from "../assets/certificates/DEVOPS 1.0.jpeg";
import c3 from "../assets/certificates/Devops 2.0.jpeg";
import c4 from "../assets/certificates/FINALIST.jpeg";
import c5 from "../assets/certificates/GETTING STARTED WITH AI.jpeg";
import c6 from "../assets/certificates/HACKGR.jpeg";
import c7 from "../assets/certificates/IITH PARTICIPATION.jpeg";
import c8 from "../assets/certificates/JOB ESSENTIALS.jpeg";
import c9 from "../assets/certificates/OS Winner.jpeg";
import c10 from "../assets/certificates/PROJECT MANAGEMENT FUNDAMENTALS.jpeg";
import c11 from "../assets/certificates/SIH 2025.jpeg";
const certs = [c1, c2, c3, c4, c5, c6, c7, c8, c9, c10, c11];

export default function Certifications() {
  return (
    <div className="min-h-screen bg-darkbg text-white py-20">

      <h2 className="text-4xl text-center text-cyan-400 mb-10">
        Certifications
      </h2>

      <div className="grid md:grid-cols-3 gap-8 px-10">

        {certs.map((img, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="glass rounded-xl overflow-hidden border border-cyan-400 glow"
          >
            <img
              src={img}
              alt="certificate"
              className="w-full h-full object-cover"
            />
          </motion.div>
        ))}

      </div>

    </div>
  );
}