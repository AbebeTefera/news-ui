import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { getMyArticles, softDeleteArticle } from '../api/articles';

export default function Dashboard() {
  const [articles, setArticles] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const { user } = useAuth();
  const pageSize = 10;

  useEffect(() => {
    const fetchDashboard = async () => {
      const res = await getMyArticles(page, pageSize);
      if (res.data.Success) {
        setArticles(res.data.Object);
        setTotal(res.data.TotalSize);
      }
    };
    if (user?.role === 'author') fetchDashboard();
  }, [page, user]);

  const totalPages = Math.ceil(total / pageSize);

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold">Author Dashboard</h1>
        <Link to="/articles/new" className="bg-green-600 text-white px-4 py-2 rounded">+ New Article</Link>
      </div>
      <div className="space-y-4">
        {articles.map(art => {
          const articleId = art.id || art._id;
          if (!articleId) return null;
          return (
            <div key={articleId} className="border p-4 rounded">
              <h2 className="text-xl font-semibold">
                <Link to={`/article/${articleId}`} className="hover:text-blue-600 text-blue-700">{art.title}</Link>
              </h2>
              <p>Status: <span className={art.status === 'Published' ? 'text-green-600' : 'text-yellow-600'}>{art.status || 'Unknown'}</span></p>
              <p>Total Views: {art.totalViews}</p>
              <p>Created: {new Date(art.createdAt).toLocaleDateString()}</p>
              <div className="mt-2 space-x-2">
                <Link to={`/articles/edit/${articleId}`} className="text-blue-600">Edit</Link>
                <button onClick={async () => { if(confirm('Soft delete?')) { await softDeleteArticle(articleId); window.location.reload(); } }} className="text-red-600">Soft Delete</button>
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex justify-between mt-6">
        <button disabled={page===1} onClick={()=>setPage(p=>p-1)} className="px-4 py-2 bg-gray-300 rounded">Prev</button>
        <span>Page {page} of {totalPages}</span>
        <button disabled={page===totalPages} onClick={()=>setPage(p=>p+1)} className="px-4 py-2 bg-gray-300 rounded">Next</button>
      </div>
    </div>
  );
}