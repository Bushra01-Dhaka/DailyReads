import Link from "next/link";

const HeroBanner = () => {
  return (
    <section className="w-full  py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        
        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold  leading-tight">
          Discover Stories Across Every Interest
        </h1>

        {/* Paragraph */}
        <p className="mt-6 text-lg text-slate-200 max-w-3xl mx-auto">
          Explore thoughtfully written blogs on technology, fashion, food, health,
          fitness, and media. Stay informed, inspired, and entertained — all in one place.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/blog"
            className="px-6 py-3 bg-white text-black rounded-md hover:bg-gray-300 transition"
          >
            Read Blogs
          </Link>

          <Link
            href="/category/technology"
            className="px-6 py-3 border border-gray-300 text-white rounded-md hover:bg-gray-100 transition hover:text-black"
          >
            Explore Categories
          </Link>
          
        </div>

      </div>
    </section>
  );
};

export default HeroBanner;
