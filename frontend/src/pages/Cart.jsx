
import { useEffect, useState } from "react";
import API from "../api";
import CartItem from "../components/CartItem";
import { useNavigate } from "react-router-dom";
import "../styles/Cart.css";

function Cart() {
  const [cart, setCart] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const res = await API.get("/cart");
      setCart(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdate = async (productId, qty) => {
    try {
      const res = await API.put(`/cart/${productId}`, { qty });
      setCart(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleRemove = async (productId) => {
    try {
      const res = await API.delete(`/cart/${productId}`);
      setCart(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCheckout = () => {
    navigate("/checkout");
  };

  if (!cart || cart.items.length === 0) return <p style={{ textAlign: "center", marginTop: "50px" }}>Your cart is empty.</p>;

  const total = cart.items.reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0
  );

  return (
    <div className="cart-container">
      <button className="back-button" onClick={() => navigate(-1)}>
        &larr; Back
      </button>

      {cart.items.map((item) => (
        <CartItem
          key={item._id}
          item={item}
          onUpdate={handleUpdate}
          onRemove={handleRemove}
        />
      ))}

      <div className="cart-total">Total: ₹ {total}</div>
      <button className="checkout-button" onClick={handleCheckout}>
        Proceed to Checkout
      </button>
    </div>
  );
}

export default Cart;
