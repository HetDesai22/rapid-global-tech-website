import React from "react";

export default function AboutPage() {
  return (
    <div className="pt-40">

      {/* HEADLINE SECTION */}
      <section
        className="bg-gradient-to-br from-gray-900 via-blue-900 to-black text-white py-24 px-6 text-center"
        data-aos="fade-up"
      >
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight max-w-5xl mx-auto">
          Proven Expertise in Global Offshore Operations
          <br />
          <span className="text-blue-400">and Business Process Automation</span>
        </h1>
      </section>

      {/* ABOUT SECTION */}
      <section
        className="bg-white py-20 px-6"
        data-aos="fade-up"
      >
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
            What started as a small offshore support initiative has grown into a complete ecosystem
            that empowers Western businesses to delegate non-core functions with confidence.
            <br /><br />
            Today, we deliver the same quality and precision that global enterprises expect — at a
            fraction of the cost — powered by structured teams, strong process design, and
            automation-led execution.
          </p>
        </div>
      </section>

      {/* MISSION SECTION */}
      <section
        className="bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-800 text-white py-20 px-6"
        data-aos="fade-up"
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
            Mission Statement
          </h2>
          <p className="text-lg md:text-xl text-blue-100 leading-relaxed text-center">
            To make offshore operations smarter, faster, and fully accountable through a perfect
            balance of people, process, and technology.
          </p>
        </div>
      </section>

      {/* VISION SECTION */}
      <section
        className="bg-white py-20 px-6"
        data-aos="fade-up"
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
            Vision Statement
          </h2>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed text-center">
            To be the world’s most trusted partner for building and managing offshore departments —
            enabling businesses to focus on growth while we handle the operational engine behind it.
          </p>
        </div>
      </section>

      {/* CORE VALUES */}
      <section
        className="bg-gradient-to-br from-gray-900 via-slate-900 to-black text-white py-20 px-6"
        data-aos="fade-up"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Our Core Values
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          
          {/* VALUE CARD */}
          <div className="backdrop-blur-xl bg-white/5 border border-white/15 rounded-2xl p-8 shadow-xl" data-aos="zoom-in">
            <h3 className="text-2xl font-semibold text-blue-300 mb-3">Reliability</h3>
            <p className="text-gray-200 text-sm leading-relaxed">
              We build systems that ensure consistent, high-quality output.
            </p>
          </div>

          <div className="backdrop-blur-xl bg-white/5 border border-white/15 rounded-2xl p-8 shadow-xl" data-aos="zoom-in" data-aos-delay="100">
            <h3 className="text-2xl font-semibold text-blue-300 mb-3">Transparency</h3>
            <p className="text-gray-200 text-sm leading-relaxed">
              Every process is measurable, visible, and reported.
            </p>
          </div>

          <div className="backdrop-blur-xl bg-white/5 border border-white/15 rounded-2xl p-8 shadow-xl" data-aos="zoom-in" data-aos-delay="200">
            <h3 className="text-2xl font-semibold text-blue-300 mb-3">Efficiency</h3>
            <p className="text-gray-200 text-sm leading-relaxed">
              We continuously simplify and automate to save time and cost.
            </p>
          </div>

          <div className="backdrop-blur-xl bg-white/5 border border-white/15 rounded-2xl p-8 shadow-xl" data-aos="zoom-in" data-aos-delay="300">
            <h3 className="text-2xl font-semibold text-blue-300 mb-3">Integrity</h3>
            <p className="text-gray-200 text-sm leading-relaxed">
              We work as an extension of your team — with full accountability.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
}
