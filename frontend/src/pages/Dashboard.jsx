import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import client from '../api/client';

function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const loadNotes = async () => {
    try {
      const { data } = await client.get('/notes');
      setNotes(data);
    } catch (err) {
      setError('Could not load notes');
    }
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const handleDelete = async (id) => {
    try {
      await client.delete(`/notes/${id}`);
      loadNotes();
    } catch (err) {
      setError('Could not delete note');
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">My Notes</h1>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/notes/new')}
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-3 py-1.5 rounded-lg transition"
          >
            New note
          </button>
          <span className="text-sm text-slate-500">{user.name}</span>
          <button onClick={logout} className="text-sm text-slate-600 hover:text-red-600">Logout</button>
        </div>
      </header>

      {error && <p className="bg-red-50 text-red-600 text-sm p-2 rounded-lg mb-4">{error}</p>}

      {notes.length === 0 ? (
        <p className="text-slate-500">No notes yet.</p>
      ) : (
        <ul className="space-y-3">
          {notes.map((note) => (
            <li key={note.id} className="bg-white p-4 rounded-xl shadow flex items-start justify-between">
              <div>
                <h3 className="font-semibold">{note.title}</h3>
                <div className="text-sm text-slate-500" dangerouslySetInnerHTML={{ __html: note.content }} />
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => navigate(`/notes/${note.id}/edit`)}
                  className="text-sm text-indigo-600 hover:text-indigo-800"
                >
                  Edit
                </button>
                <button onClick={() => handleDelete(note.id)} className="text-sm text-red-500 hover:text-red-700">
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dashboard;