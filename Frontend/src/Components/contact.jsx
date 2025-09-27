import React from 'react';
import '../styles/contact.css'; 
import { Link } from 'react-router-dom';
import Navbar1 from './navbar1';

function Contact() {
  return (
    <div className="app-contact">
    
      <main className="main-contact">
        <h1 className="title-contact">Little Vitals — Big Care for Little Lives</h1>
        <div className="contact-box">
          <h2 className="contact-heading">CONTACT US</h2>
          <div className="contact-details">
            <p className="contact-info">MOBILE:<span className="contact-value">+9412356788</span></p>
            <p className="contact-info">EMAIL:<span className="contact-value">support@littlehearts.org</span></p>
            <p className="contact-info">EMERGENCY:<span className="contact-value">9987</span></p>
          </div>
        </div>
      </main>
     
    </div>
  );
}

export default Contact;