import React, { useState } from 'react';

// Contact page component (probably should split styles later)
const Contact = () => {
  // form state
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  // not really using this array right now but leaving it here for later ideas
  const texts = ["Welcome to", "Contact Page", "Have a nice day!"];

  // update form values
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  // submit form
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", form);
    alert("Thanks for reaching out! We'll get back soon."); // more casual msg
    setForm({ name: "", email: "", message: "" }); // reset
  };

  return (
    <>
      {/* Top hero/banner */}
      <div style={{
        height: "60vh",
        width: "100%",
        marginTop: "55px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#1E3A5F",
        color: "white",
        flexDirection: "column"
      }}>
        <div style={{ textAlign: "center" }}>
          <h1 style={{ fontSize: "45px" }}>Welcome to the Contact Page</h1>
          <h5 style={{ opacity: 0.5 }}>Home &gt; Contact</h5>
        </div>
        <p>If you have any questions, feel free to reach out!</p>
      </div>

      {/* Contact form container */}
      <div style={{ margin: "70px auto", maxWidth: "640px" }}>
        <div
          data-scroll
          data-scroll-speed="-.05"
          style={{
            padding: "40px 20px",
            background: "#fff",
            borderRadius: "12px",
            boxShadow: "0 0 10px rgba(0,0,0,0.1)"
          }}
        >
          <h2 style={{ fontSize: "28px", marginBottom: "10px", textAlign: "center" }}>
            Let’s Connect
          </h2>
          <p style={{
            fontSize: "15px",
            marginBottom: "25px",
            textAlign: "center",
            color: "#555"
          }}>
            Got a question, feedback, or just wanna say hi? Drop a message below 👇
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
              style={{
                padding: "12px",
                fontSize: "16px",
                borderRadius: "6px",
                border: "1px solid #ccc"
              }}
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
              style={{
                padding: "12px",
                fontSize: "16px",
                borderRadius: "6px",
                border: "1px solid #ccc"
              }}
            />

            <textarea
              name="message"
              placeholder="What’s on your mind?"
              value={form.message}
              onChange={handleChange}
              rows="5"
              required
              style={{
                padding: "12px",
                fontSize: "16px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                resize: "vertical"
              }}
            />

            <button
              type="submit"
              style={{
                padding: "12px",
                fontSize: "16px",
                borderRadius: "6px",
                border: "none",
                background: "#f4a261",
                color: "white",
                cursor: "pointer",
                transition: "background 0.3s"
              }}
            >
              Send Message
            </button>
          </form>

          {/* Contact details */}
          <div style={{
            marginTop: "30px",
            fontSize: "15px",
            color: "#444",
            lineHeight: "1.6"
          }}>
            <p><strong>Email:</strong> support@zairasnaturals.com</p>
            <p><strong>Phone:</strong> +91 98765 43210</p>
            <p><strong>Address:</strong> 21, Nature Street, Coimbatore, Tamil Nadu – 641001</p>
            <p><strong>Hours:</strong> Mon to Fri, 10 AM – 6 PM (IST)</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
