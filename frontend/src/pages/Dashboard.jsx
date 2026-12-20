import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import client from '../api/client';

function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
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

  const filtered = notes.filter((n) =>
    n.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-indigo-600">Notely</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-500">Hi, {user.name}</span>
            <button onClick={logout} className="text-sm text-slate-600 hover:text-red-600">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between mb-6">
          <input
            className="w-full sm:max-w-xs border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Search notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            onClick={() => navigate('/notes/new')}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2 rounded-lg transition"
          >
            + New note
          </button>
        </div>

        {error && <p className="bg-red-50 text-red-600 text-sm p-2 rounded-lg mb-4">{error}</p>}

        {filtered.length === 0 ? (
          <div className="text-center py-16 text-slate-500">
            <p className="text-lg font-medium">No notes found</p>
            <p className="text-sm">Create your first note to get started.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((note) => (
              <div
                key={note.id}
                className="bg-white rounded-2xl shadow-sm hover:shadow-md transition p-5 flex flex-col"
              >
                <h3 className="font-semibold text-lg mb-1 truncate">{note.title}</h3>
                <div
                  className="text-sm text-slate-500 line-clamp-3 mb-4"
                  dangerouslySetInnerHTML={{ __html: note.content }}
                />
                <div className="mt-auto flex items-center justify-between">
                  <span className="text-xs text-slate-400">
                    {new Date(note.updated_at).toLocaleDateString()}
                  </span>
                  <div className="flex gap-3">
                    <button
                      onClick={() => navigate(`/notes/${note.id}/edit`)}
                      className="text-sm text-indigo-600 hover:text-indigo-800"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(note.id)}
                      className="text-sm text-red-500 hover:text-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default Dashboard;