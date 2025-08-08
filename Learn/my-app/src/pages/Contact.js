import React, { useState } from 'react';
import axios from 'axios';

import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const response = await axios.post('http://localhost:8080/api/contact', formData);
    console.log('Response:', response.data);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  } catch (error) {
    console.error('Error sending message:', error);
    alert('Something went wrong. Please try again later.');
  }
};


  return (
    <div className="contact-page">
      <h1>Contact Us</h1>
      {submitted && <p className="success-msg">Thank you! Your message has been sent.</p>}
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          Name:
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Email:
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Message:
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
        </label>
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
};

export default Contact;