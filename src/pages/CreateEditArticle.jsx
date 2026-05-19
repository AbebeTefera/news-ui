import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';

export default function CreateEditArticle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', content: '', category: 'Tech', status: 'Draft' });
  const [error, setError] = useState('');

  useEffect(() => {
  if (id) {
    const fetchArticle = async () => {
      try {
        const res = await api.get(`/articles/${id}`);
        if (res.data.Success) {
          const article = res.data.Object;
          setForm({
            title: article.title,
            content: article.content,
            category: article.category,
            status: article.status,
          });
        }
      } catch (err) {
        console.error(err);
        setError('Failed to load article');
      }
    };
    fetchArticle();
  }
}, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        await api.put(`/articles/${id}`, form);
      } else {
        await api.post('/articles', form);
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.Errors?.[0] || 'Failed to save');
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">{id ? 'Edit Article' : 'Create Article'}</h1>
      {error && <div className="text-red-500 mb-2">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" placeholder="Title (1-150 chars)" className="w-full p-2 border rounded" value={form.title} onChange={e => setForm({...form, title: e.target.value})} required />
        <textarea placeholder="Content (min 50 chars)" rows="8" className="w-full p-2 border rounded" value={form.content} onChange={e => setForm({...form, content: e.target.value})} required />
        <select className="w-full p-2 border rounded" value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
          <option>Tech</option><option>Politics</option><option>Sports</option><option>Health</option>
        </select>
        <select className="w-full p-2 border rounded" value={form.status} onChange={e => setForm({...form, status: e.target.value})}>
          <option>Draft</option><option>Published</option>
        </select>
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">Publish / Update</button>
      </form>
    </div>
  );
}