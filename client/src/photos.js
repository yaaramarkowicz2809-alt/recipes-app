import dessert from './assets/photos/dessert.jpg';
import drink from './assets/photos/drink.jpg';
import main from './assets/photos/main.jpg';
import pasta from './assets/photos/pasta.jpg';
import pastry from './assets/photos/pastry.jpg';
import salad from './assets/photos/salad.jpg';
import shakshuka from './assets/photos/shakshuka.jpg';
import side from './assets/photos/side.jpg';
import soup from './assets/photos/soup.jpg';
import starter from './assets/photos/starter.jpg';

export const CATEGORY_PHOTOS = {
  'מנה ראשונה': starter,
  'מנה עיקרית': main,
  תוספת: side,
  סלט: salad,
  מרק: soup,
  מאפה: pastry,
  קינוח: dessert,
  משקה: drink,
};

const PHOTOS_BY_WORD = {
  שקשוקה: shakshuka,
  פסטה: pasta,
  ספגטי: pasta,
};

// A main dish named after a food we have a photo of gets that photo. Everything else gets its category's.
export function photoFor({ title, category }) {
  const word = category === 'מנה עיקרית' && Object.keys(PHOTOS_BY_WORD).find((name) => title.includes(name));
  return word ? PHOTOS_BY_WORD[word] : CATEGORY_PHOTOS[category];
}
