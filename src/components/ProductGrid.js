import React, { useState, useEffect } from 'react';
import { getProducts, addToCart } from '../services/api';
import './ProductGrid.css';

const ProductGrid = ({ onCartUpdate }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching products:', error);
      setLoading(false);
    }
  };

  const handleAddToCart = async (product) => {
    setAddingToCart(product.id);
    try {
      await addToCart(product.id, 1, product.name, product.price);
      onCartUpdate();
      setTimeout(() => setAddingToCart(null), 1000);
    } catch (error) {
      console.error('Error adding to cart:', error);
      setAddingToCart(null);
    }
  };

  if (loading) return <div className="loading">Loading products...</div>;

  return (
    <div className="product-grid">
      <h2>Products</h2>
      <div className="products-container">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p className="category">{product.category}</p>
            <div className="product-footer">
              <span className="price">${product.price.toFixed(2)}</span>
              <button 
                onClick={() => handleAddToCart(product)}
                disabled={addingToCart === product.id}
                className="add-to-cart-btn"
              >
                {addingToCart === product.id ? '✓ Added' : 'Add to Cart'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
