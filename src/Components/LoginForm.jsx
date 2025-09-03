import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

const LoginForm = ({ role }) => {
  const location = useLocation();
  const navigate = useNavigate();

  // Extract from state
  const { employeeId: stateEmployeeId, password: statePassword, name } = location.state || {};

  const [employeeId, setEmployeeId] = useState(stateEmployeeId || '');
  const [password, setPassword] = useState(statePassword || '');
  const [error, setError] = useState('');

  useEffect(() => {
    // If no employeeId but name exists, fetch employeeId by name
    if (!stateEmployeeId && name) {
      axios.get(`http://localhost:5080/api/Employees/by-name/${encodeURIComponent(name)}`)
        .then(res => {
          if (res.data?.employee_Id) {
            setEmployeeId(res.data.employee_Id);
          } else {
            setError('Employee ID not found');
          }
        })
        .catch(() => setError('Failed to fetch employee ID'));
    }

    // If no info at all
    if (!stateEmployeeId && !name) {
      setError('No user info provided. Please select a user first.');
    }
  }, [stateEmployeeId, name]);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Here your real auth logic; this is just a simple example
    if (password === 'admin123') {
      alert(`Login successful for ID: ${employeeId}`);
      navigate(`/${role.toLowerCase()}-dashboard`);
    } else {
      setError('Incorrect password');
    }
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      backgroundColor: '#f5f5f5',
    }}>
      <div style={{
        backgroundColor: '#fff',
        padding: '30px',
        borderRadius: '10px',
        boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)',
        width: '350px'
      }}>
        <h2 style={{ textAlign: 'center' }}>{role} Login</h2>

        {error && <p style={{ color: 'red', textAlign: 'center', marginBottom: '15px' }}>{error}</p>}

        <form onSubmit={handleSubmit}>
          <label>Username</label>
          <input
            type="text"
            value={employeeId}
            readOnly
            placeholder="Loading..."
            style={{
              width: '100%',
              padding: '10px',
              margin: '10px 0',
              borderRadius: '5px',
              border: '1px solid #ccc',
              backgroundColor: '#e9ecef'
            }}
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '10px',
              margin: '10px 0',
              borderRadius: '5px',
              border: '1px solid #ccc'
            }}
          />

          <button
            type="submit"
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: '5px',
              backgroundColor: '#007bff',
              color: '#fff',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            Login
          </button>
        </form>

        <p style={{ marginTop: '10px', textAlign: 'center' }}>
          <a href="#">Forgot Password?</a>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;
