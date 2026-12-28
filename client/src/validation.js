// Mirrors the server rules. Keys match the server's, so both kinds of errors show in the same place.

const lengthBetween = (value, min, max) => value.trim().length >= min && value.trim().length <= max;

export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ? null : 'כתובת האימייל אינה תקינה';
}

export function validateLogin({ email, password }) {
  const errors = {};
  const emailError = validateEmail(email);
  if (emailError) errors.email = emailError;
  if (!password) errors.password = 'צריך להזין סיסמה';
  return errors;
}

export function validateRegister({ name, email, password }) {
  const errors = {};
  if (!lengthBetween(name, 2, 50)) errors.name = 'השם צריך להכיל 2 עד 50 תווים';
  const emailError = validateEmail(email);
  if (emailError) errors.email = emailError;
  if (password.length < 8) errors.password = 'הסיסמה צריכה להכיל לפחות 8 תווים';
  return errors;
}

export function validateRecipe(recipe) {
  const errors = {};
  if (!lengthBetween(recipe.title, 2, 100)) errors.title = 'שם המתכון צריך להכיל 2 עד 100 תווים';
  if (!lengthBetween(recipe.description, 10, 1000)) errors.description = 'התיאור צריך להכיל 10 עד 1000 תווים';
  if (!recipe.category) errors.category = 'צריך לבחור קטגוריה';
  if (!recipe.cuisine) errors.cuisine = 'צריך לבחור סוג אוכל';
  const minutes = Number(recipe.prepMinutes);
  if (!Number.isInteger(minutes) || minutes < 1 || minutes > 1440) {
    errors.prepMinutes = 'זמן ההכנה צריך להיות בין 1 ל־1440 דקות';
  }
  recipe.ingredients.forEach((ingredient, i) => {
    if (!ingredient.name.trim()) errors[`ingredients[${i}].name`] = 'צריך להזין שם רכיב';
    if (!(Number(ingredient.quantity) > 0)) {
      errors[`ingredients[${i}].quantity`] = 'הכמות צריכה להיות גדולה מאפס';
    }
  });
  recipe.steps.forEach((step, i) => {
    if (!step.text.trim()) errors[`steps[${i}]`] = 'צריך לכתוב מה עושים בשלב הזה';
  });
  return errors;
}
