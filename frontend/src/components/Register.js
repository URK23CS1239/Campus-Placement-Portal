import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Register(){
  const [form, setForm] = useState({ full_name:'', email:'', username:'', password:'', confirmPassword:'' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    if (!form.full_name || !form.email || !form.username || !form.password) {
      setError('Please fill all required fields.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    try {
      const res = await api.post('/auth/register', {
        full_name: form.full_name, email: form.email, username: form.username, password: form.password
      });
      alert(res.data.message);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Server error');
    }
  };

  return (
    <div style={{maxWidth:420, margin:'40px auto'}}>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <div><label>Full Name</label><br/><input name="full_name" value={form.full_name} onChange={handleChange} /></div>
        <div><label>Email</label><br/><input name="email" value={form.email} onChange={handleChange} /></div>
        <div><label>Username</label><br/><input name="username" value={form.username} onChange={handleChange} /></div>
        <div><label>Password</label><br/><input type="password" name="password" value={form.password} onChange={handleChange} /></div>
        <div><label>Confirm Password</label><br/><input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} /></div>
        {error && <div style={{color:'red'}}>{error}</div>}
        <button type="submit" style={{marginTop:10}}>Register</button>
      </form>
    </div>
  );
}
