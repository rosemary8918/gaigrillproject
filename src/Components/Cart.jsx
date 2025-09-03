import React, { useState, useEffect } from "react";
import { FaTimes } from "react-icons/fa";
import "./Cart.css";

const Cart = () => {
  const [cart, setCart] = useState([]);

  // Load cart from localStorage
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  // Remove item from cart
  const removeItem = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));

    // Dispatch custom event to update cart count in Header
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    // Add your checkout logic here
    alert(`Proceeding to checkout. Total amount: $${total.toFixed(2)}`);
  };

  return (
    <div className="cart-container">
  <h1 className="cart-title">🛒 Shopping Cart</h1>

  {cart.length === 0 ? (
    <p className="cart-empty">Your cart is empty.</p>
  ) : (
    <>
      {/* Wrap table and checkout button */}
      <div className="cart-table-wrapper">
        <table className="cart-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Subtotal</th>
              <th>Remove</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item) => (
              <tr key={item.id}>
                <td>{item.itemName}</td>
                <td>{item.quantity}</td>
                <td>${item.price.toFixed(2)}</td>
                <td>${(item.price * item.quantity).toFixed(2)}</td>
                <td>
                  <FaTimes
                    className="remove-icon"
                    onClick={() => removeItem(item.id)}
                    style={{ cursor: "pointer", color: "#ad4747" }}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>


<h2 className="cart-total">Total: ${total.toFixed(2)}</h2>
        {/* Checkout button aligned to table width */}
        <div className="checkout-btn-wrapper">
          <button className="checkout-btn" onClick={handleCheckout}>
            Checkout
          </button>
        </div>
      </div>

      
    </>
  )}
</div>


  );
};

export default Cart;
