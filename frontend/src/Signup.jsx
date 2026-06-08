import React, { useState } from 'react';
import './CSS/style.css';
import axios from 'axios';

export default function Signup() {
  const [formData, setFormData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    password: '',
    confirm_password: '',
    role: 'user'
  });

  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setIsError(false);

    if (formData.role === 'admin') {
      setIsError(true);
      setMessage('Admin creation is restricted.');
      return;
    }

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/user/Signup`,
        {
          firstname: formData.firstname,
          lastname: formData.lastname,
          email: formData.email,
          password: formData.password,
          confirm_password: formData.confirm_password
        }
      );
      setMessage(response.data.message || 'Registration Success!');
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
      }
    } catch (error) {
      setIsError(true);
      setMessage(error.response?.data?.message || 'Server error during registration.');
    }
  };

  return (
    <div className="outer">
      <div className="form">
        <h1>Welcome to Stayease</h1>

        {message && (
          <div style={{ color: isError ? '#ff4d4d' : '#2ecc71', marginBottom: '15px', fontWeight: 'bold' }}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <label htmlFor="role">Register As</label>
          <select
            name="role"
            id="role"
            value={formData.role}
            onChange={handleChange}
            style={{ width: '100%', padding: '10px', marginBottom: '15px', borderRadius: '4px' }}
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          <label htmlFor="firstname">First Name</label>
          <input type="text" name="firstname" id="firstname" placeholder="Enter your First Name" value={formData.firstname} onChange={handleChange} required />

          <label htmlFor="lastname">Last Name</label>
          <input type="text" name="lastname" id="lastname" placeholder="Enter your Last Name" value={formData.lastname} onChange={handleChange} required />

          <label htmlFor="email">Email</label>
          <input type="email" name="email" id="email" placeholder="Enter your email" value={formData.email} onChange={handleChange} required />

          <label htmlFor="password">Password</label>
          <input type="password" name="password" id="password" placeholder="Create password" value={formData.password} onChange={handleChange} required />

          <label htmlFor="confirm_password">Confirm Password</label>
          <input type="password" name="confirm_password" id="confirm_password" placeholder="Repeat your password" value={formData.confirm_password} onChange={handleChange} required />

          <div className="links">
            <a href='/login'>Already have an Account!</a>
          </div>

          <input type="submit" value="Register" className="button" />
        </form>
      </div>
    </div>
  );
}