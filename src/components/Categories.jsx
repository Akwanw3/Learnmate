import { motion } from "framer-motion";
import {
  Palette,
  Code,
  BarChart3,
  Brain,
  ShieldCheck,
} from "lucide-react";

const categories = [
  {
    id: 1,
    name: "UI/UX Design",
    color: "bg-pink-100",
    icon: <Palette className="w-10 h-10 text-pink-500" />,
  },
  {
    id: 2,
    name: "Web Development",
    color: "bg-blue-100",
    icon: <Code className="w-10 h-10 text-blue-500" />,
  },
  {
    id: 3,
    name: "Data Science",
    color: "bg-green-100",
    icon: <BarChart3 className="w-10 h-10 text-green-500" />,
  },
  {
    id: 4,
    name: "Artificial Intelligence",
    color: "bg-yellow-100",
    icon: <Brain className="w-10 h-10 text-yellow-500" />,
  },
  {
    id: 5,
    name: "Cyber Security",
    color: "bg-purple-100",
    icon: <ShieldCheck className="w-10 h-10 text-purple-500" />,
  },
];

const Categories = () => {
  return (
    <section className="px-8 md:px-20 py-16 bg-white">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-10"
      >
        Explore Top Categories
      </motion.h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
        {categories.map((category, index) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            viewport={{ once: true }}
            className={`${category.color} rounded-2xl p-6 text-center shadow hover:shadow-lg transition cursor-pointer`}
          >
            <div className="flex justify-center">{category.icon}</div>
            <h3 className="mt-4 font-semibold text-gray-800">{category.name}</h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Categories;