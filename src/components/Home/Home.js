import React from 'react';
import './Home.css';
import Hero  from "../Hero/Hero";
import Features  from "../Features/Features";
import FAQ  from "../FAQ/FAQ";
import { HeartIcon, CartIcon, PhoneIcon, MailIcon } from '../Icons/Icons';

function Home() {
  // Dummy product data with more variety
  const products = [
    { id: 1, name: 'Thumbnail Template', type: 'thumbnail' },
    { id: 2, name: 'Resume Template', type: 'resume' },
    { id: 3, name: 'Poster Design', type: 'poster' },
    { id: 4, name: 'Social Media Banner', type: 'banner' },
    { id: 5, name: 'Business Card', type: 'card' },
    { id: 6, name: 'Flyer Template', type: 'flyer' },
    { id: 7, name: 'Invitation Design', type: 'invitation' },
    { id: 8, name: 'Logo Template', type: 'logo' },
    { id: 9, name: 'Certificate Design', type: 'certificate' },
    { id: 10, name: 'Brochure Template', type: 'brochure' },
    { id: 11, name: 'Menu Design', type: 'menu' },
    { id: 12, name: 'Newsletter Template', type: 'newsletter' },
    ,
    // { id: 13, name: 'Brochure Template', type: 'brochure' },
    // { id: 14, name: 'Menu Design', type: 'menu' },
    // { id: 15, name: 'Newsletter Template', type: 'newsletter' },
  ];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title" style={{color: 'white'}}>Transform Your Space With Custom Signs</h1>
              <p className="hero-subtitle" style={{color: 'white'}}>Elevate your brand with eye-catching displays that leave a lasting impression</p>
              <button className="cta-button">Get Started →</button>
            </div>
            <div className="hero-visual">
              <div className="hero-grid">
                <div className="hero-box box-1"></div>
                <div className="hero-box box-2"></div>
                <div className="hero-box box-3"></div>
                <div className="hero-box box-4"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="products-section">
        <div className="section-container">
          <h2 className="section-title">Popular Templates</h2>
          <div className="product-grid">
            {products.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-image">{product.type.toUpperCase()}</div>
                <div className="product-info">
                  <div className="product-title">{product.name}</div>
                </div>
                <div className="product-actions">
                  <button className="action-icon heart-icon"><HeartIcon /></button>
                  <button className="action-icon cart-icon"><CartIcon /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Features />
      <FAQ />
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section about">
            <h3>About Us</h3>
            <p>Photo Editor is a powerful design tool that helps you create stunning visuals for any purpose.</p>
          </div>
          
          <div className="footer-section links">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#">Templates</a></li>
              <li><a href="#">Tutorials</a></li>
              <li><a href="#">Pricing</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
          
          <div className="footer-section contact">
            <h3>Contact Us</h3>
            <p><span className="icon"><MailIcon /></span> contact@photoeditor.com</p>
            <p><span className="icon"><PhoneIcon /></span> +1 (555) 123-4567</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2023 Photo Editor by VietAd. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;