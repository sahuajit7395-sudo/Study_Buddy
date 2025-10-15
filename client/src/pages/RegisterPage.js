import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: '' });
  };

  const validate = () => {
    const e = {};
    if (!form.name?.trim()) e.name = 'Name is required';
    if (!form.email?.trim()) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    if ((form.password || '').length < 6) e.password = 'Password must be at least 6 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!validate()) return;
    setLoading(true);
    const res = await register({
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password
    });
    setLoading(false);
    if (res?.success) navigate('/dashboard');
    else if (res?.error) setFormError(res.error);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <form onSubmit={onSubmit} className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold mb-2 text-gray-900">Create your account</h1>
        {formError ? <p className="text-sm text-red-600 mb-3">{formError}</p> : null}
        <input className={`input-field mb-1 ${errors.name ? 'border-red-500 focus:ring-red-500' : ''}`} placeholder="Full name" name="name" value={form.name} onChange={onChange} />
        {errors.name ? <p className="text-sm text-red-600 mb-2">{errors.name}</p> : <div className="mb-2"></div>}
        <input className={`input-field mb-1 ${errors.email ? 'border-red-500 focus:ring-red-500' : ''}`} placeholder="Email" name="email" value={form.email} onChange={onChange} />
        {errors.email ? <p className="text-sm text-red-600 mb-2">{errors.email}</p> : <div className="mb-2"></div>}
        <input type="password" className={`input-field mb-1 ${errors.password ? 'border-red-500 focus:ring-red-500' : ''}`} placeholder="Password" name="password" value={form.password} onChange={onChange} />
        {errors.password ? <p className="text-sm text-red-600 mb-3">{errors.password}</p> : <div className="mb-3"></div>}
        <button className="btn-primary w-full" disabled={loading}>{loading ? 'Creating...' : 'Sign up'}</button>
        <p className="text-sm text-gray-600 mt-4">Already have an account? <Link className="text-indigo-600" to="/login">Login</Link></p>
      </form>
    </div>
  );
};

export default RegisterPage;


