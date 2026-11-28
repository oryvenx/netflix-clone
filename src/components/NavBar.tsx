import React, { useState } from "react";
import '../styles/Navbar.css'

const NavBar = () => {
  const [show, setShow] = useState(false);
  const [showDropDown, setShowDropDown] = useState(false);

  return (
    <div className={`nav ${show && "nav_black"}`}>
      <img
        className="nav_logo"
        alt="Netflix logo"
        src="https://upload.wikimedia.org/wikipedia/commons/e/ea/Netflix_Logomark.png?utm_source=fr.wikipedia.org&utm_campaign=index&utm_content=original"
      />
      <img
        className="nav_avatar"
        alt="Netflix avatar"
        onClick={(event) => setShowDropDown(!showDropDown)}
        src="https://loodibee.com/wp-content/uploads/Netflix-avatar-6.png"
      />
    </div>
  );
};

export default NavBar;
