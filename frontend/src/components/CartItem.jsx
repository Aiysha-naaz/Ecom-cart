
import React from "react";
import "../styles/Cart.css";

function CartItem({ item, onUpdate, onRemove }) {
  const handleQtyChange = (e) => {
    const qty = parseInt(e.target.value) || 1;
    onUpdate(item.product._id, qty);
  };

  return (
    <div className="cart-item-card">
      <div className="cart-item-details">
        <img src={item.product.image} alt={item.product.name} />
        <div className="cart-item-info">
          <h3>{item.product.name}</h3>
          <p>₹ {item.product.price}</p>
        </div>
      </div>

      <div className="cart-item-actions">
        <input
          type="number"
          value={item.qty}
          min="1"
          onChange={handleQtyChange}
        />
        <button onClick={() => onRemove(item.product._id)}>Remove</button>
      </div>
    </div>
  );
}

export default CartItem;
