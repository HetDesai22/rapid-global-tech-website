import React from "react";

export default function CoreValues() {
  const values = [
    {
      icon: "🧩",
      title: "Structured Offshore Teams",
      text: "Build full departments under our management — no need for recruitment or infrastructure setup.",
    },
    {
      icon: "⚙️",
      title: "Automation-Driven Efficiency",
      text: "Our in-house tools and Python-based automations eliminate repetitive manual work.",
    },
    {
      icon: "💡",
      title: "Transparent Performance",
      text: "Defined KPIs, daily reporting, and complete accountability for every process.",
    },
    {
      icon: "🌍",
      title: "Global Reliability",
      text: "Operating across multiple time zones with precision, speed, and consistency.",
    },
  ];

  return (
    <section
      className="bg-gradient-to-br from-gray-900 via-slate-900 to-black py-20 px-6 text-white"
      data-aos="fade-up"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
        Core Value Proposition
      </h2>
      <p className="text-center text-gray-300 max-w-3xl mx-auto mb-12 text-lg">
        A unique blend of skilled people, structured processes, and automation — designed to
        give you speed, accuracy, and visibility.
      </p>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {values.map((item, index) => (
          <div
            key={index}
            className="backdrop-blur-xl bg-white/5 border border-white/15 rounded-2xl p-7 text-center shadow-xl hover:shadow-2xl hover:-translate-y-1.5 transition-all"
            data-aos="zoom-in"
            data-aos-delay={100 * index}
          >
            <div className="text-4xl mb-3">{item.icon}</div>
            <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
            <p className="text-sm text-gray-200">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
