import { motion } from "framer-motion";
import bgImage from "../assets/medical-bg.jpg";

export default function Hero() {
  return (
    <motion.section
      id="home"
      initial={{ opacity: 0, y: 40, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="relative h-[80vh] w-full pt-20 bg-teal-100 hover:shadow-2xl hover:scale-[1.01] transition-all duration-500"
    >
      {/* Background Image */}
      <motion.div
        className="absolute inset-0 bg-center bg-no-repeat bg-cover"
        style={{
          backgroundImage: `url(${bgImage})`,
        }}
        animate={{
          y: [0, -15, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      ></motion.div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-teal-800/60"></div>

      {/* Text Content */}
      <div className="relative max-w-4xl mx-auto px-6 text-white flex flex-col justify-center h-full">
        {/* Headline */}
        <motion.h1
          className="text-4xl md:text-5xl font-extrabold leading-tight mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Empowering Health Choices for a Vibrant Life Your Trusted ...
        </motion.h1>

        {/* Paragraph */}
        <motion.p
          className="text-lg mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          Tikur Anbessa Specialized Hospital is dedicated to delivering advanced
          medical care with compassionate treatment and reliable health services
          across Ethiopia.
        </motion.p>

        {/* Button */}
        <motion.button
          className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-md text-lg font-semibold shadow-md w-fit"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          See Services
        </motion.button>
      </div>
    </motion.section>
  );
}
