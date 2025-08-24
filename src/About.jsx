import React from 'react';
import './App.css';

function About() {
  return (
    <div className="about-container">
      <header className="about-header">
        <h1>À propos de moi</h1>
        <p>Étudiante passionnée par le développement web</p>
      </header>

      <section className="about-content">
        <div className="about-image">
          <div className="image-placeholder"></div>
        </div>

        <div className="about-text">
          <h2>Bonjour, je suis Djelid Lyna</h2>
          <p>
            Actuellement étudiante en informatique, je me spécialise dans le développement web front-end. 
            J'apprends activement React.js pour créer des interfaces utilisateur modernes et dynamiques.
          </p>
          
          <div className="skills-section">
            <h3>Compétences en acquisition :</h3>
            <ul className="skills-list">
              <li><span className="skill-icon">⚛️</span> React.js</li>
              <li><span className="skill-icon">🟨</span> JavaScript</li>
              <li><span className="skill-icon">🟧</span> HTML</li>
              <li><span className="skill-icon">🟪</span> CSS</li>
              <li><span className="skill-icon">📱</span> Angular</li>
              <li><span className="skill-icon">☕</span> Java</li>
            </ul>
          </div>

          <p>
            Ce portfolio que vous consultez fait partie de mes projets d'apprentissage. 
            J'expérimente avec les hooks, le routage et l'état global dans React.
          </p>
        </div>
      </section>

      <section className="learning-journey">
        <h2>Mon parcours d'apprentissage</h2>
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-date">2023 - Aujourd'hui</div>
            <div className="timeline-content">
              <h3>Formation en informatique</h3>
              <p>Étude des fondamentaux de la programmation et des technologies web</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-date">2024</div>
            <div className="timeline-content">
              <h3>Découverte de React</h3>
              <p>Début de l'apprentissage de React à travers des tutoriels et projets personnels</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;