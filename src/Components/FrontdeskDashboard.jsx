import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './FrontdeskDashboard.css';

export default function FrontdeskDashboard() {
  const [activeOrders, setActiveOrders] = useState([]);
  const [allOrders, setAllOrders] = useState([]);
  const [showActiveOrders, setShowActiveOrders] = useState(false);
  const [showAllOrders, setShowAllOrders] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  // Fetch active orders
  const fetchActiveOrders = () => {
    axios.get('http://localhost:5080/api/Orders/active')
      .then(res => setActiveOrders(res.data))
      .catch(err => console.error('Error fetching active orders:', err));
  };

  // Fetch all orders
  const fetchAllOrders = () => {
    axios.get('http://localhost:5080/api/Orders')
      .then(res => setAllOrders(res.data))
      .catch(err => console.error('Error fetching all orders:', err));
  };

  useEffect(() => {
    fetchActiveOrders();
    fetchAllOrders();
  }, []);

  const handleLogout = () => {
    navigate('/backend-dashboard');
  };

  // Update status in backend (only for active orders)
  const handleStatusChange = (orderId, newStatus) => {
    setActiveOrders(prev =>
      prev.map(order =>
        order.orderId === orderId ? { ...order, status: newStatus } : order
      )
    );

    axios.put(`http://localhost:5080/api/Orders/${orderId}/status`, { status: newStatus })
      .then(() => {
        setTimeout(() => {
          fetchActiveOrders();
        }, 1000);
      })
      .catch(err => console.error('Error updating status:', err));
  };

  // Filter orders by search term
  const filteredActiveOrders = activeOrders.filter(order =>
    order.orderId.toString().includes(searchTerm)
  );

  const filteredAllOrders = allOrders.filter(order =>
    order.orderId.toString().includes(searchTerm)
  );

  return (
    <div className="fdashboard-container">

      {/* Header */}
      <header className="fheader">
        <h2 className="ftitle">Frontdesk Dashboard</h2>
        <div className="logout-wrapper">
          <button className="flogout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      {/* Boxes Row */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', margin: '30px 0', flexWrap: 'wrap' }}>
        {/* All Orders Box */}
        <div
          className="orders-count-box clickable"
          onClick={() => {
            setShowAllOrders(!showAllOrders);
            setShowActiveOrders(false); // hide active orders
          }}
          style={{ cursor: 'pointer' }}
        >
          <div className="label">All Orders</div>
          <div className="count">{allOrders.length}</div>
        </div>

        {/* Active Orders Box */}
        <div
          className="orders-count-box clickable"
          onClick={() => {
            setShowActiveOrders(!showActiveOrders);
            setShowAllOrders(false); // hide all orders
          }}
          style={{ cursor: 'pointer' }}
        >
          <div className="label">Active Orders</div>
          <div className="count">{activeOrders.length}</div>
        </div>
      </div>

      {/* Search Box */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Search by Order ID..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* All Orders Table */}
      {showAllOrders && (
        <>
          {filteredAllOrders.length === 0 ? (
            <p>No orders found.</p>
          ) : (
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer ID</th>
                  <th>Order Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredAllOrders.map(order => (
                  <tr key={order.orderId}>
                    <td>{order.orderId}</td>
                    <td>{order.customerId}</td>
                    <td>{new Date(order.orderDate).toLocaleString()}</td>
                    <td>{order.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}

      {/* Active Orders Table */}
      {showActiveOrders && (
        <>
          {filteredActiveOrders.length === 0 ? (
            <p>No active orders found.</p>
          ) : (
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer ID</th>
                  <th>Order Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredActiveOrders.map(order => (
                  <tr key={order.orderId}>
                    <td>{order.orderId}</td>
                    <td>{order.customerId}</td>
                    <td>{new Date(order.orderDate).toLocaleString()}</td>
                    <td>
                      <select
                        value={order.status}
                        disabled={order.status === 'Completed'}
                        onChange={(e) => handleStatusChange(order.orderId, e.target.value)}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}

    </div>
  );
}
