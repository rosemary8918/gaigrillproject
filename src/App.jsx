import React, { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './Components/Header';
import AboutUs from './Components/AboutUs';
import MainContent from './Components/MainContent';
import Footer from './Components/Footer';
import MenuContent from './Components/MenuContent';
import SearchBar from './Components/SearchBar';
import FilteredMenu from './Components/FilteredMenu';
import Cart from './Components/Cart';
import Login from './Components/Login';
import Signup from './Components/Signup';
import CustomerDashboard from './Components/CustomerDashboard';
import AdminDashboard from './Components/AdminDashboard';
import BackendDashboard from './Components/BackendDashboard';
import LoginForm from './Components/LoginForm';
import AdminList from './Components/AdminList';
import ForgotPassword from './Components/ForgotPswd';
import ResetPassword from './Components/ResetPswd';
import FrontdeskList from './Components/FrontdeskList';
import FrontdeskDashboard from './Components/FrontdeskDashboard';

function ScrollToSection() {
  const { pathname } = useLocation();

  React.useEffect(() => {
    const id = pathname.replace("/", "");
    if (id) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }, [pathname]);

  return <MenuContent />;
}

function shouldHideLayout(path) {
  const prefixes = [
    '/customer',
    '/backend',
    '/admin',
    '/manager',
    '/frontdesk',
    '/chef',
  ];
  return prefixes.some(prefix => path.startsWith(prefix));
}

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const location = useLocation();
  const hideLayout = shouldHideLayout(location.pathname);

  return (
    <div className="app-container">
      {!hideLayout && <Header />}
      {!hideLayout && <SearchBar setQuery={setSearchQuery} />}

      <Routes>
        <Route path="/" element={<MainContent />} />
        <Route path="/about-us" element={<AboutUs />} />

        {/* Menu and Cart */}
        <Route
          path="/menu"
          element={
            searchQuery
              ? <FilteredMenu query={searchQuery} />
              : <MenuContent />
          }
        />
        <Route path="/cart" element={<Cart />} />

        {/* Scroll sections */}
        <Route path="/soup-salads" element={<ScrollToSection />} />
        <Route path="/tandoori-starters" element={<ScrollToSection />} />
        <Route path="/tandoori-mains" element={<ScrollToSection />} />
        <Route path="/beverages" element={<ScrollToSection />} />
        <Route path="/sides" element={<ScrollToSection />} />
        <Route path="/ice-creams" element={<ScrollToSection />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Dashboards */}
        <Route path="/customer-dashboard" element={<CustomerDashboard />} />
        <Route path="/backend-dashboard" element={<BackendDashboard />} />
        <Route path="/admin-login" element={<LoginForm role="Admin" />} />
        <Route path="/manager-login" element={<LoginForm role="Manager" />} />
        <Route path="/chef-login" element={<LoginForm role="Chef/Kitchen" />} />
        <Route path="/frontdesk-login" element={<LoginForm role="Frontdesk" />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/adminlist" element={<AdminList />} />
        <Route path="/frontdesklist" element={<FrontdeskList />} />
        <Route path="/frontdesk-dashboard" element={<FrontdeskDashboard />} />

        {/* Password */}
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Routes>

      {!hideLayout && <Footer />}
    </div>
  );
}

export default App;
