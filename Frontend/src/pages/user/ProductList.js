 import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; 
import { CartContext } from "../../context/CartContext"; 
import "../user/productlist.css"; 
import logo from "../../assets/foodie cape logo.png"; 

// உங்கள் போட்டோவை இங்கே Import செய்யவும் (உதாரணத்திற்கு assets-ல் இருப்பதாக வைத்துள்ளேன்)
// import myProfilePhoto from "../../assets/praveen-photo.jpg"; 

function ProductList() {
  const navigate = useNavigate(); 
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState(""); 
  const { addToCart, cart } = useContext(CartContext);
  const [userRatings, setUserRatings] = useState({});
  
  // Animation state
  const [flyingItem, setFlyingItem] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/food");
        setProducts(res.data);
      } catch (err) {
        console.error("Error fetching products", err);
      }
    };
    fetchProducts();
  }, []);

  const handleRating = (productId, rate) => {
    setUserRatings({ ...userRatings, [productId]: rate });
  };

  // Fly to Cart Logic
  const triggerFlyAnimation = (e, product) => {
    const btn = e.target.getBoundingClientRect();
    setFlyingItem({
      image: product.image && product.image.startsWith("http")
             ? product.image
             : `http://localhost:5000/uploads/${product.image || "default.jpg"}`,
      top: btn.top,
      left: btn.left
    });

    addToCart(product);

    setTimeout(() => {
      setFlyingItem(null);
    }, 900);
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="product-list-page">
      <nav className="custom-navbar">
        <div className="nav-logo">
          <img src={logo} alt="Foodie Cape" className="brand-logo" />
          <span className="brand-name">Foodie <span>Cape</span></span>
        </div>

        <div className="search-box">
          <input 
            type="text" 
            placeholder="Search delicious food..." 
            className="search-input"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="nav-links">
          <span className="link-item" onClick={() => navigate("/")}>Home</span>
          
          {/* ப்ரொபைல் ஐகான் மற்றும் போட்டோ பகுதி */}
          <div className="profile-nav-item" onClick={() => navigate("/profile")} style={{ cursor: "pointer", display: 'flex', alignItems: 'center' }}>
            {/* குறிப்பு: உங்கள் போட்டோவை காட்ட விரும்பினால் கீழே உள்ள <img> டேக்கை பயன்படுத்தவும்.
               தற்போது ஐகான் மட்டும் உள்ளது.
            */}
            <div className="user-profile-circle" style={{ width: '40px', height: '40px', borderRadius: '50%', overflow: 'hidden', border: '2px solid #fff', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#eee' }}>
               <span className="user-icon" style={{ fontSize: '20px' }}>👤</span>
               {/* <img src={myProfilePhoto} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> */}
            </div>
          </div>

          <div className="cart-icon-wrapper" onClick={() => navigate("/cart")} id="cart-target">
             <span className="cart-icon">🛒</span>
             <span className="badge">{cart.length}</span>
          </div>
        </div>
      </nav>

      {/* Flying Element Rendering */}
      {flyingItem && (
        <img 
          src={flyingItem.image} 
          className="fly-item-animation" 
          style={{ position: 'fixed', zIndex: 1000, width: '50px', height: '50px', borderRadius: '50%', pointerEvents: 'none', top: flyingItem.top, left: flyingItem.left }}
          alt="flying"
        />
      )}

      <div className="content-container">
        <h2 className="menu-header">Our Delicious Menu</h2>
        <div className="product-grid">
          {filteredProducts.map((p) => (
            <div key={p._id} className="food-card-modern">
              <div className="img-wrapper">
                <img src={p.image && p.image.startsWith("http") ? p.image : `http://localhost:5000/uploads/${p.image || "default.jpg"}`} alt={p.name} />
              </div>
              <div className="card-details">
                <h5 className="item-title">{p.name}</h5>
                <div className="star-rating">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star} onClick={() => handleRating(p._id, star)}
                      style={{ cursor: 'pointer', color: star <= (userRatings[p._id] || 0) ? "#ffc107" : "#e4e5e9" }}>★</span>
                  ))}
                </div>
                <div className="card-footer">
                  <span className="item-price">₹{p.price}</span>
                  <button className="green-add-btn" onClick={(e) => triggerFlyAnimation(e, p)}>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductList;