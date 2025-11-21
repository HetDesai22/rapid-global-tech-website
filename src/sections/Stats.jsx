import React from "react";

export default function Stats() {
  const stats = [
    {
      number: "9+",
      label: "Business Functions Managed",
      sub: "Procurement, Pricing, Finance, Logistics, Data, ERP",
    },
    {
      number: "50+",
      label: "Professionals",
      sub: "Experienced teams trained to global standards",
    },
    {
      number: "70%",
      label: "Average Cost Reduction",
      sub: "Proven offshore execution advantage",
    },
    {
      number: "Multi-Country",
      label: "Global Support",
      sub: "Clients across the UK, EU & global markets",
    },
  ];

  return (
    <section
      className="bg-white py-16 px-6"
      data-aos="fade-up"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
        Proven Results That Drive Confidence
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-blue-50 to-white border border-blue-100 rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition-shadow"
          >
            <h3 className="text-4xl font-extrabold text-blue-600">
              {item.number}
            </h3>
            <p className="text-sm font-semibold mt-3 text-gray-800">
              {item.label}
            </p>
            <p className="text-xs text-gray-500 mt-2">
              {item.sub}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
