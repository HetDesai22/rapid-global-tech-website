import React from "react";
import logo from "../assets/images/Primary_Clour.png"; // keep same path as you used

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gray-950 border-b border-white/10">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-3">
        {/* Logo + Name */}
        <div className="flex items-center gap-2">
          <img
            src={logo}
            alt="Rapid Global Tech Logo"
            className="h-9 w-auto rounded-md"
          />
          <span className="text-white font-semibold text-lg tracking-tight">
            Rapid Global Tech
          </span>
        </div>

        {/* Menu */}
        <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-200">
          <li className="hover:text-blue-400 cursor-pointer">
            <a href="/">Home</a>
          </li>
          <li className="hover:text-blue-400 cursor-pointer">
            <a href="/services">Services</a>
          </li>
          <li className="hover:text-blue-400 cursor-pointer">
            <a href="/about">About Us</a>
          </li>
          <li className="hover:text-blue-400 cursor-pointer">
            <a href="/why-choose-us">Why Choose Us</a>
          </li>
          <li className="hover:text-blue-400 cursor-pointer">
            <a href="/contact">Contact</a>
          </li>
        </ul>

        {/* CTA */}
        <button className="hidden md:inline-flex bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg shadow-lg">
          Book Consultation
        </button>
      </div>
    </nav>
  );
}
