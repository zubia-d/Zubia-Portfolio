import { useState } from "react";
import emailjs from "emailjs-com";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [responseMsg, setResponseMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResponseMsg("");

    try {
      await emailjs.send(
        "service_5i5iodb",
        "template_e81ye28",
        {
          name: form.name,
          email: form.email,
          message: form.message,
        },
        "UVjij5tXEQ-dLHjLX"
      );

      setResponseMsg("✅ Message sent successfully!");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
      setResponseMsg("❌ Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="Contact" className="p-10 max-w-2xl mx-auto">
      <h1 className="text-3xl text-white mb-6">Get in Touch</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          required
          className="w-full p-3 border text-white"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="email"
          placeholder="Your Email"
          required
          className="w-full p-3 border text-white"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <textarea
          placeholder="Your Message"
          required
          rows="4"
          className="w-full p-3 border text-white"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-purple-600 text-white"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>

        {responseMsg && (
          <p className="text-center text-sm text-gray-300">
            {responseMsg}
          </p>
        )}
      </form>
      <div className="m-auto my-10 text-center text-gray-400  text-lg">
        <p>
          Or Reach me at @dahrizubia222@gmail.com
        </p>
      </div>
    </div>
  );
}