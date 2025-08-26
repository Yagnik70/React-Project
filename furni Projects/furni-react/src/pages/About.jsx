import React from "react";
import { Link } from "react-router-dom";

function About() {
  const teamMembers = [
    {
      name: "Lawson Arnold",
      role: "CEO, Founder, Atty.",
      description:
        "Separated they live in. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.",
      img: "public/img/person_1.jpg",
    },
    {
      name: "Jeremy Walker",
      role: "CEO, Founder, Atty.",
      description:
        "Separated they live in. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.",
      img: "public/img/person_2.jpg",
    },
    {
      name: "Patrik White",
      role: "CEO, Founder, Atty.",
      description:
        "Separated they live in. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.",
      img: "public/img/person_3.jpg",
    },
    {
      name: "Kathryn Ryan",
      role: "CEO, Founder, Atty.",
      description:
        "Separated they live in. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.",
      img: "public/img/person_4.jpg",
    },
  ];
  return (
    <>
      <section className="bg-[#3B5D50]">
        <div className="max-w-7xl mx-auto px-4 xl:px-10 py-12 md:py-16 lg:py-20 flex flex-col lg:flex-row items-center relative">
          <div className="lg:w-1/2 text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight mb-9">
              About Us
            </h1>
            <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
              Donec vitae odio quis nisl dapibus malesuada. ullam ac aliquet
              velit. Aliquam vulputate velit imperdiet dolor tempor tristique.
            </p>
            <div className="flex flex-col sm:flex-row justify-center py-3 lg:justify-start gap-4">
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

      <section className="bg-[#EFF2F1]  px-4 xl:px-10 py-5 xl:py-18 flex flex-col lg:flex-row items-center justify-center gap-8">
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

      <section className="px-4 xl:px-10 py-5">
        <div className="text-center  py-4 text-2xl font-semibold">Our Team</div>

         <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-10">
        {teamMembers.map((member, index) => (
          <div key={index} className="text-center">
            <img
              src={member.img}
              alt={member.name}
              className="w-full h-64 object-cover rounded-lg mb-4"
            />
            <h3 className="text-lg font-semibold underline mb-1">{member.name}</h3>
            <p className="text-gray-500 mb-2">{member.role}</p>
            <p className="text-gray-600 mb-3">{member.description}</p>
            <a href="#" className="text-blue-600 font-semibold hover:underline">
              Learn More
            </a>
          </div>
        ))}
      </div>
    </div>
      </section>
    </>
  );
}

export default About;
