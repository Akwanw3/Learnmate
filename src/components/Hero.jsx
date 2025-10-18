import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-8 md:px-20 py-16 bg-gradient-to-b from-blue-50 to-white">
      
      {/* Left Text Section */}
      <div className="max-w-xl">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-extrabold text-gray-900 leading-tight"
        >
          Upgrade Your Skills with <span className="text-blue-600">LearnMate</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-4 text-lg text-gray-600"
        >
          Discover interactive courses designed to help you grow faster in design,
          development, and technology. Learn anywhere, anytime.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-8 bg-blue-600 text-white font-semibold py-3 px-6 rounded-full shadow hover:bg-blue-700 transition"
        >
          Get Started
        </motion.button>
      </div>

      {/* Right Illustration */}
      <motion.img
        src="https://images.pexels.com/photos/355952/pexels-photo-355952.jpeg?cs=srgb&dl=pexels-pixabay-355952.jpg&fm=jpg&_gl=1*1m0i2g8*_ga*MTc4OTk5NjgyLjE3NjA3ODk0NDQ.*_ga_8JE65Q40S6*czE3NjA3ODk0NDMkbzEkZzEkdDE3NjA3ODk1MjAkajU5JGwwJGgw"
        alt="Learning Illustration"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="w-[300px] h-[300px] rounded-full md:w-[400px] md:h-[400px] mt-10 md:mt-0 object-cover"
      />
    </section>
  );
};

export default Hero;