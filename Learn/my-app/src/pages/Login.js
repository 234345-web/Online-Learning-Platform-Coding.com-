import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    try {
      const response = await axios.post('http://localhost:8080/api/auth/login', {
        email,
        password,
      });

      // ✅ Store token and redirect
      if (response.status === 200) {
        localStorage.setItem('token', response.data);
        localStorage.setItem('isAdmin', 'false'); // Mark as non-admin by default
        navigate('/Home'); // Redirect to public courses or home
      }
    } catch (error) {
      console.error('Login error:', error);
      if (error.response && error.response.status === 403) {
        setErrorMsg('Invalid email or password');
      } else {
        setErrorMsg('Server error. Please try again later.');
      }
    }
  };

  return (
    <div className="login-container">
      <h2>User Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>

      {errorMsg && <p className="error">{errorMsg}</p>}

      <p>
        Don’t have an account?{' '}
        <span className="register-form" onClick={() => navigate('/register')}>
          Register here
        </span>
      </p>
    </div>
  );
}

export default Login;
