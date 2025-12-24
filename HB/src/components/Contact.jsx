import React from "react";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted (frontend only)!");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8">Contact Us</h1>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
        {/* Contact Form */}
        <form
          className="bg-white p-6 rounded shadow-md flex flex-col gap-4"
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            placeholder="Name"
            className="p-2 border border-gray-300 rounded"
            required
          />
          <input
            type="email"
            placeholder="Email"
            className="p-2 border border-gray-300 rounded"
            required
          />
          <input
            type="text"
            placeholder="Subject"
            className="p-2 border border-gray-300 rounded"
            required
          />
          <textarea
            placeholder="Message"
            className="p-2 border border-gray-300 rounded"
            rows="5"
            required
          />
          <button
            type="submit"
            className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
          >
            Submit
          </button>
        </form>

        {/* Contact Details */}
        <div className="bg-white p-6 rounded shadow-md flex flex-col gap-4">
          <h2 className="text-xl font-semibold mb-2">Get in Touch</h2>
          <p>
            <strong>Email:</strong> info@hbsolarc.com
          </p>
          <p>
            <strong>Phone:</strong> +92 300 1234567
          </p>
          <p>
            <strong>Address:</strong> 123 Main Street, Lahore, Pakistan
          </p>

          <div className="flex gap-4 mt-4">
            <a
              href="#"
              target="_blank"
              className="text-blue-600 hover:text-blue-800"
            >
              <FaFacebook size={24} />
            </a>
            <a
              href="#"
              target="_blank"
              className="text-pink-500 hover:text-pink-700"
            >
              <FaInstagram size={24} />
            </a>
            <a
              href="#"
              target="_blank"
              className="text-blue-400 hover:text-blue-600"
            >
              <FaLinkedin size={24} />
            </a>
            <a
              href="#"
              target="_blank"
              className="text-blue-500 hover:text-blue-700"
            >
              <FaTwitter size={24} />
            </a>
          </div>

          {/* Google Map */}
          <div className="mt-6">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3315.241132123456!2d74.3587!3d31.5204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391904b0f9a5b1c9%3A0x9e2f8a9c1a123456!2sLahore%2C%20Pakistan!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              width="100%"
              height="200"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="Google Map"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
