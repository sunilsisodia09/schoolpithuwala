
"use client";

import { useState, type FormEvent } from "react";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyOEo9HQN8K76nRAGozEykL_cgtYeBZqknnstmY9kZzKaz8GBBXudX-FF2AEBgHs7DR/exec";

const classes = [
  "Nursery",
  "LKG",
  "UKG",
  ...Array.from({ length: 12 }, (_, i) => `Class ${i + 1}`),
];

export default function EnquiryForm() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    className: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("");

    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
      setStatus("Please enter a valid 10-digit mobile number.");
      return;
    }

    setLoading(true);

    try {
      const data = new URLSearchParams();
      data.append("name", form.name);
      data.append("phone", form.phone);
      data.append("email", form.email);
      data.append("className", form.className);
      data.append("message", form.message);

      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        body: data,
      });

      setStatus(
        "Thank you! Your enquiry has been submitted. Our school team will contact you soon."
      );

      setForm({
        name: "",
        phone: "",
        email: "",
        className: "",
        message: "",
      });
    } catch {
      setStatus(
        "Unable to submit your enquiry. Please try again or contact the school directly."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="enquiry-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          Parent / Guardian Name
          <input
            name="name"
            type="text"
            placeholder="Your full name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Phone Number
          <input
            name="phone"
            type="tel"
            inputMode="numeric"
            maxLength={10}
            placeholder="10-digit mobile number"
            value={form.phone}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Email Address
          <input
            name="email"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
          />
        </label>

        <label>
          Class Applying For
          <select
            name="className"
            value={form.className}
            onChange={handleChange}
            required
          >
            <option value="" disabled>
              Select class
            </option>

            {classes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label>
        Message
        <textarea
          name="message"
          rows={4}
          placeholder="Tell us how we can help"
          value={form.message}
          onChange={handleChange}
        />
      </label>

      <button
        className="button button-primary"
        type="submit"
        disabled={loading}
      >
        {loading ? "Submitting..." : "Submit Enquiry"}
        <span>↗</span>
      </button>

      {status && (
        <p
          className="form-success"
          role="status"
          aria-live="polite"
        >
          {status}
        </p>
      )}
    </form>
  );
}
