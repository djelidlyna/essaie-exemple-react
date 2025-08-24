import React from 'react';
import { Link } from 'react-router-dom';
import './App.css';

function Posts() {
    const posts = [
        { 
            id: 1, 
            title: "Les secrets du développement React", 
            content: "Découvrez les meilleures pratiques pour créer des applications React performantes et maintenables.",
            date: "15 mai 2023",
            category: "Développement"
        },
        { 
            id: 2, 
            title: "L'art du design UI/UX", 
            content: "Comment créer des interfaces utilisateur intuitives qui améliorent l'expérience utilisateur.",
            date: "22 juin 2023",
            category: "Design"
        },
        { 
            id: 3, 
            title: "Optimisation des performances web", 
            content: "Techniques avancées pour améliorer le temps de chargement et la réactivité de vos applications.",
            date: "10 juillet 2023",
            category: "Performance"
        },
    ];

    return (
        <div className="posts-container">
            <h1 className="posts-header">Nos Derniers Posts</h1>
            <div className="posts-grid">
                {posts.map(post => (
                    <article key={post.id} className="post-card">
                        <span className="post-category">{post.category}</span>
                        <div className="post-content">
                            <h2 className="post-title">{post.title}</h2>
                            <p className="post-date">{post.date}</p>
                            <p className="post-excerpt">{post.content}</p>
                            <Link to={`/posts/${post.id}`} className="post-link">
                                Lire la suite →
                            </Link>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
}

export default Posts;