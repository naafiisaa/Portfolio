import { useState } from "react";
import { FaEnvelope, FaPhone } from "react-icons/fa";
import Swal from "sweetalert2";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    Swal.fire({
      icon: "success",
      title: "Message Sent! 📩",
      text: "Thanks for reaching out. I’ll get back to you soon.",
      confirmButtonColor: "#f97316",
    });

    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="bg-black text-white py-20 px-6">
      <div className="lg:w-11/12 mx-auto grid md:grid-cols-2 gap-12 items-start">
        
        {/* Left side text */}
        <div>
          <p className="text-sm uppercase tracking-widest text-orange-400 mb-2">Contact</p>
          <h2 className="text-3xl md:text-4xl font-bold text-orange-500 mb-6">
            Have a project? Let’s talk!
          </h2>

          <div className="space-y-4 mb-6 text-base text-gray-300">
            <a
              href="mailto:nafisac45@gmail.com"
              className="flex items-center gap-3 hover:text-orange-400 transition"
            >
              <FaEnvelope /> nafisac45@gmail.com
            </a>
            <a
              href="tel:+880123456789"
              className="flex items-center gap-3 hover:text-orange-400 transition"
            >
              <FaPhone /> +880 1234 56789
            </a>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {["name", "email"].map((field) => (
            <input
              key={field}
              type={field === "email" ? "email" : "text"}
              name={field}
              value={formData[field]}
              onChange={handleChange}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              className="bg-[#1a1a1a] border border-gray-600 p-3 rounded-md text-white placeholder-gray-400 focus:border-orange-500 focus:ring-orange-500 focus:outline-none transition"
              required
            />
          ))}
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Message"
            rows="4"
            className="bg-[#1a1a1a] border border-gray-600 p-3 rounded-md text-white placeholder-gray-400 focus:border-orange-500 focus:ring-orange-500 focus:outline-none transition"
            required
          ></textarea>

          <button
            type="submit"
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-md shadow-[0_0_15px_#f97316] transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;




