const industries = [
  { name: "Automotive Aftermarket", desc: "Pricing, data, procurement" },
  { name: "Trading & Distribution", desc: "Supplier and logistics operations" },
  { name: "E-Commerce & Retail", desc: "Product data and pricing automation" },
  { name: "Manufacturing Support", desc: "Procurement and stock analysis" },
  { name: "Finance & Shared Services", desc: "Reconciliation and reporting" },
];

export default function Industries() {
  return (
    <section className="bg-white py-20 px-6 text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-10">
        Industries We Serve
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        {industries.map((item, i) => (
          <div key={i} className="border rounded-xl p-6 shadow">
            <h3 className="font-semibold text-lg mb-2">{item.name}</h3>
            <p className="text-gray-600 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
