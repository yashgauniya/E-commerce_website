import React, { useState } from "react";
import Layout from "../component/Layout";

function ContactUs() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Form Submitted:", form);
    alert("Thank you for contacting us!");
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <Layout>
      <section className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      <div className="max-w-5xl w-full bg-white rounded-2xl shadow-xl overflow-hidden grid md:grid-cols-2">
        
        {/* Left Section - Contact Form */}
        <div className="p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Contact Us</h2>
          <p className="text-gray-500 mb-4">
            We'd love to hear from you! Fill out the form and we’ll get back to you soon.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Your Name"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                placeholder="Write your message..."
                rows="4"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-all duration-300"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Right Section - Contact Info */}
        <div className="bg-blue-800 text-white flex flex-col justify-center p-8">
          <h3 className="text-2xl font-semibold mb-4">Get in Touch</h3>
          <p className="text-indigo-100 mb-4">
            Have questions about our products or need help with your order? Reach out to us anytime.
          </p>

          <ul className="space-y-3">
            <li>
              📍 <span className="font-medium">Address:</span> 123 Market Street, New Delhi, India
            </li>
            <li>
              📞 <span className="font-medium">Phone:</span> +91 98765 43210
            </li>
            <li>
              ✉️ <span className="font-medium">Email:</span> support@uptownie.com
            </li>
          </ul>

          <div className="mt-6">
            <iframe
              title="map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.503964203005!2d77.21672187517412!3d28.61393998126502!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd35b6b7b2b3%3A0x2c2c1bcb40a1b917!2sNew%20Delhi%2C%20India!5e0!3m2!1sen!2sin!4v1700000000000"
              width="100%"
              height="200"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
    </Layout>
  );
}

export default ContactUs;
