

import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../contexts/UserContext";
import API from "../api";
import ProductCard from "../components/ProductCard";
import "../styles/Home.css";

function Home() {
  const [products, setProducts] = useState([]);
  const { user, fetchCartCount } = useContext(UserContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddToCart = async (productId) => {
    if (!user) {
      alert("Please login to add to cart");
      return;
    }

    try {
      await API.post("/cart", { productId, qty: 1 });
      fetchCartCount(); // update global cart count for Navbar
      alert("Product added to cart");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to add product to cart");
    }
  };

  return (
    <div className="home-container">
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard
            key={product._id}
            product={product}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;
