import React from 'react';
import './Contact.css';
import contactImage from './assets/contact.jpg'; // ✅ Import image properly

const Contact = () => {
  return (
    <div className="contact-container">
      <div className="contact-image">

        <img src={contactImage} alt="Contact Us" />
      </div>
      <div className="contact-content">
        <h1>Contact Us</h1>
        <p>Email us at: <strong>support@movieflex.com</strong></p>
        <p>Phone: +1 (555) 123-4567</p>
        <p>Address: 123 Movie Street, Hollywood, CA</p>
      </div>
    </div>
  );
};

export default Contact;
