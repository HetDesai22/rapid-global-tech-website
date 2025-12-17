import React from "react";

export default function CostSavings() {
  const roles = [
    {
      icon: "🗂️",
      title: "Administrative / Non-Core Functions",
      examples: "Data entry, coordination, reporting, general support",
      saving: "≈ 70 %",
    },
    {
      icon: "📊",
      title: "Skilled Functional Specialists",
      examples: "Pricing analysts, finance executives, export coordinators, ERP helpdesk",
      saving: "≈ 75 %",
    },
    {
      icon: "🧠",
      title: "Highly Skilled / Technical Experts",
      examples: "Automation engineers, business analysts, system developers",
      saving: "≈ 80 %",
    },
  ];

  return (
    <section
      className="bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-900 py-20 px-6 text-white"
      data-aos="fade-up"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
        Transparent Savings — Tailored to Every Role Type
      </h2>

      <p className="max-w-3xl mx-auto text-center text-blue-100 text-lg mb-12">
        These savings include complete operational infrastructure — office space, systems,
        management, utilities, and employee benefits — ensuring no hidden overheads for our clients.
      </p>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {roles.map((role, index) => (
          <div
            key={index}
            className="backdrop-blur-xl bg-white/5 border border-white/20 rounded-2xl p-8 text-center shadow-xl hover:-translate-y-1 hover:shadow-2xl transition-all"
            data-aos="zoom-in"
            data-aos-delay={100 * index}
          >
            <div className="text-4xl mb-3">{role.icon}</div>
            <h3 className="text-lg font-semibold mb-2">{role.title}</h3>
            <p className="text-sm text-blue-100 mb-4">{role.examples}</p>
            <div className="text-3xl font-extrabold text-blue-300">
              {role.saving}
            </div>
          </div>
        ))}
      </div>

      <p className="text-center text-blue-100 max-w-4xl mx-auto mt-12 text-lg leading-relaxed">
        With our hybrid model of offshore manpower and process automation, clients not only save costs
        but also unlock capacity for strategic growth. Every hour saved and every process optimized
        translates into faster decision-making, stronger financial performance, and a more agile business.
      </p>

      <div className="text-center mt-10">
        <button className="bg-white text-blue-800 hover:bg-blue-100 px-10 py-3 rounded-xl text-lg font-semibold shadow-lg">
          👉 Get My Offshore Savings Report
        </button>
      </div>
    </section>
  );
}
