 import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../../context/ThemContext"; // இதை மறக்காம செக் பண்ணுங்க
import "./profile.css";
import logo from "../../assets/foodie cape logo.png";


const ThemeToggle = () => {
  const { darkMode, toggleTheme } = useTheme();
  return (
    <div className="theme-switch-wrapper">
      <label className="theme-switch">
        <input type="checkbox" onChange={toggleTheme} checked={darkMode} />
        <div className="slider round">
          <span className="icon">{darkMode ? "🌙" : "☀️"}</span>
        </div>
      </label>
    </div>
  );
};

function Profile() {
  const navigate = useNavigate();
  const { darkMode } = useTheme();
  const [isEditing, setIsEditing] = useState(false);

  // உங்களுடைய விவரங்கள்
  const [user, setUser] = useState({
    name: "Praveen",
    email: "praveen@foodiecape.com",
    phone: "+91 98765 43210",
    address: "South Paiyur Nellur, Nagapattinam",
    profilePic: null 
  });

  const handleUpdate = () => {
    setIsEditing(false);
    alert("Profile Updated Successfully!");
  };

  return (
    <div className={`profile-wrapper ${darkMode ? "dark" : ""}`}>
      {/* நேவ்பார் - இதில் தான் அந்த ரவுண்டு பட்டன் இருக்கு */}
      <nav className="custom-navbar">
        <div className="nav-left">
          <div className="nav-logo" onClick={() => navigate("/")} style={{ cursor: 'pointer' }}>
            <img src={logo} alt="Foodie Cape" className="brand-logo" />
            <span className="brand-name">Foodie <span>Cape</span></span>
          </div>
        </div>

        <div className="nav-right">
          <ThemeToggle /> {/* டார்க் மோடு பட்டன் இங்கே இருக்கு */}
          <button className="back-btn-modern" onClick={() => navigate("/user/productList")}>
            Back to Menu
          </button>
        </div>
      </nav>

      <div className="profile-container">
        <div className="profile-grid">
          
          {/* இடது பக்கம்: ப்ரொபைல் கார்டு */}
          <div className="profile-card-left">
            <div className="avatar-section">
              <div className="avatar-circle">
                {user.profilePic ? <img src={user.profilePic} alt="profile" /> : <span>{user.name.charAt(0)}</span>}
                <label className="camera-icon">
                  📷 <input type="file" style={{ display: 'none' }} />
                </label>
              </div>
              <h2 className="user-display-name">{user.name}</h2>
              <p className="user-subtitle">Full Stack Developer</p>
            </div>

            <div className="info-details">
              {isEditing ? (
                <div className="edit-form">
                  <label>Name</label>
                  <input type="text" value={user.name} onChange={(e) => setUser({ ...user, name: e.target.value })} />
                  <label>Phone</label>
                  <input type="text" value={user.phone} onChange={(e) => setUser({ ...user, phone: e.target.value })} />
                  <label>Address</label>
                  <textarea value={user.address} onChange={(e) => setUser({ ...user, address: e.target.value })} />
                  <button className="save-btn" onClick={handleUpdate}>Save Changes</button>
                </div>
              ) : (
                <div className="view-mode">
                  <div className="info-row"><strong>📧 Email:</strong> {user.email}</div>
                  <div className="info-row"><strong>📞 Phone:</strong> {user.phone}</div>
                  <div className="info-row"><strong>📍 Location:</strong> {user.address}</div>
                  <button className="edit-trigger-btn" onClick={() => setIsEditing(true)}>Edit Profile</button>
                </div>
              )}
            </div>
          </div>

          {/* வலது பக்கம்: ஆர்டர் ஹிஸ்டரி */}
          <div className="profile-card-right">
            <h3 className="section-title">My Orders</h3>
            <div className="order-list-scroll">
              {[1, 2].map((id) => (
                <div key={id} className="modern-order-card">
                  <div className="order-main-info">
                    <h4>Burger Combo Pack</h4>
                    <p>Order ID: #FC00{id}</p>
                  </div>
                  <div className="order-status-info">
                    <span className="price">₹220</span>
                    <span className="status delivered">Delivered</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Profile;