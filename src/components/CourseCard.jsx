import { BookOpen, Star } from "lucide-react";

const CourseCard = ({ title, instructor, rating, image }) => {
  return (
    <div className="bg-white rounded-2xl shadow hover:shadow-lg transition duration-300 overflow-hidden">
      <img src={image} alt={title} className="w-full h-44 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        <p className="text-sm text-gray-500 mb-2">{instructor}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-yellow-500">
            <Star size={16} />
            <span className="text-sm">{rating}</span>
          </div>
          <button className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-medium">
            <BookOpen size={16} /> Learn
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;