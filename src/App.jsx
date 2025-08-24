import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

import Home from './Home'
import Login from './Login'
import About from './About'
import Contact from './contact'
import Posts from './Posts'
import Postsdetails from './Postsdetails'

import {  Routes, Route, BrowserRouter, Link, Form } from 'react-router-dom'
import Forms from './componenet/Forms'
import Product from './componenet/Product'
import AddProduct from './AddProduct'
import Searchproduct from './Searchproduct'
function App() {


  // const [count, setCount] = useState(0)

  const HandleClick = () => {
    console.log("Button clicked")
  }


  const [showModel, setShowModel] = useState(true);
  const array=[]

  // State for new product fields
  const [productName, setProductName] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [productDescription, setProductDescription] = useState('');
  const [productImage, setProductImage] = useState('');

  // const loggedIn = true;
  // if (!loggedIn) {
  //   return (
  //     <div className="App">
  //       <Login />
  //     </div>
  //   );
  // }
const Produit = [
    {
        id: 1,
        nameP: "Clavier mécanique Logitech G915",
        price: 249,
        description: "Clavier gaming sans fil ultra fin avec switches mécaniques et rétroéclairage RGB.",
        image: "src/assets/Comment-choisir-un-clavier-mecanique-1300383..webp"
    },
    {
        id: 2,
        nameP: "Casque Sony WH-1000XM5",
        price: 399,
        description: "Casque Bluetooth à réduction de bruit active avec 30h d’autonomie.",
        image: "src/assets/OIP.webp"
    },
    {
        id: 3,
        nameP: "iPhone 15 Pro",
        price: 1229,
        description: "Smartphone Apple avec puce A17 Pro, écran Super Retina XDR et USB-C.",
        image: "src/assets/OIP (1).webp"
    },
    {
        id: 4,
        nameP: "Montre connectée Samsung Galaxy Watch 6",
        price: 319,
        description: "Montre intelligente avec suivi santé, GPS intégré et écran AMOLED.",
        image: "src/assets/OIP (2).webp"
    },
    {
        id: 5,
        nameP: "Aspirateur Dyson V15 Detect",
        price: 749,
        description: "Aspirateur sans fil avec détection laser de poussière et filtre HEPA.",
        image: "src/assets/R.jpg"
    },
    {
        id: 6,
        nameP: "Chaise gaming Secretlab Titan Evo",
        price: 499,
        description: "Chaise ergonomique haut de gamme pour gaming et bureau.",
        image: "src/assets/télécharger.webp"
    }
];



const [produits, setProduits] = useState(Produit);

  const handleDelete = (id) => {
    setProduits(produits.filter(p => p.id !== id));
  };


  const handleDeleteAll = () => {
    setProduits([]);
  };

function handleAddProduit() {
  const newProduct = {
    id: produits.length + 1,
    nameP: productName,
    price: Number(productPrice),
    description: productDescription,
    image: productImage
  };

  setProduits(produits => [...produits, newProduct]);
  setProductName('');
  setProductPrice('');
  setProductDescription('');
  setProductImage('');

}

  return (
    <div className="App">



      <BrowserRouter>
      <nav className="navbar">
      <ul className="nav-list">
        <li className="nav-item">
          <Link to="/home" className="nav-link">Home</Link>
        </li>
        <li className="nav-item">
          <Link to="/about" className="nav-link">About</Link>
        </li>
        <li className="nav-item">
          <Link to="/contact" className="nav-link">Contact</Link>
        </li>
        <li className="nav-item">
          <Link to="/" className="nav-link">Login</Link>
        </li>
        <li className="nav-item">
          <Link to="/posts" className="nav-link">Posts</Link>
        </li>
      </ul>
    </nav>
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/" element={<Login />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/posts/:id" element={<Postsdetails />} />
          <Route path="/form" element={<Forms />} />

          <Route path="/product" element={  <Product  produit={produits} onDelete={handleDelete}  onDeleteAll={handleDeleteAll}   />} />
          <Route path="/product/addproduct" element={<AddProduct  />} />
          <Route path="/product/searchproduct" element={<Searchproduct />} />
        </Routes>
      </BrowserRouter>

{/* 
      {showModel? <Model></Model> :null }
      {array.length >0 ? 
  array.map((item, index) => (
    <div key={index}>{item}</div>
  )) : "no data to display"}
      <button onClick={() => HandleClick}>click</button> */}
     
    </div>
  )
  
}

export default App
