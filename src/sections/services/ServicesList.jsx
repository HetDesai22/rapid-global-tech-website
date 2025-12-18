// 👉 STEP 1: DEFINE DATA FIRST
const services = [
  {
    title: "🛒 Procurement & Pricing Management",
    desc:
      "Supplier communication, cost analysis, replenishment planning, and margin visibility.",
    items: [
      "Supplier price file management",
      "PO creation and follow-up",
      "Price-list and margin analysis",
      "Supplier performance tracking",
    ],
  },
  {
    title: "💰 Finance & Accounting Support",
    desc:
      "End-to-end accounting operations integrated with your ERP.",
    items: [
      "Accounts payable / receivable",
      "Bank reconciliation",
      "Treasury support",
      "Budget vs actual analysis",
    ],
  },
  {
    title: "📦 Export & Logistics Operations",
    desc:
      "Complete export documentation and freight coordination.",
    items: [
      "Export invoices & packing lists",
      "Shipment coordination",
      "EUR1 / COO documentation",
      "Supplier & customer liaison",
    ],
  },
  {
    title: "🧾 Data & Catalogue Management",
    desc:
      "Accurate product data across ERP, catalogue, and e-commerce.",
    items: [
      "Cross-reference validation",
      "OEM & application updates",
      "Data normalization",
      "Product group management",
    ],
  },
  {
    title: "🖥️ ERP & Helpdesk Support",
    desc:
      "Reliable ERP and internal helpdesk support.",
    items: [
      "ERP report automation",
      "Ticket handling",
      "System configuration",
      "User documentation",
    ],
  },
  {
    title: "🤖 Automation & Analytics",
    desc:
      "Python-based automation and Power BI analytics.",
    items: [
      "Process Hub automation",
      "Excel / Power BI dashboards",
      "Data integrations",
      "Predictive analytics",
    ],
  },
];

// 👉 STEP 2: USE DATA BELOW
export default function ServicesList() {
  return (
    <section className="bg-gray-50 py-20 px-6">
      <div className="max-w-6xl mx-auto grid gap-12">
        {services.map((service, i) => (
          <div
            key={i}
            className="bg-white p-10 rounded-2xl shadow border"
            data-aos="fade-up"
            data-aos-delay={i * 120}
          >
            <h3 className="text-2xl font-bold text-blue-700 mb-4">
              {service.title}
            </h3>

            <p className="text-gray-700 mb-6">
              {service.desc}
            </p>

            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              {service.items.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
