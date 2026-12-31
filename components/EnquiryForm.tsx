
"use client";

import { useState, type FormEvent } from "react";

const classes = [
  "Nursery",
  "LKG",
  "UKG",
  ...Array.from({ length: 12 }, (_, i) => `Class ${i + 1}`),
];

export default function EnquiryForm() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    className: "",
    message: "",
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("");
    setSuccess(false);

    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
      setStatus("Please enter a valid 10-digit mobile number.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok || result.success !== true) {
        throw new Error(result.message || "Unable to submit enquiry.");
      }

      setSuccess(true);
      setStatus(
        "Thank you! Your enquiry has been submitted successfully. Our school team will contact you soon."
      );

      setForm({
        name: "",
        phone: "",
        email: "",
        className: "",
        message: "",
      });
    } catch (error) {
      setSuccess(false);
      setStatus(
        error instanceof Error
          ? error.message
          : "Unable to submit enquiry. Please try again."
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
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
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
            onChange={(e) =>
              setForm({
                ...form,
                phone: e.target.value.replace(/\D/g, "").slice(0, 10),
              })
            }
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
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />
        </label>

        <label>
          Class Applying For
          <select
            name="className"
            value={form.className}
            onChange={(e) =>
              setForm({ ...form, className: e.target.value })
            }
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
          onChange={(e) =>
            setForm({ ...form, message: e.target.value })
          }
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
          className={success ? "form-success" : "form-error"}
          role="status"
          aria-live="polite"
        >
          {status}
        </p>
      )}
    </form>
  );
}
