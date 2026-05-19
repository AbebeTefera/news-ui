import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';

export default function ArticleDetail() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const res = await api.get(`/feed/${id}`);
        if (res.data.Success) setArticle(res.data.Object);
        else setError(res.data.Message);
      } catch (err) {
        if (err.response?.status === 429) setError('Too many requests. Please slow down.');
        else setError('Article not found or deleted');
      }
    };
    fetchArticle();
  }, [id]);

  if (error) return <div className="text-red-500 p-4">{error}</div>;
  if (!article) return <div className="p-4">Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-3xl font-bold">{article.title}</h1>
      <p className="text-gray-600">By {article.author.name} | {new Date(article.createdAt).toLocaleDateString()}</p>
      <div className="mt-4 whitespace-pre-wrap">{article.content}</div>
    </div>
  );
}