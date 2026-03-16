import { useState } from "react";
import axios from "axios";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [responseMsg, setResponseMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResponseMsg("");

    try {
      const res = await axios.post("https://zubia-portfolio.onrender.com/Contact", form);
      setResponseMsg(res.data.message);
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
      setResponseMsg("❌ Something went wrong.");
    } finally {
      setLoading(false);
    }
  };
  return (
   <div id="Contact" className="p-6 sm:p-10 md:p-16 lg:p-24 rounded-lg max-w-7xl mx-auto my-10">
      <h1 className="text-2xl sm:text-3xl md:text-4xl text-white font-semibold  md:text-left">
        Get in Touch
      </h1>
       <span className="inline-block lg:w-3xl w-60 border-b-2 border-purple-600 mb-18 my-8"></span>
      


      {/* FORM */}
      <div className="max-w-2xl m-auto  ">
        <form
          onSubmit={handleSubmit}
          className="p-8 rounded-xl shadow-lg space-y-4"
        >
          <input
            type="text"
            placeholder="Your Name"
            required
            className="w-full p-3 border  focus:outline-none focus:ring-2 focus:ring-purple-500 text-white" 
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            type="email"
            placeholder="Your Email"
            required
            className="w-full p-3 border  focus:outline-none focus:ring-2 focus:ring-purple-500 text-white"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <textarea
            placeholder="Your Message"
            required
            rows="4"
            className="w-full p-3 border focus:outline-none focus:ring-2 focus:ring-purple-500 text-white"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          ></textarea>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3  text-white transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-purple-600 hover:bg-purple-700"
            }`}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

          {responseMsg && (
            <p className="text-center mt-4 text-sm text-gray-700 dark:text-gray-300">
              {responseMsg}
            </p>
          )}
        </form>
      </div> 
      <div className="text-center mt-22">
        <p className="text-white text-2xl ">Or reach me at </p>
        <p className="text-purple-500 text-2xl ">dahrizubia222@gmail.com</p>
      </div>
  
  </div>
); }
