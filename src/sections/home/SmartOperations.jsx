import React from "react";

export default function SmartOperations() {
  const deliverables = [
    {
      function: "Procurement & Pricing Support",
      outcome: "Manage suppliers, cost tracking, and margin analysis with accuracy.",
    },
    {
      function: "Finance & Accounting",
      outcome: "Treasury, management accounting, and reconciliation handled remotely.",
    },
    {
      function: "Export & Logistics",
      outcome: "Document preparation, freight coordination, and trade compliance.",
    },
    {
      function: "Data & Catalogue",
      outcome: "Cross-references, application updates, and product data accuracy.",
    },
    {
      function: "ERP & IT Support",
      outcome: "Remote helpdesk for system tickets and report generation.",
    },
    {
      function: "Automation & Analytics",
      outcome: "Process Hub workflows, dashboards, and Python-based integrations.",
    },
  ];

  return (
    <section
      id="services"
      className="bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 py-20 px-6 text-white"
      data-aos="fade-up"
    >
      <div className="max-w-5xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Smarter Operations for a Smarter World
        </h2>
        <p className="text-lg text-slate-200 leading-relaxed">
          Our offshore model is built on three pillars — People, Process, and Automation.
          Each project begins with a clear understanding of your workflow, measurable goals,
          and data-driven reporting systems, then combines skilled professionals with an
          automation layer to deliver consistent outcomes.
        </p>
      </div>

      <h3 className="text-2xl font-semibold text-center mb-6">
        What We Deliver
      </h3>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {deliverables.map((item, index) => (
          <div
            key={index}
            className="backdrop-blur-lg bg-white/5 border border-white/15 rounded-2xl p-6 shadow-xl hover:-translate-y-1.5 hover:shadow-2xl transition-all"
            data-aos="fade-up"
            data-aos-delay={100 * index}
          >
            <h4 className="text-xl font-bold text-blue-300 mb-2">
              {item.function}
            </h4>
            <p className="text-sm text-slate-100">{item.outcome}</p>
          </div>
        ))}
      </div>

      <div className="text-center mt-10">
        <button className="bg-blue-500 hover:bg-blue-600 text-white px-9 py-3 rounded-xl text-lg font-semibold shadow-lg">
          📘 Explore Full Services
        </button>
      </div>
    </section>
  );
}
