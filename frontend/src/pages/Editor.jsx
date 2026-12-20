import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import client from '../api/client';
import Navbar from '../components/Navbar';

function Editor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(Boolean(id));
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    client
      .get(`/notes/${id}`)
      .then(({ data }) => {
        if (cancelled) return;
        setTitle(data.title);
        setContent(data.content);
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) setError('Could not load note');
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleSave = async () => {
    if (saving || loading) return;
    setSaving(true);
    setError('');
    try {
      if (id) {
        await client.put(`/notes/${id}`, { title, content });
      } else {
        await client.post('/notes', { title, content });
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save note');
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-10">
        <div className="mb-6">
          <button
            onClick={() => navigate('/dashboard')}
            className="text-sm font-medium text-slate-500 hover:text-indigo-600"
          >
            ← Back to notes
          </button>
          <h1 className="text-3xl font-bold tracking-tight mt-2">
            {id ? 'Edit note' : 'New note'}
          </h1>
        </div>

        {error && <p className="bg-red-50 text-red-600 text-sm p-3 rounded-xl mb-6">{error}</p>}

        <div className="bg-white rounded-3xl border border-slate-100 shadow-lg p-6 sm:p-8 space-y-5">
          <input
            className="w-full text-2xl font-bold placeholder-slate-300 border-b-2 border-slate-100 pb-3 focus:outline-none focus:border-indigo-500 transition disabled:opacity-50"
            placeholder="Note title"
            value={title}
            disabled={loading}
            onChange={(e) => setTitle(e.target.value)}
          />
          <ReactQuill
            theme="snow"
            value={content}
            onChange={setContent}
            readOnly={loading}
            placeholder="Start writing..."
          />
          <div className="flex justify-end gap-3 pt-2">
            <button
              onClick={() => navigate('/dashboard')}
              className="px-5 py-2.5 rounded-xl border border-slate-200 font-medium text-slate-600 hover:bg-slate-50 transition"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={saving || loading}
              className="bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white font-semibold px-6 py-2.5 rounded-xl shadow-md shadow-indigo-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? 'Saving...' : 'Save note'}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Editor;