import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Users, BarChart3, Zap, Shield, Clock } from 'lucide-react';
import './Home.css';

function Home() {
  return (
    <div className="home-container">
      {/* Navigation Bar */}
      <nav className="home-navbar">
        <div className="navbar-content">
          <Link to="/" className="logo">
            <span className="logo-icon">⚡</span>
            HRFlow
          </Link>
          <div className="nav-links">
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/login" className="btn btn-primary">Login</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Smart HR Management for Indian Businesses</h1>
          <p>Streamline payroll, attendance, EPF, and ESI management with HRFlow - the all-in-one HR solution built for India.</p>
          <div className="hero-buttons">
            <Link to="/register" className="btn btn-primary btn-large">
              Get Started Free <ArrowRight size={20} />
            </Link>
            <Link to="/about" className="btn btn-secondary btn-large">
              Learn More
            </Link>
          </div>
          <p className="hero-subtext">✓ 14-day free trial • No credit card required • Full access to all features</p>
        </div>
        <div className="hero-image">
          <div className="hero-graphic">
            <div className="graphic-card">📊</div>
            <div className="graphic-card">👥</div>
            <div className="graphic-card">💰</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Powerful Features for Modern HR</h2>
        <div className="features-grid">
          <div className="feature">
            <Users size={32} />
            <h3>Employee Management</h3>
            <p>Complete employee database with personal, professional, and banking details</p>
          </div>
          <div className="feature">
            <Clock size={32} />
            <h3>Attendance Tracking</h3>
            <p>Daily attendance marking with check-in/check-out times and reports</p>
          </div>
          <div className="feature">
            <BarChart3 size={32} />
            <h3>Payroll Management</h3>
            <p>Automated salary calculations with deductions and compliance</p>
          </div>
          <div className="feature">
            <Shield size={32} />
            <h3>EPF & ESI</h3>
            <p>Full compliance with Employee Provident Fund and State Insurance</p>
          </div>
          <div className="feature">
            <Zap size={32} />
            <h3>Real-Time Analytics</h3>
            <p>Dashboard with key metrics and insights for better decision making</p>
          </div>
          <div className="feature">
            <CheckCircle size={32} />
            <h3>Multi-Tenant Ready</h3>
            <p>Manage multiple clients with complete data isolation and security</p>
          </div>
        </div>
      </section>

      {/* Why HRFlow Section */}
      <section className="why-hrflow">
        <h2>Why Choose HRFlow?</h2>
        <div className="benefits-grid">
          <div className="benefit-card">
            <h3>🇮🇳 Built for India</h3>
            <p>Designed specifically for Indian businesses with full compliance to labor laws, EPF, and ESI regulations</p>
          </div>
          <div className="benefit-card">
            <h3>⚡ Lightning Fast</h3>
            <p>Automate payroll calculations and reduce manual work by 80%, saving time and reducing errors</p>
          </div>
          <div className="benefit-card">
            <h3>🔒 Secure & Reliable</h3>
            <p>Enterprise-grade security with encryption and compliance with Indian data protection laws</p>
          </div>
          <div className="benefit-card">
            <h3>💼 Multi-Tenant SaaS</h3>
            <p>Perfect for HR service providers managing multiple clients with complete data isolation</p>
          </div>
          <div className="benefit-card">
            <h3>📱 Easy to Use</h3>
            <p>Intuitive interface that requires minimal training - your team will be productive from day one</p>
          </div>
          <div className="benefit-card">
            <h3>🚀 Scalable</h3>
            <p>Grows with your business - from startups to enterprises, HRFlow scales effortlessly</p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing">
        <h2>Simple, Transparent Pricing</h2>
        <p className="pricing-subtitle">Choose the plan that fits your business</p>
        <div className="pricing-grid">
          <div className="pricing-card">
            <h3>Starter</h3>
            <p className="price">₹5,000<span>/month</span></p>
            <p className="description">Perfect for small teams</p>
            <ul className="pricing-features">
              <li><CheckCircle size={18} /> Up to 50 employees</li>
              <li><CheckCircle size={18} /> Basic payroll</li>
              <li><CheckCircle size={18} /> Attendance tracking</li>
              <li><CheckCircle size={18} /> Email support</li>
            </ul>
            <Link to="/register" className="btn btn-secondary">Get Started</Link>
          </div>

          <div className="pricing-card featured">
            <div className="badge">Most Popular</div>
            <h3>Professional</h3>
            <p className="price">₹15,000<span>/month</span></p>
            <p className="description">For growing businesses</p>
            <ul className="pricing-features">
              <li><CheckCircle size={18} /> Up to 500 employees</li>
              <li><CheckCircle size={18} /> Advanced payroll</li>
              <li><CheckCircle size={18} /> EPF & ESI management</li>
              <li><CheckCircle size={18} /> Priority support</li>
              <li><CheckCircle size={18} /> Analytics & reports</li>
            </ul>
            <Link to="/register" className="btn btn-primary">Get Started</Link>
          </div>

          <div className="pricing-card">
            <h3>Enterprise</h3>
            <p className="price">Custom</p>
            <p className="description">For large organizations</p>
            <ul className="pricing-features">
              <li><CheckCircle size={18} /> Unlimited employees</li>
              <li><CheckCircle size={18} /> Custom integrations</li>
              <li><CheckCircle size={18} /> Dedicated support</li>
              <li><CheckCircle size={18} /> Advanced security</li>
              <li><CheckCircle size={18} /> SLA guarantee</li>
            </ul>
            <Link to="/contact" className="btn btn-secondary">Contact Sales</Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="stat">
          <h3>500+</h3>
          <p>Active Clients</p>
        </div>
        <div className="stat">
          <h3>50K+</h3>
          <p>Employees Managed</p>
        </div>
        <div className="stat">
          <h3>₹100Cr+</h3>
          <p>Payroll Processed</p>
        </div>
        <div className="stat">
          <h3>99.9%</h3>
          <p>Uptime</p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <h2>Ready to Transform Your HR?</h2>
        <p>Join hundreds of businesses using HRFlow to streamline their HR operations</p>
        <Link to="/register" className="btn btn-primary btn-large">
          Start Your Free Trial <ArrowRight size={20} />
        </Link>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>HRFlow</h4>
            <p>Smart HR Management for Indian Businesses</p>
          </div>
          <div className="footer-section">
            <h4>Product</h4>
            <ul>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><a href="#pricing">Pricing</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Company</h4>
            <ul>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>support@hrflow.in</p>
            <p>+91 (800) HR-FLOW-1</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 HRFlow. All rights reserved. Built by Charitha HR Solutions.</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
