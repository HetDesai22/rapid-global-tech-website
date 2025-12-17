import React from "react";

export default function ClientResults() {
  const results = [
    {
      client: "Trading Company (Europe)",
      outcome: "Reduced export processing time by 40%",
    },
    {
      client: "Retail Chain (Caribbean)",
      outcome: "Implemented cloud ERP, improving billing accuracy",
    },
    {
      client: "Procurement Partner (UK)",
      outcome: "Cut supplier management costs by 68%",
    },
  ];

  return (
    <section
      id="results"
      className="bg-white py-20 px-6"
      data-aos="fade-up"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
        Results That Speak for Themselves
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {results.map((item, index) => (
          <div
            key={index}
            className="bg-gradient-to-b from-slate-900 to-slate-800 text-white rounded-2xl p-7 shadow-xl hover:-translate-y-1 hover:shadow-2xl transition-all"
          >
            <h3 className="text-lg font-semibold text-blue-200 mb-3">
              {item.client}
            </h3>
            <p className="text-sm text-slate-100 leading-relaxed">
              {item.outcome}
            </p>
          </div>
        ))}
      </div>

      <p className="text-center text-gray-500 text-sm mt-8">
        (Company names omitted for confidentiality.)
      </p>
    </section>
  );
}
