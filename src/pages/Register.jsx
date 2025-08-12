// src/pages/Register.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import api from '../api';

export default function Register() {
  const navigate = useNavigate();

  const handleRegister = async (form) => {
    try {
      const res = await api.post('/auth/register', form);
      const token = res.data.token;
      localStorage.setItem('token', token);
      navigate('/me');
    } catch (err) {
      alert(err.response?.data?.msg || 'Registration failed');
    }
  };

  return (
    <div className="center-page">
      <h2>Create account</h2>
      <AuthForm
        initial={{ name: '', email: '', password: '' }}
        submitText="Register"
        onSubmit={handleRegister}
      />
    </div>
  );
}
