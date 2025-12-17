import React from "react";

export default function FinalCTA() {
  return (
    <section
      id="contact"
      className="bg-gradient-to-r from-blue-700 via-indigo-600 to-blue-800 text-white py-20 px-6 text-center"
      data-aos="fade-up"
    >
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        Start Your Offshore Transformation Today
      </h2>

      <p className="max-w-3xl mx-auto text-lg md:text-xl text-blue-100 mb-10 leading-relaxed">
        Schedule a discovery call with our team to explore how Rapid Global Tech can
        simplify your operations, optimize costs, and empower your growth.
      </p>

      <div className="flex justify-center gap-6 flex-wrap">
        <button className="bg-white text-blue-800 hover:bg-blue-100 px-10 py-3 rounded-xl text-lg font-semibold shadow-lg">
          📞 Book Consultation
        </button>
        <button className="backdrop-blur-xl bg-white/10 border border-blue-200 hover:bg-white/20 px-10 py-3 rounded-xl text-lg font-semibold shadow-lg">
          📧 Contact Us
        </button>
      </div>
    </section>
  );
}
