import jwt from 'jsonwebtoken';
import { IS_PRODUCTION, JWT_SECRET } from '../config/env.js';
import { User } from '../models/User.js';
import { HttpError } from '../utils/httpError.js';

const COOKIE_NAME = 'token';
const WEEK_SECONDS = 7 * 24 * 60 * 60;
const cookieOptions = { httpOnly: true, sameSite: 'lax', secure: IS_PRODUCTION };

export function setAuthCookie(res, userId) {
  const token = jwt.sign({}, JWT_SECRET, { subject: String(userId), expiresIn: WEEK_SECONDS });
  res.cookie(COOKIE_NAME, token, { ...cookieOptions, maxAge: WEEK_SECONDS * 1000 });
}

export function clearAuthCookie(res) {
  res.clearCookie(COOKIE_NAME, cookieOptions);
}

export async function requireAuth(req, res, next) {
  let userId;
  try {
    userId = jwt.verify(req.cookies[COOKIE_NAME], JWT_SECRET).sub;
  } catch {
    throw new HttpError(401, 'צריך להתחבר כדי להמשיך');
  }
  req.user = await User.findById(userId);
  if (!req.user) throw new HttpError(401, 'צריך להתחבר כדי להמשיך');
  next();
}
