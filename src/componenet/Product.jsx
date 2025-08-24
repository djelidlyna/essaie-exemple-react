import React, { useState } from 'react';
import '../App.css';
import { Outlet ,Link} from 'react-router-dom';

function Product(props) {
  const [selectedId, setSelectedId] = useState(null);
  const [priceFilter, setPriceFilter] = useState(0);
const itemproduit=props.produit;
  const handleDelete = (id) => {
    props.onDelete(id);
  };

  const handleDeleteAll = () => {
    props.onDeleteAll();
  };

  const handleVoirDetails = (id) => {
    setSelectedId(selectedId === id ? null : id);
  };

  // Filtrage selon le prix max saisi
  const filteredProducts = itemproduit.filter(item => {
    if (!priceFilter) return true;
    return item.price <= Number(priceFilter);
  });

  return (
    <div>
      {/* Barre de contrôle */}
      <div className="product-controls">
        <button className="product-delete-all" onClick={handleDeleteAll}>
          Delete All
        </button>

        <input
          type="number"
          placeholder="Prix max..."
          value={priceFilter}
          onChange={(e) => setPriceFilter(Number(e.target.value))}
          className="price-filter"
        />
      </div>

      {/* Liste des produits */}
      <div className="products-container">
        {filteredProducts.map((item) => (
          <div key={item.id} className="product-card">
            <h2 className="product-name">{item.nameP}</h2>
            <p className="product-price">{item.price} DA</p>
            <p className="product-description">{item.description}</p>

            {/* Boutons */}
            <div className="product-buttons">
              <button 
                className="product-button" 
                onClick={() => handleVoirDetails(item.id)}
              >
                {selectedId === item.id ? "Masquer détails" : "Voir détails"}
              </button>

              <button 
                className="product-button product-delete" 
                onClick={() => handleDelete(item.id)}
              >
                Delete
              </button>

<Link to="/product/addproduct">
  <button>
    Ajouter un produit
  </button>
  
</Link>

            <Link to="/product/searchproduct">
              <button>
                recherche le produit
              </button>
            </Link>
         


            </div>

          
            {selectedId === item.id && (
              <img 
                src={item.image} 
                alt={item.nameP} 
                className="product-image"
              />
            )}
          </div>
        ))}
      </div>
      <Outlet />
    </div>
  );
}

export default Product;
