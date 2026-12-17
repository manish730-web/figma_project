import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaHouse,
  FaLocationDot,
  FaPhone,
  FaClock,
} from "react-icons/fa6";

import Benefits from "../shop/Compare/Benefits/Benefits";
import "./Contact.css";
import contactbg from "../../assets/Gallery/shopbg.jpg";

function ContactBanner() {
  return (
    <section className="page-banner d-flex align-items-center justify-content-center text-center">

      <img src={contactbg}
        alt="Furniro showroom"
        className="page-banner-img"
      />

      <div className="page-banner-scrim"></div>

      <div className="position-relative z-1">

        <FaHouse className="contact-banner-icon mb-2" />

        <h1 className="display-5 fw-semibold mb-2">
          Contact
        </h1>

        <nav aria-label="breadcrumb">
          <ol className="breadcrumb justify-content-center mb-0">

            <li className="breadcrumb-item fw-semibold">
              <Link to="/" className="text-dark text-decoration-none">
                Home
              </Link>
            </li>

            <li className="breadcrumb-item active text-dark">
              Contact
            </li>

          </ol>
        </nav>

      </div>
    </section>
  );
}


function ContactInfo() {

  const details = [
    {
      icon: <FaLocationDot />,
      title: "Address",
      lines: [
        "236 5th SE Avenue, New York NY10000, United States",
      ],
    },
    {
      icon: <FaPhone />,
      title: "Phone",
      lines: [
        "Mobile: +(84) 546-6789",
        "Hotline: +(84) 456-6789",
      ],
    },
    {
      icon: <FaClock />,
      title: "Working Time",
      lines: [
        "Monday-Friday: 9:00 - 22:00",
        "Saturday-Sunday: 9:00 - 21:00",
      ],
    },
  ];

  return (
    <div className="d-flex flex-column gap-4 pt-2">

      {details.map((item) => (
        <div
          key={item.title}
          className="d-flex align-items-start gap-4"
        >

          <span className="contact-info-icon mt-1">
            {item.icon}
          </span>

          <div>
            <h3 className="h4 fw-medium mb-1">
              {item.title}
            </h3>

            {item.lines.map((line) => (
              <p key={line} className="mb-0 small contact-info-text">
                {line}
              </p>
            ))}
          </div>

        </div>
      ))}

    </div>
  );
}


function ContactForm() {

  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="d-flex flex-column gap-4">

      <div>
        <label htmlFor="contactName" className="form-label fw-medium mb-2">
          Your name
        </label>

        <input
          id="contactName"
          type="text"
          required
          placeholder="Abc"
          className="form-control contact-input"
        />
      </div>

      <div>
        <label htmlFor="contactEmail" className="form-label fw-medium mb-2">
          Email address
        </label>

        <input
          id="contactEmail"
          type="email"
          required
          placeholder="Abc@def.com"
          className="form-control contact-input"
        />
      </div>

      <div>
        <label htmlFor="contactSubject" className="form-label fw-medium mb-2">
          Subject
        </label>

        <input
          id="contactSubject"
          type="text"
          placeholder="This is an optional"
          className="form-control contact-input"
        />
      </div>

      <div>
        <label htmlFor="contactMessage" className="form-label fw-medium mb-2">
          Message
        </label>

        <textarea
          id="contactMessage"
          required
          placeholder="Hi! i'd like to ask about"
          className="form-control contact-textarea"
        />
      </div>

      <div className="pt-2">
        <button type="submit" className="btn btn-contact-submit">
          Submit
        </button>
      </div>

      {submitted && (
        <div className="alert alert-success mb-0">
          Message sent! Our team will get back to you shortly.
        </div>
      )}

    </form>
  );
}


function Contact() {
  return (
    <main>

      <ContactBanner />

      <section className="container contact-section py-5 my-3">

        <div className="text-center mx-auto contact-heading mb-5">

          <h2 className="fw-semibold mb-2">
            Get In Touch With Us
          </h2>

          <p className="small mb-0">
            For More Information About Our Product & Services.
            Please Feel Free To Drop Us An Email. Our Staff Always
            Be There To Help You Out. Do Not Hesitate!
          </p>

        </div>

        <div className="row g-5 pt-3">

          <div className="col-12 col-md-5">
            <ContactInfo />
          </div>

          <div className="col-12 col-md-7">
            <ContactForm />
          </div>

        </div>

      </section>

      <Benefits />

    </main>
  );
}

export default Contact;