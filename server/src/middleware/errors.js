import { HttpError } from '../utils/httpError.js';

export function notFound(req, res, next) {
  next(new HttpError(404, 'הנתיב לא נמצא'));
}

// Express recognises error handlers by their four arguments.
export function errorHandler(err, req, res, next) {
  if (err instanceof HttpError) {
    return res.status(err.status).json({ message: err.message, fields: err.fields });
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'גוף הבקשה אינו JSON תקין' });
  }
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ message: 'הבקשה גדולה מדי' });
  }
  console.error(err);
  res.status(500).json({ message: 'שגיאה בשרת, אפשר לנסות שוב' });
}
