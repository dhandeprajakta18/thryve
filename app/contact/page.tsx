
"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import "./ContactPage.css";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Enquiry",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `THRYVE Enquiry - ${formData.subject}`
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Enquiry: ${formData.subject}

Message:
${formData.message}`
    );

    window.location.href =
      `mailto:hello@thryve.com?subject=${subject}&body=${body}`;
  };

  return (
    <main className="contact-page">
      <Navbar />

      {/* HERO */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <h1>
            Every idea
            <br />
            begins with
            <br />
            <em>a conversation.</em>
          </h1>

          <p>
            Whether you have a creative vision, a question
            about our work or simply want to say hello,
            we'd love to hear from you.
          </p>

          <a href="#contact-form" className="contact-hero-link">
            Write to us
            <span />
          </a>
        </div>

        <div className="contact-hero-visual">
          <div className="contact-hero-image">
            <Image
              src="/images/about-studio.jpg"
              alt="The creative world of THRYVE"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div className="contact-hero-lotus">
            <Image
              src="/images/lotus-mark.png"
              alt=""
              width={65}
              height={65}
            />
          </div>
        </div>
      </section>

      {/* CONTACT AREA */}
      <section className="contact-main" id="contact-form">
        <div className="contact-information">
          <div className="contact-information-image">
            <Image
              src="/images/bespoke-detail.jpg"
              alt="Artistic details and handcrafted creations"
              fill
              sizes="(max-width: 768px) 100vw, 35vw"
            />
          </div>

          <div className="contact-information-copy">
            <h2>
              We'd love to
              <br />
              hear what's
              <br />
              <em>on your mind.</em>
            </h2>

            <p>
              Tell us about the things that inspire you.
              A bespoke idea, a creative collaboration or
              something you have been imagining for your home.
              Every conversation is a lovely place to begin.
            </p>
          </div>

          <div className="contact-details">
            <div className="contact-detail">
              <h3>Email</h3>
              <a href="mailto:hello@thryve.com">
                hello@thryve.com
              </a>
            </div>

            <div className="contact-detail">
              <h3>Instagram</h3>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Follow our creative journey
              </a>
            </div>
          </div>
        </div>

        {/* FORM */}
        <div className="contact-form-panel">
          <div className="contact-form-heading">
            <Image
              src="/images/lotus-mark.png"
              alt=""
              width={38}
              height={38}
            />

            <h2>
              Tell us a little
              <br />
              about your idea.
            </h2>

            <p>
              Fill in the details below and we'll look
              forward to connecting with you.
            </p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-name">Your name *</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="How should we address you?"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">Email address *</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="Your email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-phone">Phone number</label>
              <input
                id="contact-phone"
                type="tel"
                name="phone"
                placeholder="Your contact number"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-subject">
                What brings you here?
              </label>

              <select
                id="contact-subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
              >
                <option>General Enquiry</option>
                <option>Art & Paintings</option>
                <option>Furniture & Décor</option>
                <option>Lighting</option>
                <option>Wall Murals</option>
                <option>Bespoke Creation</option>
                <option>Collaboration</option>
              </select>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Your message *</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="We'd love to know what you're imagining..."
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="contact-submit">
              Send your enquiry
              <span />
            </button>

            <p className="contact-form-note">
              Your message will open in your default email application.
            </p>
          </form>
        </div>
      </section>

      {/* CLOSING */}
      <section className="contact-closing">
        <div className="contact-closing-watermark">
          <Image
            src="/images/lotus-symbol.png"
            alt=""
            fill
          />
        </div>

        <div className="contact-closing-content">
          <Image
            src="/images/lotus-mark.png"
            alt=""
            width={55}
            height={55}
          />

          <h2>
            We look forward
            <br />
            to <em>creating with you.</em>
          </h2>

          <p>
            Artfully made. Thoughtfully lived.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
