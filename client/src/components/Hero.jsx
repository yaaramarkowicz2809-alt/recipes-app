import { useState } from 'react';
import Field from './Field.jsx';

export default function Hero({ query, onSearch }) {
  const [q, setQ] = useState(query);

  function handleSubmit(event) {
    event.preventDefault();
    onSearch(q.trim());
  }

  return (
    <section className="hero">
      <div className="hero-label">
        <h1>מה מבשלים היום?</h1>
        <p>קופסת המתכונים של כולנו. מחפשים לפי שם, או לפי מה שיש במקרר.</p>
        <form className="hero-search" role="search" onSubmit={handleSubmit}>
          <Field label="חיפוש לפי שם מתכון או רכיב" hideLabel>
            <input type="search" value={q} maxLength={100} placeholder="שם מתכון או רכיב"
              onChange={(event) => setQ(event.target.value)} />
          </Field>
          <button className="button">חיפוש</button>
        </form>
      </div>
    </section>
  );
}
