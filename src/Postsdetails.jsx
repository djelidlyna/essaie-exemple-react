import React from 'react';
import { useParams, Link } from 'react-router-dom';
import './App.css';

function PostDetails() {
  const { id } = useParams();

  // Simuler des données de post détaillées
  const postData = {
    1: {
      title: "Les secrets du développement React",
      content: `
        <p>Dans cet article, nous explorons les meilleures pratiques pour créer des applications React performantes.</p>
        <p>Nous couvrons :</p>
        <ul>
          <li>L'optimisation des composants</li>
          <li>La gestion d'état efficace</li>
          <li>Les hooks avancés</li>
        </ul>
        <p>Ces techniques vous aideront à bâtir des applications plus maintenables et évolutives.</p>
      `,
      author: "Jean Dupont",
      date: "15 mai 2023",
      category: "Développement",
      readTime: "5 min",
      
    },
    2: {
      title: "L'art du design UI/UX",
      content: `
        <p>Créer des interfaces utilisateur intuitives est essentiel pour le succès d'une application.</p>
        <p>Découvrez comment :</p>
        <ul>
          <li>Améliorer l'expérience utilisateur</li>
          <li>Créer des interfaces accessibles</li>
          <li>Utiliser les bonnes couleurs et typographies</li>
        </ul>
      `,
      author: "Marie Martin",
      date: "22 juin 2023",
      category: "Design",
      readTime: "4 min",
      
    },
    3: {
      title: "Optimisation des performances web",
      content: `
        <p>Les performances sont cruciales pour le SEO et l'expérience utilisateur.</p>
        <p>Apprenez à :</p>
        <ul>
          <li>Réduire le temps de chargement</li>
          <li>Optimiser les images</li>
          <li>Utiliser le lazy loading</li>
        </ul>
        <p>Avec ces techniques, vos applications seront plus rapides et plus efficaces.</p>
      `,
      author: "Pierre Lambert",
      date: "10 juillet 2023",
      category: "Performance",
      readTime: "6 min",
     
    }
  };

  const post =
    id && postData.hasOwnProperty(id)
      ? postData[id]
      : {
          title: "Article non trouvé",
          content: "<p>Désolé, cet article n'existe pas ou a été supprimé.</p>",
          author: "",
          date: "",
          category: "",
          readTime: "",
          image: ""
        };

  return (
    <div className="post-details-container">
      <div className="post-header">
        <div className="breadcrumb">
          <Link to="/posts">← Retour aux articles</Link>
        </div>
        <span className="post-category">{post.category}</span>
        <h1 className="post-title">{post.title}</h1>
        <div className="post-meta">
          <span className="post-author">Par {post.author}</span>
          <span className="post-date">{post.date}</span>
          <span className="post-read-time">{post.readTime} de lecture</span>
        </div>
      </div>

      {/* {post.image && (
        <div className="post-image-container">
          <img src={post.image} alt={post.title} className="post-image" />
        </div>
      )} */}

      <div 
        className="post-content" 
        dangerouslySetInnerHTML={{ __html: post.content }} 
      />

      <div className="post-footer">
        <Link to="/posts" className="back-link">← Voir tous les articles</Link>
      </div>
    </div>
  );
}

export default PostDetails;