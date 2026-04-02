import React, { useState } from "react";

export default function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Full name is required";

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email";
    }

    if (!formData.phone) {
      newErrors.phone = "Phone is required";
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = "Enter valid number";
    }

    if (!formData.message.trim())
      newErrors.message = "Message is required";

    return newErrors;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 🔥 TELEGRAM INTEGRATION ADDED HERE
  const sendFormData = async (data) => {
    const TOKEN = import.meta.env.VITE_TELEGRAM_TOKEN;
    const CHAT_ID = import.meta.env.VITE_CHAT_ID;

    const text = `
📩 New Form Submission:
👤 Name: ${data.name}
📧 Email: ${data.email}
📱 Phone: ${data.phone}
📝 Message: ${data.message}
    `;

    try {
      const res = await fetch(
        `https://api.telegram.org/bot${TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            chat_id: CHAT_ID,
            text: text,
          }),
        }
      );

      if (!res.ok) {
        throw new Error("Failed to send message");
      }

      return true;
    } catch (error) {
      console.log("Telegram Error:", error);
      throw error;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      await sendFormData(formData); // 🔥 direct telegram call

      setSuccess("Submitted successfully");

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (err) {
      setSuccess("❌ Failed to send. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center">

      {/* Container */}
      <div className="w-full px-3 sm:px-4 md:px-6 lg:px-0">

        {/* Card */}
        <div className="
          w-full 
          max-w-[95%] 
          sm:max-w-md 
          mx-auto 
          bg-white/95 
          backdrop-blur-md 
          rounded-2xl 
          shadow-xl 
          p-4 
          sm:p-6
        ">

          <h2 className="text-xl sm:text-2xl font-bold text-center mb-2">
            Contact Us
          </h2>
          <p className="text-xs sm:text-sm text-center text-gray-500 mb-4">
            Fill the form below 📱
          </p>

          <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">

            {/* Name */}
            <div>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full text-sm sm:text-base px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border focus:ring-2 focus:ring-indigo-400 outline-none"
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1">{errors.name}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="w-full text-sm sm:text-base px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border focus:ring-2 focus:ring-indigo-400 outline-none"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className="w-full text-sm sm:text-base px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border focus:ring-2 focus:ring-indigo-400 outline-none"
              />
              {errors.phone && (
                <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
              )}
            </div>

            {/* Message */}
            <div>
              <textarea
                name="message"
                placeholder="Your Message"
                rows="3"
                value={formData.message}
                onChange={handleChange}
                className="w-full text-sm sm:text-base px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border focus:ring-2 focus:ring-indigo-400 outline-none resize-none"
              />
              {errors.message && (
                <p className="text-red-500 text-xs mt-1">{errors.message}</p>
              )}
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 sm:py-3 text-sm sm:text-base rounded-lg bg-indigo-600 text-white font-semibold active:scale-95 transition"
            >
              {loading ? "Submitting..." : "Submit"}
            </button>

            {/* Success */}
            {success && (
              <p className="text-green-600 text-center text-xs sm:text-sm mt-2">
                {success}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}