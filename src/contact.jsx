import React from 'react';
import './App.css';

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message envoyé avec succès!');
    e.target.reset();
  };

  return (
    <div className="contact-container">
      <h1 className="contact-title">Contactez-nous</h1>
      <p className="contact-subtitle">Nous serions ravis d'avoir de vos nouvelles</p>
      
      <div className="contact-content">
        <div className="contact-info">
          <div className="info-item">
            <i className="fas fa-map-marker-alt"></i>
            <p>123 Rue, alger  , Algérie</p>
          </div>
          <div className="info-item">
            <i className="fas fa-phone"></i>
            <p>+1 234 567 890</p>
          </div>
          <div className="info-item">
            <i  className="fas fa-envelope"></i>
            <p >Djelidlyna@gmail.com</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <input type="text" placeholder="Votre nom" required />
          </div>
          <div className="form-group">
            <input type="email" placeholder="Votre email" required />
          </div>
          <div className="form-group">
            <input type="text" placeholder="Sujet" required />
          </div>
          <div className="form-group">
            <textarea placeholder="Votre message"  required></textarea>
          </div>
          <button type="submit" className="submit-btn">Envoyer le message</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;