import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

function AdminDashboard() {
  const [employees, setEmployees] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [selectedSection, setSelectedSection] = useState('Employees'); // Employees, Menu, Orders
  const [selectedDepartment, setSelectedDepartment] = useState('All'); // for filtering employees
  const navigate = useNavigate();

  // Fetch employees
  useEffect(() => {
    axios.get('http://localhost:5080/api/Employees')
      .then(res => setEmployees(res.data))
      .catch(err => console.error(err));
  }, []);

  // Fetch menu items
  useEffect(() => {
    axios.get('http://localhost:5080/api/MenuItems')
      .then(res => setMenuItems(res.data))
      .catch(err => console.error(err));
  }, []);

  // Fetch orders
  useEffect(() => {
    axios.get('http://localhost:5080/api/Orders')
      .then(res => setOrders(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleLogout = () => {
    navigate('/backend-dashboard'); 
  };

  // Employee counts
  const adminCount = employees.filter(emp => emp.department === 'Admin').length;
  const kitchenCount = employees.filter(emp => emp.department === 'Chef/Kitchen').length; 
  const frontdeskCount = employees.filter(emp => emp.department === 'Front Desk').length; 

  // Filter employees by department
  const filteredEmployees = selectedDepartment === 'All'
    ? employees
    : employees.filter(emp => emp.department === selectedDepartment);

  return (
    <div className="admin-container">
      <div className="admin-dashboard">

        {/* Header */}
        <header className="admin-header">
          <h2 className="admin-title">Admin Dashboard</h2>
          <div className="logout-wrapper">
            <button className="admin-logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </header>

        {/* Small Circular Boxes */}
        <div className="circular-boxes">
          <div 
            className={`circular-box ${selectedSection === 'Employees' ? 'active' : ''}`}
            onClick={() => setSelectedSection('Employees')}
          >
            Employees
          </div>
          <div 
            className={`circular-box ${selectedSection === 'Menu' ? 'active' : ''}`}
            onClick={() => setSelectedSection('Menu')}
          >
            Menu
          </div>
          <div 
            className={`circular-box ${selectedSection === 'Orders' ? 'active' : ''}`}
            onClick={() => setSelectedSection('Orders')}
          >
            Orders
          </div>
        </div>

        {/* Dashboard Boxes - always visible */}
        <div className="dashboard-boxes">
          <div 
            className="dashboard-box total-box" 
            onClick={() => { setSelectedSection('Employees'); setSelectedDepartment('All'); }}
          >
            <div className="label">Total Employees</div>
            <div className="count">{employees.length}</div>
          </div>
          <div 
            className="dashboard-box admin-box" 
            onClick={() => { setSelectedSection('Employees'); setSelectedDepartment('Admin'); }}
          >
            <div className="label">Admin</div>
            <div className="count">{adminCount}</div>
          </div>
          <div 
            className="dashboard-box chef-box" 
            onClick={() => { setSelectedSection('Employees'); setSelectedDepartment('Chef/Kitchen'); }}
          >
            <div className="label">Chef/Kitchen</div>
            <div className="count">{kitchenCount}</div>
          </div>
          <div 
            className="dashboard-box frontdesk-box" 
            onClick={() => { setSelectedSection('Employees'); setSelectedDepartment('Front Desk'); }}
          >
            <div className="label">Front Desk</div>
            <div className="count">{frontdeskCount}</div>
          </div>
        </div>

        {/* Section Content */}
        {selectedSection === 'Employees' && (
          <div className="admin-employees-container">
            <h2>{selectedDepartment === 'All' ? 'All Employees' : selectedDepartment}</h2>
            <div className="admin-employee-table">
              <div className="admin-employee-row header">
                <div>ID</div>
                <div>Name</div>
                <div>Role</div>
                <div>Employee ID</div>
                <div>Email</div>
                <div>Phone</div>
                <div>Address</div>
                <div>Department</div>
              </div>
              {filteredEmployees.map(emp => (
                <div key={emp.id} className="admin-employee-row">
                  <div>{emp.id}</div>
                  <div>{emp.name}</div>
                  <div>{emp.role}</div>
                  <div>{emp.employee_Id}</div>
                  <div>{emp.email}</div>
                  <div>{emp.phone}</div>
                  <div>{emp.address}</div>
                  <div>{emp.department}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {selectedSection === 'Menu' && (
  <div className="admin-employees-container">
    <h2>Menu</h2>
    <div className="admin-employee-table">
      <div className="admin-employee-row header">
        <div>ID</div>
        <div>Item Name</div>
        <div>Category</div>
        <div>Type</div>
        <div>Price</div>
        <div>Description</div>
      </div>
      {menuItems.map(item => (
        <div key={item.id} className="admin-employee-row">
          <div>{item.id}</div>
          <div>{item.itemName}</div>
          <div>{item.category}</div>
          <div>{item.type}</div>
          <div>{item.price}</div>
          <div>{item.description}</div>
        </div>
      ))}
    </div>
  </div>
)}

        {selectedSection === 'Orders' && (
  <div className="admin-employees-container">
    <h2>Orders</h2>
    <div className="admin-employee-table">
      <div className="admin-employee-row header">
        <div>ID</div>
        <div>Customer ID</div>
        <div>Menu Item</div>
        <div>Quantity</div>
        <div>Status</div>
      </div>
      {orders.map(order => (
        <div key={order.id} className="admin-employee-row">
          <div>{order.orderId}</div>
          <div>{order.customerId}</div> {/* Use customerId instead of employeeName */}
          <div>{order.menuItemName}</div>
          <div>{order.quantity}</div>
          <div>{order.status}</div>
        </div>
      ))}
    </div>
  </div>
)}


      </div>
    </div>
  );
}

export default AdminDashboard;
