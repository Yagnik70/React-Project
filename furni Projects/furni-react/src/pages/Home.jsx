import { Link } from "react-router-dom";

const Home = () => {
  
  
  return (
    <>
      <section className="bg-[#3B5D50]">
        <div className="max-w-7xl mx-auto px-4 xl:px-10 py-12 md:py-16 lg:py-20 flex flex-col lg:flex-row items-center relative">
          <div className="lg:w-1/2 text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight mb-4">
              Modern Interior <br /> Design Studio
            </h1>
            <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed mb-6 max-w-lg mx-auto lg:mx-0">
              Donec vitae odio quis nisl dapibus malesuada. ullam ac aliquet
              velit. Aliquam vulputate velit imperdiet dolor tempor tristique.
            </p>
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <Link
                to="/shop"
                className="bg-[#F9BF29] text-black font-semibold rounded-full px-10 py-3 hover:bg-yellow-500 transition"
              >
                Shop Now
              </Link>
              <Link
                to="/shop"
                className="border-2 border-gray-400 text-gray-200 rounded-full px-10 py-3 hover:border-white hover:text-white transition"
              >
                Explore
              </Link>
            </div>
          </div>

          <div
            className="
            w-full 
            sm:w-3/4 
            md:w-2/3 
            lg:w-1/2 
            flex justify-center 
            mt-8 lg:mt-0 
            lg:absolute lg:top-16 lg:right-0
          "
          >
            <img
              src="public/img/couch.png"
              alt="Couch"
              className="w-full max-w-md sm:max-w-lg lg:max-w-[650px] h-auto"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#EFF2F1] px-4 xl:px-10 py-5 flex flex-col xl:flex-row items-center justify-center lg:items-start gap-6 lg:gap-12">
        <div className="p-6 rounded-md flex flex-col flex-1 max-w-full xl:max-w-md ">
          <h2 className="text-3xl font-semibold leading-10 mb-3">
            Crafted with excellent material.
          </h2>
          <p className="text-gray-500 leading-7 mb-5">
            Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet
            velit. Aliquam vulputate velit imperdiet dolor tempor tristique.
          </p>
          <Link
            to="/shop"
            className="bg-gray-800 text-gray-200 rounded-full px-10 py-3 hover:bg-black font-semibold hover:text-white transition w-max"
          >
            Explore
          </Link>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="grid grid-cols-1  sm:grid-cols-3 xl:flex xl:flex-nowrap gap-6 justify-center items-center">
            <div className="group relative text-center cursor-pointer rounded-xl p-4 transition-colors duration-300 hover:bg-[#DCE5E4]">
              <div className="overflow-hidden rounded-md">
                <img
                  src="public/img/product-1.png"
                  alt="Nordic Chair"
                  className="w-[230px] h-[230px] mx-auto transition-transform duration-300 ease-in-out group-hover:scale-105 group-hover:-translate-y-2"
                />
              </div>
              <div className="mt-4 font-semibold">Nordic Chair</div>
              <div className="text-gray-700 mb-2">$50.00</div>
              <div
                className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-10 h-10 bg-black text-white flex items-center justify-center text-2xl font-bold rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer shadow-lg"
                title="Add to cart"
                onClick={() => alert("Nordic Chair added to cart!")}
              >
                +
              </div>
            </div>

            <div className="group relative text-center cursor-pointer rounded-xl p-4 transition-colors duration-300 hover:bg-[#DCE5E4]">
              <div className="overflow-hidden rounded-md">
                <img
                  src="public/img/product-2.png"
                  alt="Kruzo Aero Chair"
                  className="w-[230px] h-[230px] mx-auto transition-transform duration-300 ease-in-out group-hover:scale-105 group-hover:-translate-y-2"
                />
              </div>
              <div className="mt-4 font-semibold">Kruzo Aero Chair</div>
              <div className="text-gray-700 mb-2">$78.00</div>
              <div
                className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-10 h-10 bg-black text-white flex items-center justify-center text-2xl font-bold rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer shadow-lg"
                title="Add to cart"
                onClick={() => alert("Kruzo Aero Chair added to cart!")}
              >
                +
              </div>
            </div>

            <div className="group relative text-center cursor-pointer rounded-xl p-4 transition-colors duration-300 hover:bg-[#DCE5E4]">
              <div className="overflow-hidden rounded-md">
                <img
                  src="public/img/product-3.png"
                  alt="Ergonomic Chair"
                  className="w-[230px] h-[230px] mx-auto transition-transform duration-300 ease-in-out group-hover:scale-105 group-hover:-translate-y-2"
                />
              </div>
              <div className="mt-4 font-semibold">Ergonomic Chair</div>
              <div className="text-gray-700 mb-2">$43.00</div>
              <div
                className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-10 h-10 bg-black text-white flex items-center justify-center text-2xl font-bold rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer shadow-lg"
                title="Add to cart"
                onClick={() => alert("Ergonomic Chair added to cart!")}
              >
                +
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#EFF2F1]  px-4 xl:px-10 py-5 flex flex-col lg:flex-row items-center justify-center gap-8">
        <div className="flex-1">
          <h2 className="text-2xl font-semibold text-black">Why Choose Us</h2>
          <p className="text-gray-400 leading-7 py-3 max-w-lg">
            Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet
            velit. Aliquam vulputate velit imperdiet dolor tempor tristique.
          </p>

          <div className="py-10 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {[
              { img: "truck.svg", title: "Fast & Free Shipping" },
              { img: "bag.svg", title: "Easy to Shop" },
              { img: "support.svg", title: "24/7 Support" },
              { img: "return.svg", title: "Hassle Free Returns" },
            ].map((item, index) => (
              <div key={index}>
                <div className="relative mx-4">
                  <div className="h-8 w-8 rounded-full bg-[#CBD5D1]"></div>
                  <div className="absolute -top-1 -left-4">
                    <img
                      src={`public/img/${item.img}`}
                      alt=""
                      className="h-9"
                    />
                  </div>
                </div>
                <h3 className="text-sm pt-4 font-semibold">{item.title}</h3>
                <p className="text-gray-400 text-sm py-2 leading-6 max-w-xs">
                  Donec vitae odio quis nisl dapibus malesuada. Nullam ac
                  aliquet velit. Aliquam vulputate.
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className=" flex justify-center">
          <img
            src="public/img/why-choose-us-img.jpg"
            alt="Why Choose Us"
            className="w-full  max-w-md rounded-lg object-cover "
          />
        </div>
      </section>

      <section className="px-4 xl:px-10 py-10 bg-gray-50">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="flex gap-4 items-center bg-gray-50 p-4 rounded-2xl hover:bg-gray-100 transition">
            <img
              src="public/img/product-1.png"
              alt="Nordic Chair"
              className="w-24 h-24 object-contain rounded-2xl"
            />
            <div>
              <h3 className="font-bold text-lg">Nordic Chair</h3>
              <p className="text-gray-600 text-sm">
                Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio
              </p>
              <Link
                to="/shop"
                className="text-black font-medium hover:underline inline-block mt-2"
              >
                Read More
              </Link>
            </div>
          </div>

          <div className="flex gap-4 items-center bg-gray-50 p-4 rounded-2xl hover:bg-gray-100 transition">
            <img
              src="public/img/product-2.png"
              alt="Kruzo Aero Chair"
              className="w-24 h-24 object-contain rounded-2xl"
            />
            <div>
              <h3 className="font-bold text-lg">Kruzo Aero Chair</h3>
              <p className="text-gray-600 text-sm">
                Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio
              </p>
              <Link
                to="/shop"
                className="text-black font-medium hover:underline inline-block mt-2"
              >
                Read More
              </Link>
            </div>
          </div>

          <div className="flex gap-4 items-center bg-gray-50 p-4 rounded-2xl hover:bg-gray-100 transition">
            <img
              src="public/img/product-3.png"
              alt="Ergonomic Chair"
              className="w-24 h-24 object-contain rounded-2xl"
            />
            <div>
              <h3 className="font-bold text-lg">Ergonomic Chair</h3>
              <p className="text-gray-600 text-sm">
                Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio
              </p>
              <Link
                to="/shop"
                className="text-black font-medium hover:underline inline-block mt-2"
              >
                Read More
              </Link>
            </div>
          </div>
        </div>
      </section>
     

      <section className="px-4 xl:px-10 py-5 xl:py-50 bg-[#EFF2F1]">
        <div className="max-w-6xl mx-auto ">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800">Recent Blog</h2>{" "}
            <Link
              to="/blog"
              className="text-sm font-semibold text-gray-700 underline"
            >
              View All Posts
            </Link>
          </div>

          {/* Blog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Blog Card 1 */}
            <div>
              <img
                src="public/img/post-1.jpg"
                alt="First Time Home Owner Ideas"
                className="rounded-xl mb-4 w-full h-56 object-cover"
              />
              <h3 className="text-lg font-semibold text-gray-800">
                First Time Home Owner Ideas
              </h3>
              <p className="text-sm text-gray-500">
                by{" "}
                <span className="font-semibold text-gray-700">
                  Kristin Watson
                </span>{" "}
                on <span className="font-semibold">Dec 19, 2021</span>
              </p>
            </div>

            <div>
              <img
                src="public/img/post-2.jpg"
                alt="How To Keep Your Furniture Clean"
                className="rounded-xl mb-4 w-full h-56 object-cover"
              />
              <h3 className="text-lg font-semibold text-gray-800">
                How To Keep Your Furniture Clean
              </h3>
              <p className="text-sm text-gray-500">
                by{" "}
                <span className="font-semibold text-gray-700">Robert Fox</span>{" "}
                on <span className="font-semibold">Dec 15, 2021</span>
              </p>
            </div>

            <div>
              <img
                src="public/img/post-3.jpg"
                alt="Small Space Furniture Apartment Ideas"
                className="rounded-xl mb-4 w-full h-56 object-cover"
              />
              <h3 className="text-lg font-semibold text-gray-800">
                Small Space Furniture Apartment Ideas
              </h3>
              <p className="text-sm text-gray-500">
                by{" "}
                <span className="font-semibold text-gray-700">
                  Kristin Watson
                </span>{" "}
                on <span className="font-semibold">Dec 12, 2021</span>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
