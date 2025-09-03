import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';


const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [token, setToken] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

     try {
      const res = await axios.post('http://localhost:5080/api/Login/forgot-password', email, {
        headers: { 'Content-Type': 'application/json' }
      });

      setMessage(res.data.message);
      setToken(res.data.token); // token for testing
    } catch (err) {
      setMessage(err.response?.data || 'Error sending request');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: 'auto' }}>
      <h2>Forgot Password</h2>
      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
        />
        <button type="submit">Submit</button>
      </form>

      {message && <p>{message}</p>}
      {token && (
        <p style={{ color: 'red' }}>
          Token: {token}  
          <br /> (Use this in reset password form)
        </p>
      )}

      {/* Add link to Reset Password page */}
      <div style={{ marginTop: '20px' }}>
        <Link to="/reset-password" style={{ textDecoration: 'none', color: 'blue' }}>
          Go to Reset Password
        </Link>
      </div>
    </div>
  );
};

export default ForgotPassword;
