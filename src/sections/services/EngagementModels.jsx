export default function EngagementModels() {
  return (
    <section className="bg-gray-50 py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2
          className="text-3xl md:text-4xl font-bold mb-10"
          data-aos="fade-up"
        >
          Engagement Models
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div
            className="p-6 bg-white border rounded-xl shadow"
            data-aos="fade-right"
          >
            <h3 className="font-semibold mb-2">
              Dedicated Offshore Team
            </h3>
            <p className="text-gray-600 text-sm">
              Full-time teams managed by Rapid Global Tech.
            </p>
          </div>

          <div
            className="p-6 bg-white border rounded-xl shadow"
            data-aos="fade-left"
          >
            <h3 className="font-semibold mb-2">
              Automation + Human Hybrid
            </h3>
            <p className="text-gray-600 text-sm">
              Automation-driven workflows with human supervision.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
