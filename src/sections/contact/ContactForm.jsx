import { useState } from "react";
import countries from "../../data/countries";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    country: "",
    purpose: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <section className="bg-gray-50 py-24 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">

        {/* FORM CARD */}
        <div
          className="bg-white p-10 rounded-3xl shadow-xl border"
          data-aos="fade-right"
        >
          <h2 className="text-3xl font-bold mb-6 text-gray-900">
            Send Us a Message
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Full Name
              </label>
              <input
                type="text"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="John Doe"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="+91 98765 43210"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="you@company.com"
              />
            </div>

            {/* Country */}
            <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Country
                </label>

                <select
                    name="country"
                    required
                    value={formData.country}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border border-gray-300 bg-white
                    focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                    outline-none transition
                    ${formData.country === "" ? "text-gray-400" : "text-gray-800"}`}
                >
                    {/* Placeholder */}
                    <option value="" disabled>
                    Select your country
                    </option>

                    {countries.map((country, index) => (
                    <option key={index} value={country} className="text-gray-800">
                        {country}
                    </option>
                    ))}
                </select>
            </div>

            {/* Purpose */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Purpose
              </label>
              <textarea
                name="purpose"
                rows="4"
                required
                value={formData.purpose}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Briefly describe your requirement"
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold text-lg transition"
            >
              Submit Enquiry
            </button>
          </form>
        </div>

        {/* MAP SECTION */}
        <div
          className="rounded-3xl overflow-hidden shadow-xl border h-[520px]"
          data-aos="fade-left"
        >
        <iframe
            title="Rapid Global Tech - Soham Arcade Surat"
            src="https://www.google.com/maps?q=Soham%20Arcade%20Surat%20Gujarat%20India&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
        </div>
      </div>
    </section>
  );
}
