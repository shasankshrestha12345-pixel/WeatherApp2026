import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  };

  const fieldStyle = { padding: "10px", fontSize: "16px", borderRadius: "5px" };

  return (
    <main style={{ padding: "30px 20px", textAlign: "center" }}>
      <h1>Contact Us</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          maxWidth: "480px",
          margin: "0 auto",
          textAlign: "left",
        }}
      >
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={form.name}
          onChange={handleChange}
          style={fieldStyle}
          required
        />

        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          style={fieldStyle}
          required
        />

        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows="5"
          value={form.message}
          onChange={handleChange}
          style={fieldStyle}
          required
        />

        <button
          type="submit"
          style={{
            padding: "12px",
            border: "none",
            borderRadius: "8px",
            background: "#222",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          Send Message
        </button>
      </form>

      {submitted && (
        <p role="status" style={{ marginTop: "16px", color: "green" }}>
          Thank you. Your message has been submitted.
        </p>
      )}
    </main>
  );
}