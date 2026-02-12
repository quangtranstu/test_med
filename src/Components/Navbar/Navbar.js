import './Navbar.css';
import React from 'react';

const Navbar = () => {
  // Ensure handleClick is defined in your component logic
  const handleClick = () => {
    console.log("Menu clicked");
  };

  return (
    <nav>
      {/* Navigation logo section */}
      <div className="nav__logo">
        {/* Link to the home page */}
        <i className="fa fa-heart"></i>
        <a href="/"> StayHealthy </a>
        {/* A span element for styling purposes */}
      </div>

      {/* Navigation icon section with a React onClick event listener */}
      <div className="nav__icon" onClick={handleClick}>
        {/* Font Awesome icon for bars (hamburger menu) */}
        <i className="fa fa-times fa-bars"></i>
      </div>

      {/* Unordered list for navigation links with 'active' class */}
      <ul className="nav__links active">
        {/* List item for the 'Home' link */}
        <li className="link">
          <a href="../Landing_Page/LandingPage.html">Home</a>
        </li>
        {/* List item for the 'Appointments' link */}
        <li className="link">
          <a href="#">Appointments</a>
        </li>
        {/* List item for the 'Sign Up' link with a button */}
        <li className="link">
          <a href="../Sign_Up/Sign_Up.html">
            <button className="btn1">Sign Up</button>
          </a>
        </li>
        {/* List item for the 'Login' link with a button */}
        <li className="link">
          <a href="../Login/Login.html">
            <button className="btn1">Login</button>
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;