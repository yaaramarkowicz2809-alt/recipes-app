import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="state">
      <h1>העמוד לא נמצא</h1>
      <p>ייתכן שהקישור שגוי או שהעמוד הוסר.</p>
      <Link to="/" className="button">לכל המתכונים</Link>
    </div>
  );
}
