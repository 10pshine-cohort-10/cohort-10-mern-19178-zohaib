import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

function Profile() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-md mx-auto px-4 py-10">
        <div className="bg-white rounded-2xl shadow-sm p-8 text-center space-y-3">
          <div className="w-16 h-16 mx-auto rounded-full bg-indigo-100 text-indigo-600 text-2xl font-bold flex items-center justify-center">
            {user.name ? user.name[0].toUpperCase() : '?'}
          </div>
          <h2 className="text-xl font-bold">{user.name}</h2>
          <p className="text-slate-500">{user.email}</p>
          <button
            onClick={logout}
            className="mt-4 w-full bg-red-50 hover:bg-red-100 text-red-600 font-medium py-2 rounded-lg transition"
          >
            Logout
          </button>
        </div>
      </main>
    </div>
  );
}

export default Profile;