const pillars = [
  {
    title: "1️⃣ Proven Offshore Model",
    desc:
      "Built on over a decade of experience managing full-scale departments remotely with documented, measured, and continuously improved processes.",
  },
  {
    title: "2️⃣ Cost Efficiency with Structure",
    desc:
      "Realistic and transparent savings — 70% for administrative roles, 75% for skilled support, and 80% for highly technical functions.",
  },
  {
    title: "3️⃣ Automation Edge",
    desc:
      "Our in-house Process Hub minimizes manual effort across reporting, stock updates, data uploads, and documentation.",
  },
  {
    title: "4️⃣ Accuracy and Accountability",
    desc:
      "Structured SOPs, double-layer validation, KPI tracking, and daily reporting ensure precision and visibility.",
  },
  {
    title: "5️⃣ End-to-End Management",
    desc:
      "From hiring and training to supervision and reporting — everything is managed under one umbrella.",
  },
  {
    title: "6️⃣ Global Communication & Responsiveness",
    desc:
      "Multi-time-zone teams with dedicated account coordinators for real-time communication.",
  },
  {
    title: "7️⃣ Scalable, Flexible Engagements",
    desc:
      "Dedicated, Shared, Hybrid, or Project-Based models — scale without long-term commitments.",
  },
  {
    title: "8️⃣ Confidentiality & Data Security",
    desc:
      "Strict data protection and access control standards at every stage of engagement.",
  },
];

export default function WhyPillars() {
  return (
    <section className="bg-gray-50 py-20 px-6">
      <div className="max-w-6xl mx-auto grid gap-10">
        {pillars.map((item, i) => (
          <div
            key={i}
            className="bg-white p-8 rounded-2xl shadow border"
            data-aos="fade-up"
            data-aos-delay={i * 100}
          >
            <h3 className="text-xl md:text-2xl font-bold text-blue-700 mb-3">
              {item.title}
            </h3>
            <p className="text-gray-700">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
