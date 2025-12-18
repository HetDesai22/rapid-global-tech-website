import React from "react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-gray-900 text-white text-center px-6 pt-24">

      {/* Headline */}
      <h1 className="text-4xl md:text-6xl font-bold leading-tight max-w-4xl">
        Build Your Offshore Operations. Automate Your Processes. 
        <br />Scale Without Limits.
      </h1>

      {/* Subheadline */}
      <p className="text-lg md:text-xl text-gray-300 max-w-3xl mt-6">
        Rapid Global Tech helps international companies reduce operational costs and boost
        productivity by setting up fully managed offshore departments in India — seamlessly
        integrated with automation and data-driven reporting.
      </p>

      {/* Buttons */}
      <div className="flex gap-4 mt-10 flex-wrap justify-center">
        <Link to="/services">
          <button className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg text-lg font-semibold">
            Explore Services
          </button>
        </Link>

        <button className="bg-white text-gray-900 hover:bg-gray-200 px-8 py-3 rounded-lg text-lg font-semibold">
          Book a Consultation
        </button>
      </div>
    </section>
  );
}
