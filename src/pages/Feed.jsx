import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

export default function Feed() {
  const [articles, setArticles] = useState([]);
  const [filters, setFilters] = useState({ category: '', q: '', author: '' });
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const pageSize = 10;

  useEffect(() => {
    fetchArticles();
  }, [filters, page]);

  const fetchArticles = async () => {
    try {
      const res = await api.get('/feed', { params: { ...filters, page, pageSize } });
      if (res.data.Success) {
        setArticles(res.data.Object);
        setTotal(res.data.TotalSize);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const totalPages = Math.ceil(total / pageSize);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">News Feed</h1>
      <div className="flex gap-4 mb-6">
        <input type="text" placeholder="Search by keyword" className="border p-2 rounded" value={filters.q} onChange={e => setFilters({...filters, q: e.target.value, page:1})} />
        <input type="text" placeholder="Author name" className="border p-2 rounded" value={filters.author} onChange={e => setFilters({...filters, author: e.target.value, page:1})} />
        <select className="border p-2 rounded" value={filters.category} onChange={e => setFilters({...filters, category: e.target.value, page:1})}>
          <option value="">All Categories</option>
          <option>Tech</option><option>Politics</option><option>Sports</option><option>Health</option>
        </select>
      </div>
      <div className="space-y-4">
        {articles.map(article => {
          const articleId = article.id || article._id;
          return (
            <div key={articleId} className="border p-4 rounded shadow">
              <Link to={`/article/${articleId}`}>
                <h2 className="text-xl font-semibold hover:text-blue-600">{article.title}</h2>
              </Link>
              <p className="text-gray-600">By {article.author.name} | Category: {article.category}</p>
              <p className="mt-2">{article.content.substring(0, 150)}...</p>
            </div>
          );
        })}
      </div>
      <div className="flex justify-between mt-6">
        <button disabled={page===1} onClick={() => setPage(p=>p-1)} className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50">Previous</button>
        <span>Page {page} of {totalPages}</span>
        <button disabled={page===totalPages} onClick={() => setPage(p=>p+1)} className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50">Next</button>
      </div>
    </div>
  );
}