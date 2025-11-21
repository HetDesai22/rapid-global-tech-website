import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300 py-12 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Company Info */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">
            Rapid Global Tech Pvt. Ltd.
          </h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            Vadodara, Gujarat, India
            <br />
            Email:{" "}
            <a
              href="mailto:hello@rapidglobal.tech"
              className="text-blue-400 hover:underline"
            >
              hello@rapidglobal.tech
            </a>
            <br />
            Website:{" "}
            <a
              href="https://www.rapidglobal.tech"
              className="text-blue-400 hover:underline"
            >
              www.rapidglobal.tech
            </a>
            <br />
            LinkedIn:{" "}
            <span className="text-blue-400">Rapid Global Tech</span>
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li className="hover:text-white cursor-pointer">
              <a href="#home">Home</a>
            </li>
            <li className="hover:text-white cursor-pointer">
              <a href="#services">Services</a>
            </li>
            <li className="hover:text-white cursor-pointer">
              <a href="#why">Why Offshore</a>
            </li>
            <li className="hover:text-white cursor-pointer">
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>

        {/* Tagline */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">
            Our Commitment
          </h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            From operations to automation — we make global business simpler.
            <br />
            <br />
            Delivering offshore excellence powered by people, process, and technology.
          </p>
        </div>
      </div>

      <div className="border-t border-gray-800 mt-10 pt-5 text-center text-xs text-gray-500">
        © Rapid Global Tech 2025. All rights reserved.
      </div>
    </footer>
  );
}