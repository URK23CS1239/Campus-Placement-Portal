import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [form, setForm] = useState({ identifier:'', password:'' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    if (!form.identifier || !form.password) {
      setError('Please enter username/email and password.');
      return;
    }
    try {
      const res = await api.post('/auth/login', form);
      // store token (simple)
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Server error');
    }
  };

  return (
    <div style={{maxWidth:420, margin:'40px auto'}}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div><label>Username or Email</label><br/><input name="identifier" value={form.identifier} onChange={handleChange} /></div>
        <div><label>Password</label><br/><input type="password" name="password" value={form.password} onChange={handleChange} /></div>
        {error && <div style={{color:'red'}}>{error}</div>}
        <button type="submit" style={{marginTop:10}}>Login</button>
      </form>
    </div>
  );
}
