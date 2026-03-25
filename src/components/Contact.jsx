import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [successMsg, setSuccessMsg] = useState('');

  const submit = (e) => {
    e.preventDefault();
    setSuccessMsg('Opening email client...');
    // Direct mailto link handling as requested in past interactions
    window.location.href = "mailto:apal10649@gmail.com?subject=New message from Portfolio";
    setTimeout(() => {
      setSuccessMsg('');
    }, 4000);
  };

  return (
    <section id="contact" className="contact text-center">
      <div className="container contact-container">
        <h2 className="section-title gradient-text inline-title">Get In Touch</h2>
        <div className="contact-content glass">
          <div className="contact-details">
            <div className="contact-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="contact-icon"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              <span>Noida Sector 15, 251201</span>
            </div>
            <div className="contact-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="contact-icon"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              <a href="tel:+917078147904">+91 7078147904</a>
            </div>
          </div>
          <div className="contact-form-wrapper">
             {successMsg && <div className="success-msg">{successMsg}</div>}
             <form onSubmit={submit} className="contact-form">
                <button type="submit" className="btn btn-primary contact-btn">Send Message</button>
             </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
