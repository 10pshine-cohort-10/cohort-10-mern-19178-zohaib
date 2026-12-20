import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import client from '../api/client';

function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await client.post('/auth/signup', form);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }

  };

  const inputClass =
    'w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500';

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm bg-white p-8 rounded-2xl shadow-lg space-y-4">
        <h2 className="text-2xl font-bold text-center">Create account</h2>
        {error && <p className="bg-red-50 text-red-600 text-sm p-2 rounded-lg">{error}</p>}
        <input className={inputClass} name="name" placeholder="Name" value={form.name} onChange={handleChange} />
        <input className={inputClass} name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <input className={inputClass} name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} />
        <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 rounded-lg transition">
          Sign up
        </button>
        <p className="text-center text-sm text-slate-500">
          Already have an account? <Link to="/login" className="text-indigo-600 font-medium">Log in</Link>
        </p>
      </form>
    </div>
  );
}
export default Signup;