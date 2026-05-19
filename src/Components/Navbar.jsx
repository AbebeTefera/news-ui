import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">Afrolink News</Link>
        <div className="space-x-4">
          <Link to="/">Feed</Link>
          {user && user.role === 'author' && <Link to="/dashboard">Dashboard</Link>}
          {!user ? (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup">Signup</Link>
            </>
          ) : (
            <button onClick={logout} className="bg-red-600 px-3 py-1 rounded">Logout</button>
          )}
        </div>
      </div>
    </nav>
  );
}