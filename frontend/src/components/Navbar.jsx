

import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../contexts/UserContext";
import "../styles/Navbar.css"; // Import CSS

function Navbar() {
  const { user, logoutUser, cartCount } = useContext(UserContext); // use global cartCount
  const [showProfile, setShowProfile] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  return (
    <nav>
      <h2 onClick={() => navigate("/")}>E-Commerce</h2>

      <div className="nav-right">
        {user ? (
          <>
            <button className="nav-button" onClick={() => navigate("/cart")}>
              View Cart ({cartCount})
            </button>

            <div
              className="profile-container"
              onClick={() => setShowProfile(!showProfile)}
            >
              👤
              {showProfile && (
                <div className="profile-dropdown">
                  <p><strong>{user.name}</strong></p>
                  <p>{user.email}</p>
                  <button onClick={handleLogout}>Logout</button>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            <button className="nav-button" onClick={() => navigate("/login")}>
              Login
            </button>
            <button className="nav-button" onClick={() => navigate("/register")}>
              Register
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
