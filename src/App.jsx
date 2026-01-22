import React from "react";
import "./App.css";

const App = () => {
  return (
    <div className="profile-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/profile-img.png"
        alt="profile"
        className="profile-image"
      />

      <h1 className="profile-name">Umamaheswari Gara</h1>

      <div className="profile-details">
        <p><strong>Email:</strong> umamaheswari@gmail.com</p>
        <p><strong>Phone:</strong> +91 **********</p>
      </div>

      <div className="profile-interest">
        <h3>Interest</h3>
        <p>ReactJS</p>
      </div>
    </div>
  );
};

export default App;
