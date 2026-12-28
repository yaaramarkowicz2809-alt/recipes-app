import { useState } from 'react';
import DishArt from './DishArt.jsx';
import Field from './Field.jsx';

export default function Hero({ query, onSearch }) {
  const [q, setQ] = useState(query);

  function handleSubmit(event) {
    event.preventDefault();
    onSearch(q.trim());
  }

  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <h1>מה מבשלים היום?</h1>
          <p>מחפשים לפי מה שיש במקרר, או מוצאים משהו חדש מהמטבח של מישהו אחר.</p>
          <form className="hero-search" role="search" onSubmit={handleSubmit}>
            <Field label="חיפוש לפי שם מתכון או רכיב" hideLabel>
              <input type="search" value={q} maxLength={100} placeholder="שם מתכון או רכיב"
                onChange={(event) => setQ(event.target.value)} />
            </Field>
            <button className="button">חיפוש</button>
          </form>
        </div>
        <div className="hero-art">
          <DishArt category="סלט" />
          <DishArt category="מנה עיקרית" />
          <DishArt category="משקה" />
        </div>
      </div>
    </section>
  );
}
