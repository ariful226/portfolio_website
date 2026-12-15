// Contact information and frontend demo form
import { useState } from "react";

function Contact() {

  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.target.reset();
  }

  return (
    <section id="contact" className="section-container section">

      <div className="section-heading">
        <h2>Contact <span>Me</span></h2>
      </div>

      <div className="contact-grid">

        <div className="contact-details">

          <h3>Get In Touch</h3>

          <p>
            Feel free to contact me for discussions,
            collaboration or learning opportunities.
          </p>

          <a href="mailto:arifulhaq.mu@gmail.com" className="contact-item">
            <span>✉️</span>
            <div>
              <small>Email</small>
              <strong>arifulhaq.mu@gmail.com</strong>
            </div>
          </a>

          <div className="contact-item">
            <span>📍</span>
            <div>
              <small>Location</small>
              <strong>Sylhet, Bangladesh</strong>
            </div>
          </div>

          <a href="https://github.com/ariful226" 
             target="_blank"
             rel="noopener noreferrer"
             className="contact-item">
            <span>💻</span>
            <div>
              <small>GitHub</small>
              <strong>Visit My GitHub Profile</strong>
            </div>
          </a>

          <a href="https://www.linkedin.com/in/ariful-haque-ab8399367"
             target="_blank"
             rel="noopener noreferrer"
             className="contact-item"
          >   
            <span>🔗</span>
            <div>
              <small>LinkedIn</small>
              <strong>Visit My LinkedIn Profile</strong>
            </div>
          </a>

        </div>

        <form className="contact-form" onSubmit={handleSubmit}>

          <h3>Send Me a Message</h3>

          <label htmlFor="contactName">Your Name</label>
          <input
            id="contactName"
            type="text"
            placeholder="Enter your name"
            required
          />

          <label htmlFor="contactEmail">Your Email</label>
          <input
            id="contactEmail"
            type="email"
            placeholder="Enter your email"
            required
          />

          <label htmlFor="contactMessage">Message</label>
          <textarea
            id="contactMessage"
            rows="5"
            placeholder="Write your message..."
            required
          ></textarea>

          <button type="submit" className="btn primary-btn">
            Submit Message →
          </button>

          {submitted && (
            <p className="success-message">
              Your message has been submitted in this demo form.
              It has not been sent to an email address.
            </p>
          )}

        </form>

      </div>

    </section>
  );
}

export default Contact;