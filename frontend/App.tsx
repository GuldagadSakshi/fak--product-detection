import { useState, useEffect } from 'react';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ManufacturerDashboard from './pages/ManufacturerDashboard';
import ProductList from './pages/ProductList';
import VerifyProduct from './pages/VerifyProduct';
import Navbar from './components/Navbar';
import { getUser, isAuthenticated } from './api';

function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (isAuthenticated()) {
      const userData = getUser();
      setUser(userData);
      if (userData?.role === 'manufacturer') {
        setCurrentPage('dashboard');
      } else if (userData?.role === 'customer') {
        setCurrentPage('verify');
      }
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    if (userData.role === 'manufacturer') {
      setCurrentPage('dashboard');
    } else if (userData.role === 'customer') {
      setCurrentPage('verify');
    }
  };

  const handleSignup = (userData) => {
    setUser(userData);
    if (userData.role === 'manufacturer') {
      setCurrentPage('dashboard');
    } else if (userData.role === 'customer') {
      setCurrentPage('verify');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('login');
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  if (!user) {
    if (currentPage === 'signup') {
      return (
        <Signup
          onSignup={handleSignup}
          onNavigateToLogin={() => setCurrentPage('login')}
        />
      );
    }
    return (
      <Login
        onLogin={handleLogin}
        onNavigateToSignup={() => setCurrentPage('signup')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar
        onLogout={handleLogout}
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />

      {currentPage === 'dashboard' && user.role === 'manufacturer' && (
        <ManufacturerDashboard />
      )}

      {currentPage === 'products' && user.role === 'manufacturer' && (
        <ProductList />
      )}

      {currentPage === 'verify' && <VerifyProduct />}
    </div>
  );
}

export default App;
