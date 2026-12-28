import { Link, Navigate, useLocation } from 'react-router-dom';
import photo from '../assets/photos/pastry.jpg';
import AuthForm from '../components/AuthForm.jsx';
import { Loading } from '../components/States.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { usePageTitle } from '../hooks/usePageTitle.js';
import { validateLogin } from '../validation.js';

const fields = [
  { name: 'email', label: 'אימייל', type: 'email', autoComplete: 'email', dir: 'ltr' },
  { name: 'password', label: 'סיסמה', type: 'password', autoComplete: 'current-password', dir: 'ltr' },
];

export default function LoginPage() {
  const { user, loading, login } = useAuth();
  const { state } = useLocation();
  usePageTitle('התחברות');

  if (loading) return <Loading />;
  if (user) return <Navigate to={state?.from ?? '/'} replace />;
  return (
    <div className="auth">
      <img className="auth-photo" src={photo} alt="" />
      <div className="auth-panel">
        <h1>התחברות</h1>
        <AuthForm fields={fields} validate={validateLogin} submitLabel="כניסה" onSubmit={login} />
        <p>
          אין לך חשבון?{' '}
          <Link to="/register" state={state}>
            להרשמה
          </Link>
        </p>
      </div>
    </div>
  );
}
