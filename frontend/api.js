const API_URL = 'http://localhost:5000/api';

const getToken = () => {
  return localStorage.getItem('token');
};

const getAuthHeaders = () => {
  const token = getToken();
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };
};

export const signup = async (name, email, password, role) => {
  const response = await fetch(`${API_URL}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password, role })
  });
  return response.json();
};

export const login = async (email, password) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  return response.json();
};

export const addProduct = async (productData) => {
  const response = await fetch(`${API_URL}/products/add`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(productData)
  });
  return response.json();
};

export const getProducts = async () => {
  const response = await fetch(`${API_URL}/products/list`, {
    headers: getAuthHeaders()
  });
  return response.json();
};

export const verifyProduct = async (productId) => {
  const response = await fetch(`${API_URL}/products/verify/${productId}`);
  return response.json();
};

export const verifyByBarcode = async (barcode) => {
  const response = await fetch(`${API_URL}/products/verify-barcode/${barcode}`);
  return response.json();
};

export const saveAuth = (token, user) => {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
};

export const getUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

export const isAuthenticated = () => {
  return !!getToken();
};
