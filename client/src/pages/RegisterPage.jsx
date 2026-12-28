import { Link, Navigate, useLocation } from 'react-router-dom';
import photo from '../assets/photos/salad.jpg';
import AuthForm from '../components/AuthForm.jsx';
import { Loading } from '../components/States.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { usePageTitle } from '../hooks/usePageTitle.js';
import { validateRegister } from '../validation.js';

const fields = [
  { name: 'name', label: 'שם', type: 'text', autoComplete: 'name', maxLength: 50 },
  { name: 'email', label: 'אימייל', type: 'email', autoComplete: 'email', dir: 'ltr' },
  {
    name: 'password',
    label: 'סיסמה',
    type: 'password',
    autoComplete: 'new-password',
    dir: 'ltr',
    hint: 'לפחות 8 תווים',
  },
];

export default function RegisterPage() {
  const { user, loading, register } = useAuth();
  const { state } = useLocation();
  usePageTitle('הרשמה');

  if (loading) return <Loading />;
  if (user) return <Navigate to={state?.from ?? '/'} replace />;
  return (
    <div className="auth">
      <img className="auth-photo" src={photo} alt="" />
      <div className="auth-panel">
        <h1>הרשמה</h1>
        <AuthForm fields={fields} validate={validateRegister} submitLabel="יצירת חשבון" onSubmit={register} />
        <p>
          כבר יש לך חשבון?{' '}
          <Link to="/login" state={state}>
            להתחברות
          </Link>
        </p>
      </div>
    </div>
  );
}
