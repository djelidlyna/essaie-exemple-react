import React, { useState } from 'react';
import '../App.css'; // Import du fichier CSS

function Forms() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [gender, setGender] = useState('');

  

  
  return (
    <div className="form-container">
      <h2>Inscription</h2>
      <form onSubmit={(e) => {
        e.preventDefault();

      }}>
        <div className="form-group">
          <label htmlFor="name">Nom :</label>
          <input
            type="text"
            id="name"
            name="name"
            value={name}
            placeholder="Votre nom"
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email :</label>
          <input
            type="email"
            id="email"
            placeholder="Votre email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Mot de passe :</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Votre mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="gender">Genre :</label>
          <select
            id="gender"
            name="gender"
            onChange={(e) => setGender(e.target.value)}
            value={gender}
          >
            <option value="">-- Sélectionnez --</option>
            <option value="male">Homme</option>
            <option value="female">Femme</option>
    
          </select>
        </div>

        <button type="submit" className="submit-btn">S'inscrire</button>
      </form>
    </div>
  );
}

export default Forms;