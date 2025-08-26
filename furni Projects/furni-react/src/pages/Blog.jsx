import React from "react";
import { Link } from "react-router-dom";

function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: "First Time Home Owner Ideas",
      author: "Kristin Watson",
      date: "Dec 19, 2021",
      img: "/img/post-1.jpg",
      excerpt:
        "Tips and tricks for first-time homeowners to choose the perfect furniture and design their living space.",
    },
    {
      id: 2,
      title: "How To Keep Your Furniture Clean",
      author: "Robert Fox",
      date: "Dec 15, 2021",
      img: "/img/post-2.jpg",
      excerpt:
        "Learn easy methods to maintain and clean your furniture so it stays looking brand new.",
    },
    {
      id: 3,
      title: "Small Space Furniture Apartment Ideas",
      author: "Kristin Watson",
      date: "Dec 12, 2021",
      img: "/img/post-3.jpg",
      excerpt:
        "Creative furniture arrangement tips for maximizing space in small apartments.",
    },
  ];

  return (
    <>
      {/* Recent Blog Section */}
      <section className="px-4 xl:px-10 py-10 bg-[#EFF2F1]">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800">Recent Blog</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-10">
            {blogPosts.map((post) => (
              <div
                key={post.id}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <img
                  src={post.img}
                  alt={post.title}
                  className="w-full h-56 object-cover"
                />
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-gray-500 mb-3">
                    by{" "}
                    <span className="font-semibold text-gray-700">
                      {post.author}
                    </span>{" "}
                    on <span className="font-semibold">{post.date}</span>
                  </p>
                  <p className="text-gray-600 mb-3">{post.excerpt}</p>
                  <Link
                    to="/shop"
                    className="mt-auto bg-orange-500 text-white px-5 py-2 rounded hover:bg-orange-600 transition text-center"
                  >
                    Read More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Blog Posts Section */}
      <section className="px-4 xl:px-10 py-10 space-y-16 max-w-7xl mx-auto">
        {/* Gaming Chair */}
        <div className="flex flex-col lg:flex-row items-center gap-8">
          <img
            src="/img/blog-gamin-img-2.jpg"
            alt="Gaming Chair"
            className="w-full lg:w-1/2 h-auto max-h-64 object-contain rounded-lg"
          />
          <div className="lg:w-1/2 flex flex-col p-4">
            <h2 className="text-3xl font-bold mb-3">
              Top 5 Gaming Chairs You Must Try
            </h2>
            <p className="text-gray-700 mb-2">
              Comfort meets design—curated list for pro gamers and home offices.
            </p>
            <p className="text-gray-600 text-sm mb-4">
              Gaming chairs improve posture, reduce fatigue, and enhance your
              gaming experience. Here are the best picks combining ergonomic
              design with premium build quality.
            </p>
            <Link
              to="/shop"
              className="mt-auto bg-orange-500 text-white px-5 py-2 rounded hover:bg-orange-600 transition text-center"
            >
              Read More
            </Link>
          </div>
        </div>

        {/* Gaming Sofa */}
        <div className="flex flex-col lg:flex-row-reverse items-center gap-8">
          <img
            src="/img/blog-gamin-sofa-3.webp"
            alt="Gaming Sofa"
            className="w-full lg:w-1/2 h-auto max-h-64 object-contain rounded-lg"
          />
          <div className="lg:w-1/2 flex flex-col p-4">
            <h2 className="text-3xl font-bold mb-3">
              Top 5 Gaming Sofas You Should Have
            </h2>
            <p className="text-gray-700 mb-2">
              Lounge in style and comfort while gaming or streaming.
            </p>
            <p className="text-gray-600 text-sm mb-4">
              These gaming sofas provide perfect support for long sessions.
              Ergonomic design, premium materials, and a sleek look make them
              must-haves for gamers.
            </p>
            <Link
              to="/shop"
              className="mt-auto bg-orange-500 text-white px-5 py-2 rounded hover:bg-orange-600 transition text-center"
            >
              Read More
            </Link>
          </div>
        </div>

        {/* Office Chair */}
        <div className="flex flex-col lg:flex-row items-center gap-8">
          <img
            src="/img/blog-office-chair-2.jpg"
            alt="Office Chair"
            className="w-full lg:w-1/2 h-auto max-h-64 object-contain rounded-lg"
          />
          <div className="lg:w-1/2 flex flex-col p-4">
            <h2 className="text-3xl font-bold mb-3">
              Best Office Chairs for Productivity
            </h2>
            <p className="text-gray-700 mb-2">
              Ergonomic and stylish chairs for your home or office workspace.
            </p>
            <p className="text-gray-600 text-sm mb-4">
              Reduce back pain and boost focus with these top office chairs.
              Designed for comfort, durability, and professional aesthetics.
            </p>
            <Link
              to="/shop"
              className="mt-auto bg-orange-500 text-white px-5 py-2 rounded hover:bg-orange-600 transition text-center"
            >
              Read More
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Blog;
