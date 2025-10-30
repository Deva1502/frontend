import React from 'react';
import './ReceiptModal.css';

const ReceiptModal = ({ receipt, onClose }) => {
  return (
    <div className="receipt-modal">
      <div className="modal-content">
        <button className="close-btn" onClick={onClose}>×</button>
        <div className="receipt">
          <h2>✓ Order Confirmed!</h2>
          <div className="receipt-details">
            <p><strong>Order ID:</strong> {receipt.orderId}</p>
            <p><strong>Customer:</strong> {receipt.customerName}</p>
            <p><strong>Email:</strong> {receipt.customerEmail}</p>
            <p><strong>Date:</strong> {new Date(receipt.timestamp).toLocaleString()}</p>
            
            <h3>Items:</h3>
            <ul>
              {receipt.items.map((item, index) => (
                <li key={index}>
                  {item.name} x {item.quantity} = ${item.total.toFixed(2)}
                </li>
              ))}
            </ul>
            
            <h3 className="total">Total: ${receipt.total}</h3>
            <p className="status">Status: {receipt.status}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceiptModal;
