import React, { useContext } from "react";
import { CartContext } from "../Cartcontext/Cartcontext";
import { FaPlus, FaMinus, FaTrash } from "react-icons/fa";
import "./Cart.css";

// shopping cart page
const Cart = () => {
  // grab stuff from context
  const { cart, incrementQty, decrementQty, removeFromCart, getTotal } = useContext(CartContext);

  return (
    <div className="cart-page">
      <h2 style={{ marginTop: "55px", marginBottom: "20px" }}>🛒 Your Cart</h2>

      {/* if cart is empty */}
      {cart.length === 0 ? (
        <p style={{ fontSize: "18px", opacity: 0.6 }}>Cart is empty... add something?</p>
      ) : (
        <div className="cart-list">
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              {/* product image */}
              <div className="cart-image">
                <img src={item.image} alt={item.title} />
              </div>

              {/* item details */}
              <div className="cart-info">
                <p className="cart-title">{item.title}</p>
                
                {/* quantity controls */}
                <div className="cart-qty">
                  <button onClick={() => decrementQty(item.id)} className="qty-btn">
                    <FaMinus />
                  </button>

                  <span>{item.qty}</span>

                  <button onClick={() => incrementQty(item.id)} className="qty-btn">
                    <FaPlus />
                  </button>

                  {/* remove button */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="qty-btn remove"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>

              {/* price */}
              <div className="cart-price">
                <p>₹{(item.price * item.qty).toFixed(2)}</p> 
                {/* NOTE: used .toFixed(2) so it looks cleaner */}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* total */}
      {cart.length > 0 && (
        <div className="cart-total">
          <h3>Total: ₹{getTotal().toFixed(2)}</h3>
        </div>
      )}
    </div>
  );
};

export default Cart;
