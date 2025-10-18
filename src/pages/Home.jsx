import CourseCard from "../components/CourseCard";
import Hero from "../components/Hero";
import Categories from "../components/Categories";


const courses = [
  {
    title: "UI/UX Design Essentials",
    instructor: "Jane Doe",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Frontend Web Development",
    instructor: "John Smith",
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "JavaScript from Scratch",
    instructor: "Maria Lopez",
    rating: "4.9",
    image: "https://i.pinimg.com/1200x/06/7f/57/067f57a814ae1d61ac23ae91f0da5f69.jpg"
  },
];

export default function Home() {
  return (
    <div className="px-6 md:px-16 py-10 bg-gray-50">
      <Hero/>
      <Categories/>

      <section className="mt-16">
        <h2 className="text-2xl font-bold mb-6">Featured Courses</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <CourseCard key={index} {...course} />
          ))}
        </div>
      </section>
    </div>
  );
}