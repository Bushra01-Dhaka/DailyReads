import {
  FaLaptopCode,
  FaTshirt,
  FaUtensils,
  FaHeartbeat,
  FaDumbbell,
  FaFilm,
} from "react-icons/fa";

const Features = () => {
  const features = [
    {
      title: "Technology",
      icon: <FaLaptopCode size={28} />,
      posts: [
        "The Rise of Artificial Intelligence",
        "Best Programming Languages in 2026",
      ],
    },
    {
      title: "Fashion",
      icon: <FaTshirt size={28} />,
      posts: [
        "Minimal Fashion Trends This Year",
        "How to Build a Capsule Wardrobe",
      ],
    },
    {
      title: "Food",
      icon: <FaUtensils size={28} />,
      posts: [
        "Easy Healthy Meals for Busy Days",
        "Popular Street Foods Around the World",
      ],
    },
    {
      title: "Health",
      icon: <FaHeartbeat size={28} />,
      posts: [
        "Daily Habits for Better Mental Health",
        "Importance of Sleep for Body Recovery",
      ],
    },
    {
      title: "Fitness",
      icon: <FaDumbbell size={28} />,
      posts: [
        "Beginner Workout Plan at Home",
        "How Exercise Improves Mental Health",
      ],
    },
    {
      title: "Media",
      icon: <FaFilm size={28} />,
      posts: [
        "How Social Media Shapes Society",
        "Future of Streaming Platforms",
      ],
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Title */}
        <h2 className="text-3xl lg:text-4xl font-bold text-center text-gray-900">
          Explore Our Categories
        </h2>
        <p className="text-center text-gray-600 mt-3">
          Discover featured articles from different topics
        </p>

        {/* Grid */}
        <div className="grid gap-8 mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item, index) => (
            <div
              key={index}
              className="border rounded-lg p-6 hover:shadow-md transition"
            >
              {/* Icon + Title */}
              <div className="flex items-center gap-3 mb-4 text-gray-800">
                <span className="text-black">{item.icon}</span>
                <h3 className="text-xl font-semibold">{item.title}</h3>
              </div>

              {/* Blog Titles */}
              <ul className="space-y-2 text-gray-600">
                {item.posts.map((post, i) => (
                  <li key={i} className="hover:text-black cursor-pointer">
                    • {post}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;
