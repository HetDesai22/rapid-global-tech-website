import { useState } from "react";
import { CheckCircle } from "lucide-react"; // icon
import countries from "../../data/countries";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    country: "",
    purpose: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Submission failed");

      setSubmitted(true);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-gray-50 py-24 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">

        {/* LEFT CARD */}
        <div className="bg-white p-10 rounded-3xl shadow-xl border">

          {/* ✅ SUCCESS STATE */}
          {submitted ? (
            <div
              className="flex flex-col items-center justify-center text-center py-20"
              data-aos="zoom-in"
            >
              <CheckCircle className="text-green-500 w-20 h-20 mb-6" />
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                Thank You!
              </h2>
              <p className="text-gray-600 text-lg max-w-md">
                Your response has been recorded successfully.
                <br />
                Our team will get back to you shortly.
              </p>
            </div>
          ) : (
            <>
              {/* ❌ FORM STATE */}
              <h2 className="text-3xl font-bold mb-6 text-gray-900">
                Send Us a Message
              </h2>

              {error && (
                <div className="mb-4 p-3 rounded-lg bg-red-100 text-red-700 text-sm">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">

                {/* Full Name */}
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Full Name"
                  className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
                />

                {/* Phone */}
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
                />

                {/* Email */}
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
                />

                {/* Country */}
                <select
                  name="country"
                  required
                  value={formData.country}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg border bg-white
                  focus:ring-2 focus:ring-blue-500 outline-none
                  ${formData.country === "" ? "text-gray-400" : "text-gray-800"}`}
                >
                  <option value="" disabled>
                    Select your country
                  </option>
                  {countries.map((c, i) => (
                    <option key={i} value={c}>{c}</option>
                  ))}
                </select>

                {/* Purpose */}
                <textarea
                  name="purpose"
                  rows="4"
                  required
                  value={formData.purpose}
                  onChange={handleChange}
                  placeholder="Briefly describe your requirement"
                  className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
                />

                {/* Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-3 rounded-lg font-semibold text-lg transition
                  ${loading
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 text-white"}`}
                >
                  {loading ? "Submitting..." : "Submit Enquiry"}
                </button>
              </form>
            </>
          )}
        </div>

        {/* MAP */}
        <div className="rounded-3xl overflow-hidden shadow-xl border h-[520px]" data-aos="fade-left">
          <iframe
            title="Rapid Global Tech - Soham Arcade Surat"
            src="https://www.google.com/maps?q=Soham%20Arcade%20Surat%20Gujarat%20India&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>
  );
}