
import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import "../styles/Checkout.css";

function Checkout() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [order, setOrder] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/orders/checkout", { name, email });
      setOrder(res.data.order);
      alert("Order placed successfully!");
    } catch (err) {
      console.error(err);
      alert("Checkout failed. Make sure you are logged in and cart is not empty.");
    }
  };

  if (order) {
    return (
      <div className="checkout-container order-receipt">
        <h2>Order Receipt</h2>
        <p><strong>Order ID:</strong> {order._id}</p>
        <p><strong>Total:</strong> ₹ {order.total}</p>
        <p><strong>Name:</strong> {order.name}</p>
        <p><strong>Email:</strong> {order.email}</p>
        <h3>Items:</h3>
        <ul>
          {order.items.map((item) => (
            <li key={item._id}>
              {item.product.name} - Qty: {item.qty} - ₹ {item.product.price}
            </li>
          ))}
        </ul>
        <button onClick={() => navigate("/orders")}>View Order History</button>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <button className="back-button" onClick={() => navigate(-1)}>
        &larr; Back
      </button>
      <form onSubmit={handleSubmit}>
        <h2>Checkout</h2>
        <input
          type="text"
          placeholder="Name"
          value={name}
          required
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          required
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit">Place Order</button>
      </form>
    </div>
  );
}

export default Checkout;
