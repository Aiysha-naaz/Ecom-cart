
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import "../styles/Orders.css";

function Orders() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await API.get("/orders");
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  if (!orders.length) return <p>No orders found.</p>;

  return (
    <div className="orders-container">
  <button onClick={() => navigate(-1)}>&larr; Back</button>
  <h2>Order History</h2>
  {orders.map((order) => (
    <div key={order._id} className="order-card">
      <p>Order ID: {order._id}</p>
      <p>Total: ₹ {order.total}</p>
      <p>Name: {order.name}</p>
      <p>Email: {order.email}</p>
      <h4>Items:</h4>
      <ul>
        {order.items && order.items.length > 0 ? (
          order.items.map((item) => (
            <li key={item._id}>
              {item.product?.name || "Product not available"} - Qty: {item.qty} - ₹ {item.product?.price || 0}
            </li>
          ))
        ) : (
          <li>No items in this order</li>
        )}
      </ul>
    </div>
  ))}
</div>

  );
}

export default Orders;
