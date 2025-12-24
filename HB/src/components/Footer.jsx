import React from "react";
import { Instagram, Twitter, Facebook, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="  text-gray-800 pt-12 pb-10 px-4 sm:px-6 md:px-12 border-t border-gray-200 bg-gray-700">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Left – Logo + Text + Social */}
        <div className="col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <img
              src="Logo.jpg"
              alt="HB Solar Logo"
              className="w-20 h-20 object-contain"
            />
            <h1 className="text-2xl font-semibold text-gray-900">
              HB Solar Cleaning
            </h1>
          </div>

          <p className="text-[16px] text-[#777777] mb-6 max-w-md">
            We provide professional solar panel cleaning services to maximize
            your system’s efficiency, increase energy output, and protect your
            investment. Trusted, safe, and eco-friendly cleaning solutions.
          </p>

          <div className="flex gap-3">
            <a
              href="#"
              className="text-gray-900 hover:bg-green-100 p-2 rounded-full border border-gray-900 "
            >
              <Facebook size={18} />
            </a>

            <a
              href="#"
              className="text-gray-900 hover:bg-green-100 p-2 rounded-full border border-gray-900"
            >
              <Instagram size={18} />
            </a>

            <a
              href="#"
              className="text-gray-900 hover:bg-green-100 p-2 rounded-full border border-gray-900"
            >
              <Twitter size={18} />
            </a>

            <a
              href="#"
              className="text-gray-900 hover:bg-green-100 p-2 rounded-full border border-gray-900"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        {/* Middle Links */}
        {/* Middle Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10 col-span-2 md:mt-12 mt-0">
          <div>
            <h2 className="text-base font-bold mb-3 text-gray-900">Services</h2>
            <ul className="space-y-3 text-[18px] text-[#777777]">
              <li>
                <a href="#" className="hover:text-gray-900">
                  Solar Panel Cleaning
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-900">
                  Maintenance
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-900">
                  Inspection
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-base font-bold mb-3 text-gray-900">Company</h2>
            <ul className="space-y-3 text-[18px] text-[#777777]">
              <li>
                <a href="#" className="hover:text-green-700">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-700">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-700">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Right – Solar Image */}
      </div>

      {/* Footer Bottom */}
      <div className="text-center text-xs text-gray-500 mt-12">
        &copy; {new Date().getFullYear()} HB Solar Cleaning. All rights
        reserved.
      </div>
    </footer>
  );
};

export default Footer;
