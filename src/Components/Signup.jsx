import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Form.css';
import { signup } from '../API/auth'; // Make sure this path is correct

const Signup = () => {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!email || !username || !password || !confirm) {
      setError('All fields are required');
      return;
    }

    if (password !== confirm) {
      setError('Passwords do not match');
      return;
    }

    try {
      await signup({
        email,
        username,
        password,
        confirmPassword: confirm
      });

      alert('Account created successfully!');
      navigate('/login');
    } catch (err) {
      const errorMsg = err.response?.data || 'Signup failed';
      setError(typeof errorMsg === 'string' ? errorMsg : 'Signup failed');
    }
  };

  return (
    <div className="form-container">
      <h2>Register</h2>
      <form onSubmit={handleSignup}>
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
        />

        <label>Username</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Choose a username"
        />

        <label>Password</label>
        <div className="password-field">
          <input
            type={showPass ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Create password"
          />
          <span
            onClick={() => setShowPass(!showPass)}
            style={{ cursor: 'pointer' }}
            aria-label="Toggle password visibility"
          >
            {showPass ? '🙈' : '👁️'}
          </span>
        </div>

        <label>Confirm Password</label>
        <input
          type="password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          placeholder="Repeat password"
        />

        {error && <p className="error">{error}</p>}

        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default Signup;
