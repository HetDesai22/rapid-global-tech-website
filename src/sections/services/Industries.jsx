// 👉 STEP 1: DEFINE DATA
const industries = [
  {
    name: "Automotive Aftermarket",
    desc: "Pricing, data, procurement, and catalogue management",
  },
  {
    name: "Trading & Distribution",
    desc: "Supplier coordination, cost analysis, and logistics",
  },
  {
    name: "E-Commerce & Retail",
    desc: "Product data enrichment and pricing automation",
  },
  {
    name: "Manufacturing Support",
    desc: "Procurement, documentation, and stock analysis",
  },
  {
    name: "Finance & Shared Services",
    desc: "Reconciliation, reporting, and treasury operations",
  },
];

// 👉 STEP 2: USE DATA
export default function Industries() {
  return (
    <section className="bg-white py-20 px-6 text-center">
      <h2
        className="text-3xl md:text-4xl font-bold mb-10"
        data-aos="fade-up"
      >
        Industries We Serve
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        {industries.map((item, i) => (
          <div
            key={i}
            className="border rounded-xl p-6 shadow"
            data-aos="zoom-in"
            data-aos-delay={i * 100}
          >
            <h3 className="font-semibold text-lg mb-2">
              {item.name}
            </h3>
            <p className="text-gray-600 text-sm">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
