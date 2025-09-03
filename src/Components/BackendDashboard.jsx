import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './BackendDashboard.css';

function BackendDashboard() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleDropdown = () => setDropdownOpen(!dropdownOpen);

  const goToLogin = (role) => {
    const lowerRole = role.toLowerCase();

    if (lowerRole === 'admin') {
      navigate('/adminlist');
    } else if (lowerRole === 'manager') {
      navigate('/managerlist');
    } else if (lowerRole === 'chef') {
      navigate('/cheflist');
    } else if (lowerRole === 'frontdesk') {
      navigate('/frontdesklist');
    } else if (lowerRole === 'payroll') {
      navigate('/payrolllist');
    }

    setDropdownOpen(false);
  };

  return (
    <div className="dashboard-page">
      <div className="title">Gagrill Restaurant dashboard</div>

      <div style={{ position: 'relative' }}>
        <button className="login-button" onClick={handleDropdown}>
          Login ▼
        </button>
        {dropdownOpen && (
          <ul className="dropdown-menu">
            <li onClick={() => goToLogin('Admin')}>Admin</li>
            <li onClick={() => goToLogin('Manager')}>Manager</li>
            <li onClick={() => goToLogin('Chef')}>Chef</li>
            <li onClick={() => goToLogin('Frontdesk')}>Frontdesk</li>
            <li onClick={() => goToLogin('Payroll')}>Payroll</li>
          </ul>
        )}
      </div>
    </div>
  );
}

export default BackendDashboard;
