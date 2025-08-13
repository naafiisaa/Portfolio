import { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaEnvelope, FaPhone } from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  useEffect(() => {
    AOS.init({ duration: 800, easing: "ease-in-out", once: true });
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    toast.success("Message sent! 📩 I’ll get back to you soon.", {
      style: {
        background: "#0f172a",
        color: "#fff",
        borderRadius: "12px",
        padding: "12px 16px",
      },
      iconTheme: {
        primary: "#3b82f6",
        secondary: "#fff",
      },
    });

    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="bg-black text-white py-20 px-10"
    >
      <Toaster position="top-right" reverseOrder={false} />

      <div className="Lg:w-11/12 px-10 mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Left Info */}
        <div data-aos="fade-right" className="space-y-6">
          <p className="text-sm uppercase tracking-widest text-blue-400">Contact</p>
          <h2 className="text-4xl font-bold leading-tight text-blue-500">
            Let’s Build Something Amazing
          </h2>
          <p className="text-gray-300 leading-relaxed">
            Whether you have a project idea, a question, or just want to say hello — my inbox is
            always open. I’ll get back to you as soon as possible.
          </p>

          <div className="mt-8 space-y-4">
            <a href="mailto:nafisac45@gmail.com" className="flex items-center gap-3 group">
              <FaEnvelope className="text-blue-400 group-hover:scale-110 transition-transform" />
              <span className="group-hover:text-blue-400 transition">nafisac45@gmail.com</span>
            </a>
            <a href="tel:+880123456789" className="flex items-center gap-3 group">
              <FaPhone className="text-blue-400 group-hover:scale-110 transition-transform" />
              <span className="group-hover:text-blue-400 transition">+880 1234 56789</span>
            </a>
          </div>
        </div>

        {/* Right Form */}
        <form
          data-aos="fade-left"
          onSubmit={handleSubmit}
          className="bg-[#0f172a] border border-blue-800 rounded-2xl p-10 shadow-lg shadow-blue-900/40 space-y-6"
        >
          <h3 className="text-3xl font-semibold mb-6 text-blue-400">Send me a message</h3>

          {["name", "email"].map((field) => (
            <div key={field}>
              <label className="block text-sm text-blue-300 mb-2">
                {field.charAt(0).toUpperCase() + field.slice(1)}
              </label>
              <input
                type={field === "email" ? "email" : "text"}
                name={field}
                value={formData[field]}
                onChange={handleChange}
                placeholder={`Enter your ${field}`}
                className="w-full bg-[#1e293b] border border-blue-700 p-4 rounded-lg text-white placeholder-white/60
                  focus:border-blue-400 focus:ring-1 focus:ring-blue-400 outline-none transition"
                required
              />
            </div>
          ))}

          <div>
            <label className="block text-sm text-blue-300 mb-2">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message..."
              rows="5"
              className="w-full bg-[#1e293b] border border-blue-700 p-4 rounded-lg text-white placeholder-white/60
                focus:border-blue-400 focus:ring-1 focus:ring-blue-400 outline-none transition"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-xl
              shadow-[0_0_20px_#3b82f6] transition font-semibold text-lg"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;








