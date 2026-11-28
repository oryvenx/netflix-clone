import React, { useEffect, useState } from "react";
import "../styles/Navbar.css";
import { useNavigate } from "react-router-dom";

const NavBar = () => {
  const [show, setShow] = useState(false);
  const [showDropDown, setShowDropDown] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    window.addEventListener("scroll", () => {
      if (window.screenY > 100) {
        setShow(true);
      } else {
        setShow(false);
      }
    });

    return window.removeEventListener(
      "scroll",
      null as unknown as EventListener,
    );
  }, []);

  const handleLogout = (event: React.MouseEvent<HTMLSpanElement>) => {
    navigate("/login")
  };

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
      {showDropDown && (
        <div className="dropdown">
          <span>John doe</span>
          <span onClick={(e) => handleLogout(e)}>Logout</span>
        </div>
      )}
    </div>
  );
};

export default NavBar;
