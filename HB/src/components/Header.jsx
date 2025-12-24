import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between px-4 py-3 text-white sticky top-0 z-50 bg-gray-800">
      {/* Logo + Title */}
      <div className="flex items-center gap-3">
        <img
          src="Logo.jpg"
          alt="HB"
          className="w-14 h-14 object-contain md:w-20 md:h-20"
        />
        <h1 className="text-lg md:text-2xl font-semibold">HB Solar Cleaning</h1>
      </div>

      {/* Desktop Menu */}
      <div className="hidden lg:flex items-center space-x-12 text-sm">
        <ul className="flex gap-10 font-sans text-[16px]">
          <li>
            <Link to="/" className="hover:text-green-600">
              Home
            </Link>
          </li>
          <li>
            <Link to="/product" className="hover:text-green-600">
              Product
            </Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-green-600">
              Contact Us
            </Link>
          </li>
        </ul>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden text-white focus:outline-none"
      >
        {isOpen ? <X size={26} /> : <Menu size={26} />}
      </button>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-16 left-0 w-full bg-gray-600 text-black shadow-md z-50">
          <ul className="flex flex-col items-center py-4 space-y-4 text-sm">
            <li>
              <a href="#" className="hover:text-green-600">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-green-600">
                Service
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-green-600">
                Contact Us
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
