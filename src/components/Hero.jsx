import SpaceScene from "../three/SpaceScene";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

export default function Hero() {
  return (
    <div className="h-screen w-full relative overflow-hidden">

      {/* 3D BACKGROUND */}
      <div className="absolute inset-0">
        <SpaceScene />
      </div>

      {/* UI */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">

        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl font-bold text-cyan-400 drop-shadow-[0_0_20px_cyan]"
        >
          Manoj Kumar
        </motion.h1>


        {/* Typing animation */}

        <div className="mt-6 text-xl text-purple-400">

          <TypeAnimation
            sequence={[
              "Engineering Student",
              1000,
              "Machine Learning Developer",
              1000,
              "Full Stack Developer",
              1000,
              "AI Enthusiast",
              1000,
            ]}
            speed={50}
            repeat={Infinity}
          />

        </div>


        {/* Buttons */}

        <div className="flex gap-6 mt-10">

          <button className="px-8 py-3 border border-cyan-400 rounded-xl text-cyan-300 hover:bg-cyan-400 hover:text-black transition glow">
            Enter Portfolio
          </button>

          <button className="px-8 py-3 border border-purple-400 rounded-xl text-purple-300 hover:bg-purple-500 hover:text-white transition glow">
            View Projects
          </button>

        </div>

      </div>

    </div>
  );
}