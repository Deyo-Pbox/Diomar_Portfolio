"use client";

import { useState, useRef } from "react";

export default function Contact() {
  const [formStatus, setFormStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleCloseContact = () => {
    const overlay = document.getElementById("contact-overlay");
    if (overlay) {
      overlay.classList.remove("show");
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setFormStatus("Sending...");

    const formData = new FormData(e.currentTarget);
    const data = {
      from_name: formData.get("from_name"),
      from_email: formData.get("from_email"),
      message: formData.get("message"),
    };

    try {
      // Using EmailJS
      const response = await fetch(
        "https://api.emailjs.com/api/v1.0/email/send",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            service_id: "service_l9xb62m",
            template_id: "template_xxhx6y9",
            user_id: "EzfBdtoTnYRtxhvAZ",
            template_params: data,
          }),
        }
      );

      if (response.ok) {
        setFormStatus("✅ Message sent successfully!");
        if (formRef.current) {
          formRef.current.reset();
        }
        setTimeout(() => setFormStatus(""), 3000);
      } else {
        setFormStatus("❌ Failed to send message. Try again later.");
      }
    } catch (error) {
      console.error("Error:", error);
      setFormStatus("❌ Failed to send message. Try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="contact-overlay" className="contact-overlay">
      <div className="contact-wrapper">
        <form ref={formRef} onSubmit={handleSubmit} className="contact-form">
          <h3>
            Send a <span>Message</span>
          </h3>
          <input
            type="text"
            name="from_name"
            placeholder="Your Name"
            required
          />
          <input
            type="email"
            name="from_email"
            placeholder="Your Email"
            required
          />
          <textarea
            name="message"
            rows={4}
            placeholder="Your Message"
            required
          />
          <button type="submit" disabled={isLoading}>
            {isLoading ? "Sending..." : "Send Message"}
          </button>
          <p
            id="form-status"
            className={formStatus.includes("✅") ? "success" : "error"}
          >
            {formStatus}
          </p>
        </form>
        <div className="contact-content">
          <button className="close-btn" onClick={handleCloseContact}>
            ×
          </button>
          <h3>
            Contact <span>Me</span>
          </h3>
          <p>📞 Phone: +6398585851059</p>
          <p>
            ✉️ E-mail:{" "}
            <a href="mailto:dbmolina806.pbox@parsu.edu.ph">
              dbmolina806.pbox@parsu.edu.ph
            </a>
          </p>
          <p>
            📸 PitikniDm Page:{" "}
            <a
              href="https://web.facebook.com/profile.php?id=100088934104843"
              target="_blank"
              rel="noopener noreferrer"
            >
              Click Me
            </a>
          </p>
          <div className="social-icons">
            <a
              href="https://www.linkedin.com/in/your-linkedin-username/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-linkedin"></i>
            </a>
            <a
              href="https://www.instagram.com/myydeyomar/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-instagram"></i>
            </a>
            <a
              href="https://web.facebook.com/diomar.balasta.molina/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-facebook"></i>
            </a>
            <a
              href="https://www.youtube.com/@diomarmolina1034"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-youtube"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
