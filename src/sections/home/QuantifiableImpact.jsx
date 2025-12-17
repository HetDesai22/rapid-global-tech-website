import React from "react";

export default function QuantifiableImpact() {
  const impactData = [
    {
      icon: "⏱",
      title: "Time Efficiency & Repeatability",
      text: "Our automation framework delivers up to 80% faster turnaround across recurring operational tasks such as stock replenishment, purchase-order forecasting, price-list preparation, cross-reference updates, and cost-file uploads.",
    },
    {
      icon: "📈",
      title: "Accuracy Improvement",
      text: "Through standardized SOPs, double-layer validation, and rule-based scripts, our automated processes deliver above 99% data consistency — regardless of who triggers the workflow.",
    },
    {
      icon: "🌍",
      title: "Global Responsiveness",
      text: "24×5 multi-time-zone execution enables same-day task completion for clients across the UK, EU, and North America with predictable output and zero downtime.",
    },
  ];

  return (
    <section
      className="bg-white py-20 px-6"
      data-aos="fade-up"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
        Quantifiable Impact
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {impactData.map((item, index) => (
          <div
            key={index}
            className="bg-gradient-to-b from-slate-900 to-slate-800 text-white rounded-2xl p-7 shadow-xl hover:-translate-y-1 hover:shadow-2xl transition-all"
          >
            <div className="text-4xl mb-3 text-center">{item.icon}</div>
            <h3 className="text-lg font-semibold mb-3 text-center">
              {item.title}
            </h3>
            <p className="text-sm text-slate-200 leading-relaxed">
              {item.text}
            </p>
          </div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto mt-12 text-center text-gray-700 text-lg leading-relaxed">
        In traditional setups, even routine reporting or replenishment requires trained personnel
        and can only be performed once a day due to workload constraints. With Rapid Global Tech’s
        automation-driven model, the same process can be executed any number of times, at any hour,
        by any authorized user — making operations faster, repeatable, and independent of individual availability.
      </div>
    </section>
  );
}
