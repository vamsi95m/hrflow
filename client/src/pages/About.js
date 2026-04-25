import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Users, Zap, Shield } from 'lucide-react';
import './About.css';

function About() {
  return (
    <div className="about-container">
      <div className="about-hero">
        <h1>About HRFlow</h1>
        <p>Smart HR Management for Indian Businesses</p>
      </div>

      <div className="container">
        <section className="about-section">
          <h2>Our Mission</h2>
          <p>
            HRFlow is dedicated to simplifying HR management for Indian businesses of all sizes. 
            We provide a comprehensive, cloud-based solution that handles payroll, attendance, EPF, 
            and ESI compliance with ease and accuracy.
          </p>
        </section>

        <section className="about-section">
          <h2>Why HRFlow?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <Zap size={32} />
              <h3>Fast & Efficient</h3>
              <p>Automate payroll calculations and reduce manual work by 80%</p>
            </div>
            <div className="feature-card">
              <Shield size={32} />
              <h3>Secure & Compliant</h3>
              <p>Full compliance with Indian labor laws, EPF, and ESI regulations</p>
            </div>
            <div className="feature-card">
              <Users size={32} />
              <h3>Multi-Tenant Ready</h3>
              <p>Perfect for HR service providers managing multiple clients</p>
            </div>
            <div className="feature-card">
              <CheckCircle size={32} />
              <h3>Easy to Use</h3>
              <p>Intuitive interface that requires minimal training</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Key Features</h2>
          <ul className="features-list">
            <li><CheckCircle size={20} /> Employee Management - Complete employee database with personal and banking details</li>
            <li><CheckCircle size={20} /> Attendance Tracking - Daily attendance marking with check-in/check-out times</li>
            <li><CheckCircle size={20} /> Payroll Management - Automated salary calculations with deductions</li>
            <li><CheckCircle size={20} /> EPF Management - Employee Provident Fund tracking and calculations</li>
            <li><CheckCircle size={20} /> ESI Management - Employee State Insurance compliance</li>
            <li><CheckCircle size={20} /> Multi-Tenant Architecture - Manage multiple clients from one platform</li>
            <li><CheckCircle size={20} /> Real-Time Analytics - Dashboard with key metrics and insights</li>
            <li><CheckCircle size={20} /> Secure & Scalable - Enterprise-grade security and performance</li>
          </ul>
        </section>

        <section className="about-section">
          <h2>Built For Indian Businesses</h2>
          <p>
            HRFlow is specifically designed for Indian companies with built-in support for:
          </p>
          <div className="indian-features">
            <div className="feature-item">
              <h4>🏦 EPF Compliance</h4>
              <p>Automatic calculation of 12% employee and employer contributions</p>
            </div>
            <div className="feature-item">
              <h4>🛡️ ESI Compliance</h4>
              <p>Support for employees earning up to ₹21,000/month</p>
            </div>
            <div className="feature-item">
              <h4>💰 Tax Calculations</h4>
              <p>Professional tax and income tax deductions as per Indian standards</p>
            </div>
            <div className="feature-item">
              <h4>📋 Labor Law Compliance</h4>
              <p>Full compliance with Indian labor laws and regulations</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Company Information</h2>
          <div className="company-info">
            <p><strong>Product:</strong> HRFlow - Smart HR Management System</p>
            <p><strong>Provider:</strong> Charitha HR Solutions</p>
            <p><strong>Focus:</strong> Multi-tenant HR SaaS for Indian businesses</p>
            <p><strong>Version:</strong> 1.0.0</p>
          </div>
        </section>

        <section className="about-section cta-section">
          <h2>Ready to Transform Your HR?</h2>
          <p>Join hundreds of businesses using HRFlow to streamline their HR operations</p>
          <div className="cta-buttons">
            <Link to="/register" className="btn btn-primary">Get Started Free</Link>
            <Link to="/contact" className="btn btn-secondary">Contact Us</Link>
          </div>
        </section>
      </div>
    </div>
  );
}

export default About;
