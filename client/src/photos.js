import chocolateBalls from './assets/photos/chocolate-balls.jpg';
import dessert from './assets/photos/dessert.jpg';
import drink from './assets/photos/drink.jpg';
import main from './assets/photos/main.jpg';
import moroccanFish from './assets/photos/moroccan-fish.jpg';
import pancakes from './assets/photos/pancakes.jpg';
import pasta from './assets/photos/pasta.jpg';
import pastry from './assets/photos/pastry.jpg';
import pizza from './assets/photos/pizza.jpg';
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
  'מנה עיקרית': {
    שקשוקה: shakshuka,
    פסטה: pasta,
    ספגטי: pasta,
    פיצה: pizza,
    'דגים מרוקאים': moroccanFish,
  },
  קינוח: { פנקייק: pancakes, 'כדורי שוקולד': chocolateBalls },
};

// A recipe named after a food we have a photo of gets that photo. Everything else gets its category's.
export function photoFor({ title, category }) {
  const photos = PHOTOS_BY_WORD[category] ?? {};
  const word = Object.keys(photos).find((name) => title.includes(name));
  return word ? photos[word] : CATEGORY_PHOTOS[category];
}
