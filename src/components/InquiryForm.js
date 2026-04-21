'use client';
import { useState } from 'react';

export default function InquiryForm() {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', message: '', contactMethod: 'whatsapp',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', phone: '', message: '', contactMethod: 'whatsapp' });
      }
    } catch (err) {
      console.error('Inquiry submission failed:', err);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="form-success" id="inquiry-success">
        ✓ Thank you for your inquiry! We will get back to you within 24 hours.
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} id="inquiry-form">
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="name">Your Name</label>
          <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} placeholder="Enter your name" required />
        </div>
        <div className="form-group">
          <label htmlFor="phone">Phone Number</label>
          <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" required />
        </div>
      </div>
      <div className="form-group">
        <label htmlFor="email">Email Address</label>
        <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} placeholder="your@email.com" />
      </div>
      <div className="form-group">
        <label htmlFor="contactMethod">Preferred Contact Method</label>
        <select id="contactMethod" name="contactMethod" value={formData.contactMethod} onChange={handleChange}>
          <option value="whatsapp">WhatsApp</option>
          <option value="phone">Phone Call</option>
          <option value="email">Email</option>
        </select>
      </div>
      <div className="form-group">
        <label htmlFor="message">Your Message</label>
        <textarea id="message" name="message" value={formData.message} onChange={handleChange} placeholder="Tell us about the jewellery you're looking for..." required rows={5}></textarea>
      </div>
      <button type="submit" className="btn-primary" disabled={loading} id="submit-inquiry">
        {loading ? 'Sending...' : 'Send Inquiry ✦'}
      </button>
    </form>
  );
}
