import React, { useState } from "react";
import { FaChevronDown, FaBars, FaTimes } from "react-icons/fa";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-black text-white shadow-md fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Top Bar */}
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <img
            src="https://img.freepik.com/free-vector/international-yoga-day-21st-june-vector-illustration_460848-13185.jpg?semt=ais_hybrid&w=740&q=80"
            alt="Logo"
            className="h-12 w-12 rounded-full cursor-pointer"
          />

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-10 font-semibold">
            <li className="hover:text-amber-400 cursor-pointer">Home</li>
            <li className="hover:text-amber-400 cursor-pointer">About</li>

            {/* Services Dropdown */}
            <li className="relative group cursor-pointer">
              <div className="flex items-center gap-1">
                Services
                <FaChevronDown className="text-xs group-hover:rotate-180 transition-transform" />
              </div>

              <ul className="absolute top-8 left-0 w-48 bg-black rounded-xl
                             opacity-0 invisible group-hover:visible group-hover:opacity-100
                             transition-all duration-200">
                <li className="px-4 py-2 hover:bg-white/10">Web Development</li>
                <li className="px-4 py-2 hover:bg-white/10">UI/UX Design</li>
                <li className="px-4 py-2 hover:bg-white/10">Cloud & DevOps</li>
                <li className="px-4 py-2 hover:bg-white/10">AI Integrations</li>
              </ul>
            </li>

            <li className="hover:text-amber-400 cursor-pointer">Courses</li>
            <li className="hover:text-amber-400 cursor-pointer">Blog</li>
            <li className="hover:text-amber-400 cursor-pointer">Gallery</li>
            <li className="hover:text-amber-400 cursor-pointer">Products</li>
            <li className="hover:text-amber-400 cursor-pointer">Contact</li>
          </ul>

          {/* Mobile Menu Icon */}
          <button
            className="md:hidden text-xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden transition-all duration-300 overflow-hidden ${
            isOpen ? "max-h-96" : "max-h-0"
          }`}
        >
          <ul className="flex flex-col gap-4 py-4 font-medium">
            <li className="hover:text-amber-400">Home</li>
            <li className="hover:text-amber-400">About</li>
            <li className="hover:text-amber-400">Services</li>
            <li className="hover:text-amber-400">Courses</li>
            <li className="hover:text-amber-400">Blog</li>
            <li className="hover:text-amber-400">Gallery</li>
            <li className="hover:text-amber-400">Products</li>
            <li className="hover:text-amber-400">Contact</li>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Header;
