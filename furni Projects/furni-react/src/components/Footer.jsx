import React from "react";
import { IoIosSend } from "react-icons/io";
import { MdOutlineEmail } from "react-icons/md";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";

function Footer() {
  return (
    <div>
      <footer className="px-4 xl:px-10 py-8 xl:mt-30 relative bg-gray-50 ">
        <div className="flex flex-col-reverse flex-wrap md:flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <div className="w-full lg:w-2/3">
            <div className="flex items-center gap-2 py-3 text-[#3B5D50] font-semibold">
              <MdOutlineEmail className="text-gray-400 text-2xl" />
              Subscribe to Newsletter
            </div>

            <div className="flex flex-col md:flex-row gap-4 md:gap-6 w-full">
              <input
                type="text"
                placeholder="Enter Your Name"
                className="border w-full md:w-auto py-3 pl-5 pr-10 rounded-xl"
              />
              <input
                type="text"
                placeholder="Enter Your Email"
                className="border w-full md:w-auto py-3 pl-5 pr-10 rounded-xl"
              />
              <button className="bg-[#3B5D50] px-6 py-3 rounded-xl flex items-center justify-center">
                <IoIosSend className="text-white text-2xl" />
              </button>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end w-full lg:w-1/3 xl:absolute xl:-top-30 xl:left-[700px]">
            <img
              src="public/img/sofa.png"
              alt="sofa"
              className="h-[200px] md:h-[250px] lg:h-[300px] object-contain"
            />
          </div>
        </div>
        <div className="py-10 flex flex-wrap justify-around  items-center ">
          {/* Brand + About */}
          <div className="xl:w-1/4 ">
            <div className="text-2xl font-semibold text-[#3B5D50]">Furni.</div>
            <div className="leading-7 py-4 text-gray-600">
              Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio
              quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam
              vulputate velit imperdiet dolor tempor tristique. Pellentesque
              habitant
            </div>

            {/* Social Icons */}
            <div className="flex gap-3 mt-4 ">
              <div className="h-12 w-12 bg-gray-100 hover:bg-[#3B5D50] hover:text-white text-[#3B5D50] rounded-full flex justify-center items-center transition">
                <FaFacebookF />
              </div>
              <div className="h-12 w-12 bg-gray-100 hover:bg-[#3B5D50] hover:text-white text-[#3B5D50] rounded-full flex justify-center items-center transition">
                <FaTwitter />
              </div>
              <div className="h-12 w-12 bg-gray-100 hover:bg-[#3B5D50] hover:text-white text-[#3B5D50] rounded-full flex justify-center items-center transition">
                <FaInstagram />
              </div>
              <div className="h-12 w-12 bg-gray-100 hover:bg-[#3B5D50] hover:text-white text-[#3B5D50] rounded-full flex justify-center items-center transition">
                <FaLinkedin />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-16 py-5 xl:py-0">
            <div className="leading-8 xl:ml-20">
              <Link to="/about" className="block hover:text-[#3B5D50]">
                About us
              </Link>
              <Link to="/" className="block hover:text-[#3B5D50]">
                Home
              </Link>
              <Link to="/blog" className="block hover:text-[#3B5D50]">
                Blog
              </Link>
              <Link to="/contact" className="block hover:text-[#3B5D50]">
                Contact us
              </Link>
            </div>
            <div className="leading-9">
              <div className="hover:text-[#3B5D50] cursor-pointer">Support</div>
              <div className="hover:text-[#3B5D50] cursor-pointer">
                Knowledge base
              </div>
              <div className="hover:text-[#3B5D50] cursor-pointer">
                Live chat
              </div>
            </div>
            <div className="leading-8">
              <div className="hover:text-[#3B5D50] cursor-pointer">Jobs</div>
              <div className="hover:text-[#3B5D50] cursor-pointer">
                Our team
              </div>
              <div className="hover:text-[#3B5D50] cursor-pointer">
                Leadership
              </div>
              <div className="hover:text-[#3B5D50] cursor-pointer">
                Privacy Policy
              </div>
            </div>
            <div className="leading-8">
              <div className="hover:text-[#3B5D50] cursor-pointer">
                Nordic Chair
              </div>
              <div className="hover:text-[#3B5D50] cursor-pointer">
                Kruzo Aero
              </div>
              <div className="hover:text-[#3B5D50] cursor-pointer">
                Ergonomic Chair
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Footer;
