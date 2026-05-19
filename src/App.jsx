import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Feed from './pages/Feed';
import ArticleDetail from './pages/ArticleDetail';
import Dashboard from './pages/Dashboard';
import CreateEditArticle from './pages/CreateEditArticle';

function PrivateRoute({ children, allowedRoles }) {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" />;
  return children;
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <div className="pt-4">
          <Routes>
            <Route path="/" element={<Feed />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/article/:id" element={<ArticleDetail />} />
            <Route path="/dashboard" element={<PrivateRoute allowedRoles={['author']}><Dashboard /></PrivateRoute>} />
            <Route path="/articles/new" element={<PrivateRoute allowedRoles={['author']}><CreateEditArticle /></PrivateRoute>} />
            <Route path="/articles/edit/:id" element={<PrivateRoute allowedRoles={['author']}><CreateEditArticle /></PrivateRoute>} />
          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;