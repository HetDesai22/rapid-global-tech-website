export default function ContactHero() {
  return (
    <section className="pt-40 pb-24 bg-gradient-to-br from-gray-900 via-blue-900 to-black text-white text-center px-6">
      <h1
        className="text-4xl md:text-6xl font-extrabold max-w-5xl mx-auto"
        data-aos="fade-down"
      >
        Get in Touch
        <br />
        <span className="text-blue-400">
          Let’s Discuss Your Requirement
        </span>
      </h1>

      <p
        className="mt-8 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        Tell us about your requirement and our team will get back to you shortly.
      </p>
    </section>
  );
}
