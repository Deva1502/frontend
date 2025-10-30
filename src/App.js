import React, { useState } from 'react';
import ProductGrid from './components/ProductGrid';
import Cart from './components/Cart';
import CheckoutForm from './components/CheckoutForm';
import ReceiptModal from './components/ReceiptModal';
import './App.css';

function App() {
  const [cartRefresh, setCartRefresh] = useState(0);
  const [showCheckout, setShowCheckout] = useState(false);
  const [checkoutItems, setCheckoutItems] = useState([]);
  const [receipt, setReceipt] = useState(null);

  const handleCartUpdate = () => {
    setCartRefresh(prev => prev + 1);
  };

  const handleCheckout = (items) => {
    setCheckoutItems(items);
    setShowCheckout(true);
  };

  const handleCheckoutSuccess = (receiptData) => {
    setReceipt(receiptData);
    setShowCheckout(false);
    setCartRefresh(prev => prev + 1);
  };

  return (
    <div className="App">
      <header>
        <h1>🛒 Vibe Commerce</h1>
        <p>Your Modern Shopping Experience</p>
      </header>
      
      <div className="main-container">
        <div className="products-section">
          <ProductGrid onCartUpdate={handleCartUpdate} />
        </div>
        
        <div className="cart-section">
          <Cart 
            refreshTrigger={cartRefresh} 
            onCheckout={handleCheckout}
          />
        </div>
      </div>

      {showCheckout && (
        <CheckoutForm
          cartItems={checkoutItems}
          onClose={() => setShowCheckout(false)}
          onSuccess={handleCheckoutSuccess}
        />
      )}

      {receipt && (
        <ReceiptModal
          receipt={receipt}
          onClose={() => setReceipt(null)}
        />
      )}
    </div>
  );
}

export default App;
