import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await logout();
      navigate('/');
    } catch {
      // Still logged in; the navbar keeps showing it and the button can be pressed again.
    }
  }

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          <img src="/favicon.svg" alt="" width="32" height="32" />
          מתכונט
        </Link>
        <nav aria-label="ניווט ראשי">
          <NavLink to="/" end>מתכונים</NavLink>
          {!loading && user && (
            <>
              <NavLink to="/my-recipes">המתכונים שלי</NavLink>
              <NavLink to="/recipes/new">מתכון חדש</NavLink>
              <button type="button" className="link-button" onClick={handleLogout}>
                התנתקות
              </button>
            </>
          )}
          {!loading && !user && (
            <>
              <NavLink to="/login">התחברות</NavLink>
              <NavLink to="/register">הרשמה</NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
