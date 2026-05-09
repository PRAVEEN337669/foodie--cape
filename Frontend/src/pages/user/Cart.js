 import React, { useContext } from "react";
import { CartContext } from "../../context/CartContext";

function Cart() {
  const {
    cart,
    addToCart,
    decreaseQty,
    removeFromCart,
    total
  } = useContext(CartContext);

  // Function to handle the checkout alert
  const handleCheckout = () => {
    if (cart.length > 0) {
      alert(`Order Placed Successfully!\n\nThank you for choosing Foodie Cape.\nTotal Amount: ₹${total}`);
    }
  };

  // Styling
  const cardStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    border: "1px solid #ddd",
    borderRadius: "12px",
    padding: "15px",
    margin: "15px 0",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    backgroundColor: "#fff"
  };

  const imgStyle = {
    width: "90px",
    height: "90px",
    objectFit: "cover",
    borderRadius: "10px",
    marginRight: "20px"
  };

  const qtyBtnStyle = {
    background: "#f0f0f0",
    border: "none",
    padding: "6px 14px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "1.2rem",
    fontWeight: "600",
    margin: "0 12px"
  };

  const removeBtnStyle = {
    background: "#ff4757",
    color: "#fff",
    border: "none",
    padding: "10px 18px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "0.3s"
  };

  return (
    <div style={{ maxWidth: "900px", margin: "50px auto", padding: "0 20px", fontFamily: "'Poppins', sans-serif" }}>
      <h2 style={{ fontSize: "2.4rem", fontWeight: "800", color: "#2d3436", borderBottom: "3px solid #27ae60", paddingBottom: "12px", marginBottom: "40px" }}>
        Your Shopping Cart 🛒
      </h2>

      {cart.length === 0 ? (
        <div style={{ textAlign: "center", marginTop: "60px" }}>
          <img 
            src="https://cdn-icons-png.flaticon.com/512/11329/11329060.png" 
            alt="empty cart" 
            style={{ width: "160px", marginBottom: "25px", opacity: "0.6" }} 
          />
          <p style={{ fontSize: "1.4rem", color: "#636e72" }}>Your cart is currently empty!</p>
          <a href="/user/productList" style={{ color: "#27ae60", textDecoration: "none", fontWeight: "700", fontSize: "1.1rem" }}>
            Go Back to Menu
          </a>
        </div>
      ) : (
        <>
          {cart.map(item => (
            <div key={item._id} style={cardStyle}>
              <div style={{ display: "flex", alignItems: "center" }}>
                <img
                  src={
                    item.image && item.image.startsWith("http")
                      ? item.image
                      : `http://localhost:5000/uploads/${item.image || "default.jpg"}`
                  }
                  style={imgStyle}
                  alt={item.name}
                />
                <div>
                  <h5 style={{ fontSize: "1.4rem", fontWeight: "700", margin: "0 0 6px 0", color: "#2d3436" }}>
                    {item.name}
                  </h5>
                  <p style={{ color: "#27ae60", fontWeight: "800", margin: 0, fontSize: "1.2rem" }}>
                    ₹{item.price}
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center" }}>
                <button style={qtyBtnStyle} onClick={() => decreaseQty(item._id)}>−</button>
                <span style={{ fontSize: "1.3rem", fontWeight: "700", minWidth: "30px", textAlign: "center" }}>
                  {item.quantity}
                </span>
                <button style={qtyBtnStyle} onClick={() => addToCart(item)}>+</button>
              </div>

              <button style={removeBtnStyle} onClick={() => removeFromCart(item._id)}>Remove</button>
            </div>
          ))}

          <div style={{ 
            display: "flex", 
            justifyContent: "space-between", 
            alignItems: "center", 
            marginTop: "45px", 
            padding: "25px", 
            background: "#2d3436", 
            color: "#fff", 
            borderRadius: "15px",
            boxShadow: "0 10px 20px rgba(0,0,0,0.2)"
          }}>
            <h4 style={{ margin: 0, fontSize: "1.6rem", fontWeight: "500" }}>Grand Total:</h4>
            <h4 style={{ margin: 0, fontSize: "2rem", fontWeight: "900", color: "#2ecc71" }}>₹{total}</h4>
          </div>
          
          <button 
            onClick={handleCheckout}
            style={{ 
              background: "linear-gradient(135deg, #27ae60 0%, #2ecc71 100%)", // Updated to Green
              color: "#fff", 
              border: "none", 
              padding: "18px", 
              borderRadius: "40px", 
              width: "100%", 
              fontSize: "1.3rem", 
              fontWeight: "750", 
              marginTop: "25px", 
              cursor: "pointer", 
              textTransform: "uppercase",
              boxShadow: "0 5px 15px rgba(39, 174, 96, 0.4)",
              transition: "0.3s"
            }}
          >
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;