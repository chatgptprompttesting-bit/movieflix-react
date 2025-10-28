import React, { useState } from 'react';
import './Contact.css';
// Assuming the image path is correct
import contactImage from '../../assets/images/contact.jpg'; 

const Contact = () => {
    // 1. Initialize state to hold the form data
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    // 2. Handle changes in input fields
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };

    // 3. Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault(); // Prevents the default form page refresh

        // In a real application, you would send 'formData' to a server here (e.g., using fetch or Axios)
        
        console.log('Form Submitted!', formData); 
        
        // Simple success message for the user
        alert(`Thank you, ${formData.name}! Your message has been received.`);
        
        // Clear the form fields after submission
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <div className="contact-container">
            <div className="contact-image">
                <img src={contactImage} alt="Contact Us" />
            </div>
            
            {/* --- Contact Form Section --- */}
            <div className="contact-content">
                <h1>Get in Touch</h1>
                <p className="contact-intro">We'd love to hear from you! Fill out the form below and we'll get back to you shortly.</p>
                
                <form className="contact-form" onSubmit={handleSubmit}>
                    
                    <div className="form-group">
                        <label htmlFor="name">Your Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder='Enter Your Name'
                        />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                           placeholder='Enter Your Email-Id'

                        />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="message">Message</label>
                        <textarea
                            id="message"
                            name="message"
                            rows="5"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            placeholder='Enter Your Message'
                        />
                    </div>
                    
                    <button type="submit" className="submit-button">
                        Send Message
                    </button>
                </form>
            </div>
            {/* ----------------------------- */}
            
        </div>
    );
};

export default Contact;