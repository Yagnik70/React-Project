import { useState, useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { FaRegUser } from "react-icons/fa6";
import { IoCartOutline } from "react-icons/io5";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { cart } = useContext(CartContext);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "About Us", path: "/about" },
    { name: "Blog", path: "/blog" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <header className="bg-[#3B5D50] shadow-md w-full ">
      <div className="max-w-7xl mx-auto px-4 sm:px-10 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-white">
          Furni<span className="text-white">.</span>
        </Link>

        <nav className="hidden md:flex gap-8 items-center font-medium">
          {navLinks.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`relative transition-colors duration-300  ${
                  isActive ? "text-white" : "text-gray-400 hover:text-white"
                }
                  after:content-[''] after:absolute after:left-0 after:bottom-0 pb-1 after:w-full after:h-[2px] after:bg-yellow-500 
                  after:origin-left after:transition-transform after:duration-300
                  ${
                    isActive
                      ? "after:scale-x-100"
                      : "after:scale-x-0 hover:after:scale-x-100"
                  }
                `}
              >
                {item.name}
              </Link>
            );
          })}

          <Link to="/login" >
         
          <FaRegUser className="text-white cursor-pointer" />
        </Link>

          <Link to="/cartitem" className="relative">
            <IoCartOutline className="text-white cursor-pointer" size={24} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
        </nav>

        <div className="flex items-center gap-4 md:hidden">
          <FaRegUser className="text-white cursor-pointer" />
          <Link to="/cartitem" className="relative">
            <IoCartOutline className="text-white cursor-pointer" size={26} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          <button onClick={toggleMenu}>
            {menuOpen ? (
              <HiOutlineX size={28} className="text-white" />
            ) : (
              <HiOutlineMenu size={28} className="text-white" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#3B5D50] px-4 pb-4 shadow-md">
          <nav className="flex flex-col gap-4 text-white font-medium">
            {navLinks.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={toggleMenu}
                  className={isActive ? "text-yellow-400" : ""}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
