import { createContext, useState, useEffect } from "react";
import API from "../api";

export const UserContext = createContext();
export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) setUser(storedUser);
  }, []);

  useEffect(() => {
    if (user) fetchCartCount();
  }, [user]);

  const fetchCartCount = async () => {
    try {
      const res = await API.get("/cart");
      setCartCount(res.data.items.length);
    } catch (err) {
      setCartCount(0);
    }
  };

  const loginUser = (userData) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
    fetchCartCount();
  };

  const logoutUser = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    setCartCount(0);
  };

  return (
    <UserContext.Provider value={{ user, loginUser, logoutUser, cartCount, fetchCartCount }}>
      {children}
    </UserContext.Provider>
  );
};
