import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Form.css';
import { login } from '../API/auth';  // Make sure path is correct

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      setError('Please fill username and password');
      return;
    }

    try {
      const res = await login({ username, password });

      // Save username and email from response
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('userUsername', res.data.username);
      localStorage.setItem('userEmail', res.data.email);

      navigate('/customer-dashboard');
    } catch (err) {
      const errorMsg = err.response?.data || 'Login failed';
      setError(typeof errorMsg === 'string' ? errorMsg : 'Login failed');
    }
  };

  return (
    <div className="form-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <label>Username</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter your username"
        />

        <label>Password</label>
        <div className="password-field">
          <input
            type={showPass ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
          />
          <span
            onClick={() => setShowPass(!showPass)}
            style={{ cursor: 'pointer' }}
            aria-label="Toggle password visibility"
          >
            {showPass ? '🙈' : '👁️'}
          </span>
        </div>

        {error && <p className="error">{error}</p>}

        <button type="submit">Login</button>

        {/* Forgot Password Link */}
        <div style={{ marginTop: '10px', textAlign: 'center' }}>
          <Link to="/forgot-password" style={{ textDecoration: 'none', color: 'blue' }}>
            Forgot your password?
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Login;
