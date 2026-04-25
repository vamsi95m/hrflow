import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        subject: '',
        message: '',
      });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="contact-container">
      <div className="contact-hero">
        <h1>Contact Us</h1>
        <p>Get in touch with the HRFlow team</p>
      </div>

      <div className="container">
        <div className="contact-content">
          <div className="contact-info">
            <h2>Get in Touch</h2>
            <p>Have questions about HRFlow? We're here to help!</p>

            <div className="info-cards">
              <div className="info-card">
                <Mail size={24} />
                <h3>Email</h3>
                <p>support@hrflow.in</p>
                <p className="small">We'll respond within 24 hours</p>
              </div>

              <div className="info-card">
                <Phone size={24} />
                <h3>Phone</h3>
                <p>+91 (800) HR-FLOW-1</p>
                <p className="small">Monday - Friday, 9 AM - 6 PM IST</p>
              </div>

              <div className="info-card">
                <MapPin size={24} />
                <h3>Address</h3>
                <p>Charitha HR Solutions</p>
                <p className="small">Bangalore, India</p>
              </div>
            </div>

            <div className="social-section">
              <h3>Follow Us</h3>
              <div className="social-links">
                <a href="#" className="social-link">LinkedIn</a>
                <a href="#" className="social-link">Twitter</a>
                <a href="#" className="social-link">Facebook</a>
              </div>
            </div>
          </div>

          <div className="contact-form-section">
            <h2>Send us a Message</h2>
            {submitted && (
              <div className="alert alert-success">
                ✓ Thank you! Your message has been sent successfully. We'll get back to you soon.
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your name"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                  />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 9876543210"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Company Name</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Your company name"
                />
              </div>

              <div className="form-group">
                <label>Subject *</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a subject</option>
                  <option value="demo">Request a Demo</option>
                  <option value="pricing">Pricing Inquiry</option>
                  <option value="support">Technical Support</option>
                  <option value="partnership">Partnership Opportunity</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell us how we can help..."
                  rows="5"
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary">
                <Send size={18} /> Send Message
              </button>
            </form>
          </div>
        </div>

        <section className="faq-section">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>How much does HRFlow cost?</h3>
              <p>HRFlow offers flexible pricing based on the number of employees and features. Contact us for a custom quote.</p>
            </div>
            <div className="faq-item">
              <h3>Is there a free trial?</h3>
              <p>Yes! We offer a 14-day free trial with full access to all features. No credit card required.</p>
            </div>
            <div className="faq-item">
              <h3>Is my data secure?</h3>
              <p>Absolutely. We use enterprise-grade encryption and comply with all Indian data protection regulations.</p>
            </div>
            <div className="faq-item">
              <h3>Do you provide training?</h3>
              <p>Yes, we provide comprehensive onboarding and training for all new clients.</p>
            </div>
            <div className="faq-item">
              <h3>What support do you offer?</h3>
              <p>We offer 24/7 email support, phone support during business hours, and dedicated account managers for enterprise clients.</p>
            </div>
            <div className="faq-item">
              <h3>Can I integrate with other systems?</h3>
              <p>Yes, HRFlow provides APIs for integration with accounting software, banking systems, and other HR tools.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Contact;
