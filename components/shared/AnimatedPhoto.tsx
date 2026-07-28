"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const AnimatedPhoto = () => {
  return (
    <div className="relative mx-auto flex h-[340px] w-[340px] items-center justify-center sm:h-[390px] sm:w-[390px]">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="absolute h-[260px] w-[260px] mix-blend-lighten sm:h-[300px] sm:w-[300px]"
      >
        <Image
          src="/aka.png"
          alt="Md. Nahid Hassan Akanto"
          priority
          quality={100}
          fill
          className="object-contain"
        />
      </motion.div>

      <motion.svg
        className="h-full w-full"
        fill="transparent"
        viewBox="0 0 506 506"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.circle
          cx="253"
          cy="253"
          r="250"
          stroke="#34d399"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ strokeDasharray: "24 10 0 0" }}
          animate={{
            strokeDasharray: ["15 120 25 25", "16 25 92 72", "4 250 22 22"],
            rotate: [120, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
      </motion.svg>
    </div>
  );
};

export default AnimatedPhoto;
