import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './App.css';

function Login() {
    const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isFocused, setIsFocused] = useState({
    email: false,
    password: false
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login attempt with:', { email, password });
    navigate('/home'); // 
    // Ici vous ajouteriez votre logique d'authentification
  };

  return (
    <div className="login-container">
      <div className="animated-background">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
        <div className="shape shape-4"></div>
      </div>
      
      <div className="login-card">
        <h2 className="login-title">Bienvenue</h2>
        <p className="login-subtitle">Connectez-vous à votre compte</p>
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className={`input-group ${isFocused.email ? 'focused' : ''}`}>
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setIsFocused({...isFocused, email: true})}
              onBlur={() => setIsFocused({...isFocused, email: false})}
              required
            />
            <div className="input-highlight"></div>
          </div>
          
          <div className={`input-group ${isFocused.password ? 'focused' : ''}`}>
            <label htmlFor="password">Mot de passe</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setIsFocused({...isFocused, password: true})}
              onBlur={() => setIsFocused({...isFocused, password: false})}
              required
            />
            <div className="input-highlight"></div>
          </div>
          
          <button type="submit" className="login-button">
            Se connecter
            <span className="button-border"></span>
          </button>
        </form>
        
        <div className="login-footer">
          <a href="#forgot" className="forgot-password">Mot de passe oublié ?</a>
          <p>Pas encore de compte ? <Link to="./form">S'inscrire</Link></p>
        </div>
      </div>
    </div>
  );
}

export default Login;