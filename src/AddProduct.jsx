import React, { useState } from 'react';
import { BrowserRouter, Routes, Route,Link } from 'react-router-dom';
import './App.css';

function AddProduct() {
  // const itemproduit=props.produit;
  // const [product, setProduct] = useState({
  //    nameP: '',
  //   price: '',
  //   description: '',
  //   image: ''
  // });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct(prev => ({...prev, [name]: value }));
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   console.log('Produit à ajouter:', product);
  //   // Ici vous ajouteriez la logique pour envoyer les données
  // };


 const handleAddProduit = (product) => {
   props.onAddProduit(product);
   console.log('Produit ajouté:', product);
 };

  return (
    <div className="add-product-container">
      <div className="add-product-card">
        <h1 className="add-product-title">Ajouter un nouveau produit</h1>
        
        <form  className="product-form">
          <div className="form-group">
            <label htmlFor="name" className="form-label">Nom du produit</label>
            <input
              type="text"
              id="name"
              name="name"
              // value={product.name}
              onChange={handleChange}
              className="form-input"
              placeholder="Ex: Chaise ergonomique"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="price" className="form-label">Prix</label>
            <input
              type="number"
              id="price"
              name="price"
              // value={product.price}
              onChange={handleChange}
              className="form-input"
              placeholder="Ex: 99.99"
              min="0"
              step="0.01"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="description" className="form-label">Description</label>
            <textarea
              id="description"
              name="description"
              // value={product.description}
              onChange={handleChange}
              className="form-textarea"
              placeholder="Décrivez le produit en détails..."
              rows={5}
              required
            ></textarea>
          </div>

 <div className="form-group">
            <label htmlFor="photo" className="form-label">Lien de l'mage</label>
            <input
              id="image"
              name="image"
              // value={product.photo}
              onChange={handleChange}
              className="form-textarea"
              placeholder="Décrivez  l'image du produit en détails..."
              required
            ></input>
          </div>


  <button type="submit" className="submit-button" onClick={handleAddProduit}>
    Ajouter un produit
  </button>

        </form>
      </div>
    </div>
  );
}

export default AddProduct;