import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

import Footer from "./footer.jsx";


const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const products = [
    { id: 1, name: "Smart Watch", price: 120, oldPrice: 150, image: "/Watch.jpg" },
    { id: 2, name: "Wireless Headphone", price: 90, oldPrice: 120, image: "/wirelessheadphone.jpg" },
    { id: 3, name: "Running Shoes", price: 150, oldPrice: 200, image: "/Shoes.jpg" },
    { id: 4, name: "Laptop Backpack", price: 80, oldPrice: 110, image: "/Laptop Backpack.jpg" },
    { id: 5, name: "Bluetooth Speaker", price: 60, oldPrice: 90, image: "/Bluetooth Speaker.jpg" },
    { id: 6, name: "Gaming Mouse", price: 40, oldPrice: 70, image: "/Gaming Mouse.jpg" }
  ];

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="home">
      <div className="topbar">সারাদেশে ফ্রি ডেলিভারি — অর্ডার করুন আজই</div>

      <section className="hero">
        <div className="hero-orb"></div>
        <div className="hero-content">
          <div className="hero-eyebrow">Big Shopping Day</div>
          <h1>Hi, I Can Help You Shop Smarter</h1>
          <p>Best Online Shopping Everyday</p>
          <button onClick={() => navigate('/cart')} className="shop-btn">
            Shop Now
          </button>
        </div>
      </section>

      <section className="products">
        <div className="section-head">
          <h2><span className="flash-dot"></span> Flash Sale</h2>
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <div key={product.id} className="product-card">
              <span className="badge">
                {Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}% OFF
              </span>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <div className="price">
                <span className="new-price">${product.price}</span>
                <span className="old-price">${product.oldPrice}</span>
              </div>
              <button className="cart-btn">Add to Cart</button>
            </div>
          ))}
        </div>
      </section>
       
      <Footer/>
    </div>
  );
};




export default Home;