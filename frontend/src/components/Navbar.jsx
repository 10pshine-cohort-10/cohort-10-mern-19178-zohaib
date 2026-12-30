import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
  <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b border-slate-200">
    <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
      <Link to="/dashboard" className="flex items-center gap-2">
        <span className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold flex items-center justify-center">N</span>
        <span className="text-lg font-bold tracking-tight">Notely</span>
      </Link>
      <div className="flex items-center gap-4">
        <Link to="/profile" className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-indigo-600">
          <span className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-semibold">
            {user.name ? user.name[0].toUpperCase() : '?'}
          </span>
          <span className="hidden sm:inline">{user.name}</span>
        </Link>
        <button onClick={logout} className="text-sm font-medium text-slate-500 hover:text-red-600">Logout</button>
      </div>
    </div>
  </header>
);
}

export default Navbar;