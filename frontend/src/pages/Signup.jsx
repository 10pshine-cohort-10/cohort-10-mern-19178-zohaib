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
    'w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent';

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-linear-to-br from-indigo-100 via-white to-purple-100">
      <div className="flex items-center gap-2 mb-6">
        <span className="w-10 h-10 rounded-xl bg-indigo-600 text-white text-xl font-bold flex items-center justify-center shadow-lg">
          N
        </span>
        <span className="text-2xl font-bold tracking-tight">Notely</span>
      </div>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-white p-8 rounded-3xl shadow-xl border border-slate-100 space-y-4"
      >
        <div className="text-center">
          <h2 className="text-2xl font-bold">Create account</h2>
          <p className="text-sm text-slate-500 mt-1">Start organizing your notes</p>
        </div>

        {error && <p className="bg-red-50 text-red-600 text-sm p-3 rounded-xl">{error}</p>}

        <input className={inputClass} name="name" placeholder="Name" value={form.name} onChange={handleChange} />
        <input className={inputClass} name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <input className={inputClass} name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} />

        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white font-semibold py-3 rounded-xl shadow-md shadow-indigo-200 transition"
        >
          Sign up
        </button>

        <p className="text-center text-sm text-slate-500">
          Already have an account?{' '}
          <Link to="/login" className="text-indigo-600 font-semibold hover:underline">
            Log in
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Signup;