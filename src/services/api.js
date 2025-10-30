import axios from 'axios';

// Force axios to use XMLHttpRequest adapter (browser-only)
const axiosInstance = axios.create({
  baseURL: 'http://localhost:5000/api',
  adapter: 'xhr' // This forces browser adapter
});

export const getProducts = async () => {
  const response = await axiosInstance.get('/products');
  return response.data.data;
};

export const getCart = async () => {
  const response = await axiosInstance.get('/cart');
  return response.data.data;
};

export const addToCart = async (productId, quantity, name, price) => {
  const response = await axiosInstance.post('/cart', {
    productId,
    quantity,
    name,
    price
  });
  return response.data.data;
};

export const removeFromCart = async (productId) => {
  const response = await axiosInstance.delete(`/cart/${productId}`);
  return response.data.data;
};

export const updateCartItem = async (productId, quantity) => {
  const response = await axiosInstance.put(`/cart/${productId}`, {
    quantity
  });
  return response.data.data;
};

export const checkout = async (cartItems, customerName, customerEmail) => {
  const response = await axiosInstance.post('/checkout', {
    cartItems,
    customerName,
    customerEmail
  });
  return response.data.data;
};
