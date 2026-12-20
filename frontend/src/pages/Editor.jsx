import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import client from '../api/client';

function Editor() {
  const { id } = useParams();            
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    client
      .get(`/notes/${id}`)
      .then(({ data }) => {
        setTitle(data.title);
        setContent(data.content);
      })
      .catch(() => setError('Could not load note'));
  }, [id]);

  const handleSave = async () => {
    try {
      if (id) {
        await client.put(`/notes/${id}`, { title, content });
      } else {
        await client.post('/notes', { title, content });   
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save note');
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">{id ? 'Edit note' : 'New note'}</h1>
      {error && <p className="bg-red-50 text-red-600 text-sm p-2 rounded-lg mb-4">{error}</p>}

      <input
        className="w-full border border-slate-300 rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}               
      />

      <div className="bg-white rounded-lg">
        <ReactQuill theme="snow" value={content} onChange={setContent} />
      </div>

      <div className="flex gap-3 mt-4">
        <button onClick={handleSave} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition">
          Save
        </button>
        <button onClick={() => navigate('/dashboard')} className="px-4 py-2 rounded-lg border border-slate-300 hover:bg-slate-100">
          Cancel
        </button>
      </div>
    </div>
  );
}

export default Editor;