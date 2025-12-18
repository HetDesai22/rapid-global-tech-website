export default function WhyCTA() {
  return (
    <section className="bg-blue-900 text-white py-20 px-6 text-center">
      <h2
        className="text-3xl md:text-4xl font-bold mb-6"
        data-aos="zoom-in"
      >
        Start Your Offshore Plan
      </h2>

      <p
        className="text-blue-100 max-w-3xl mx-auto mb-8"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        Build structured, automated offshore operations with full visibility
        and measurable performance.
      </p>

      <div
        className="flex justify-center gap-6 flex-wrap"
        data-aos="fade-up"
        data-aos-delay="400"
      >
        <button className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold">
          Start Offshore Plan
        </button>
        <button className="bg-blue-600 px-8 py-3 rounded-lg font-semibold">
          Schedule Consultation
        </button>
      </div>
    </section>
  );
}
