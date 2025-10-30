import React, { useState, useEffect } from 'react';
import { getCart, removeFromCart, updateCartItem } from '../services/api';
import './Cart.css';

const Cart = ({ refreshTrigger, onCheckout }) => {
  const [cart, setCart] = useState({ items: [], subTotal: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCart();
  }, [refreshTrigger]);

  const fetchCart = async () => {
    try {
      const data = await getCart();
      setCart(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching cart:', error);
      setLoading(false);
    }
  };

  const handleRemove = async (productId) => {
    try {
      const updatedCart = await removeFromCart(productId);
      setCart(updatedCart);
    } catch (error) {
      console.error('Error removing item:', error);
    }
  };

  const handleQuantityChange = async (productId, newQuantity) => {
    try {
      const updatedCart = await updateCartItem(productId, newQuantity);
      setCart(updatedCart);
    } catch (error) {
      console.error('Error updating quantity:', error);
    }
  };

  if (loading) return <div className="loading">Loading cart...</div>;

  return (
    <div className="cart">
      <h2>Shopping Cart ({cart.items.length} items)</h2>
      {cart.items.length === 0 ? (
        <p className="empty-cart">Your cart is empty</p>
      ) : (
        <>
          <div className="cart-items">
            {cart.items.map(item => (
              <div key={item.productId} className="cart-item">
                <div className="item-details">
                  <h4>{item.name}</h4>
                  <p className="item-price">${item.price.toFixed(2)}</p>
                </div>
                <div className="item-controls">
                  <div className="quantity-controls">
                    <button 
                      onClick={() => handleQuantityChange(item.productId, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button 
                      onClick={() => handleQuantityChange(item.productId, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <p className="item-total">${item.total.toFixed(2)}</p>
                  <button 
                    onClick={() => handleRemove(item.productId)}
                    className="remove-btn"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <h3>Total: ${cart.subTotal.toFixed(2)}</h3>
            <button 
              onClick={() => onCheckout(cart.items)}
              className="checkout-btn"
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
