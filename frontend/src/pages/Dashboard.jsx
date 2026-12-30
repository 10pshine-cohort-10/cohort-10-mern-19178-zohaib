import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import client from '../api/client';
import Navbar from '../components/Navbar';
import DOMPurify from 'dompurify';

const accents = ['bg-indigo-500', 'bg-emerald-500', 'bg-amber-500', 'bg-rose-500', 'bg-sky-500', 'bg-violet-500'];

function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const navigate = useNavigate();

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

  const handleDelete = async () => {
    if (deleting) return;
    setDeleting(true);
    setError('');
    try {
      await client.delete(`/notes/${deleteId}`);
      await loadNotes();
    } catch (err) {
      setError('Could not delete note');
    } finally {
      setDeleting(false);
      setDeleteId(null);
    }
  };

  const filtered = notes.filter((n) =>
    n.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 py-10">
        <div className="flex flex-col sm:flex-row gap-4 sm:items-end sm:justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Your notes</h2>
            <p className="text-slate-500 mt-1">
              {notes.length} {notes.length === 1 ? 'note' : 'notes'}
            </p>
          </div>
          <div className="flex gap-3">
            <input
              className="w-full sm:w-64 bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Search notes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button
              onClick={() => navigate('/notes/new')}
              className="whitespace-nowrap bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white font-semibold px-5 py-2.5 rounded-xl shadow-md shadow-indigo-200 transition"
            >
              + New note
            </button>
          </div>
        </div>

        {error && <p className="bg-red-50 text-red-600 text-sm p-3 rounded-xl mb-6">{error}</p>}

        {filtered.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-300">
            <p className="text-lg font-semibold text-slate-700">No notes found</p>
            <p className="text-sm text-slate-500 mt-1">Create your first note to get started.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((note) => (
              <div
                key={note.id}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-200 overflow-hidden flex flex-col"
              >
                <div className={`h-1.5 ${accents[note.id % accents.length]}`} />
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-semibold text-lg mb-2 truncate">{note.title}</h3>
                  <div
                    className="text-sm text-slate-500 line-clamp-3 mb-5"
                    dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(note.content) }}
                  />
                  <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-400">
                      {new Date(note.updated_at).toLocaleDateString()}
                    </span>
                    <div className="flex gap-4">
                      <button
                        onClick={() => navigate(`/notes/${note.id}/edit`)}
                        className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => setDeleteId(note.id)}
                        className="text-sm font-medium text-red-500 hover:text-red-700"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {deleteId && (
        <div className="fixed inset-0 z-20 flex items-center justify-center px-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl p-7 text-center">
            <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-red-100 text-red-600 text-2xl flex items-center justify-center">
              !
            </div>
            <h3 className="text-xl font-bold">Delete this note?</h3>
            <p className="text-sm text-slate-500 mt-2">
              This action cannot be undone.
            </p>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setDeleteId(null)}
                disabled={deleting}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 font-medium text-slate-600 hover:bg-slate-50 transition disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold shadow-md shadow-red-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;