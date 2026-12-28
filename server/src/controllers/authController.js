import bcrypt from 'bcryptjs';
import { clearAuthCookie, setAuthCookie } from '../middleware/auth.js';
import { User } from '../models/User.js';
import { HttpError } from '../utils/httpError.js';

const toPublicUser = (user) => ({ _id: user._id, name: user.name, email: user.email });

export async function register(req, res) {
  const { name, email, password } = req.valid;
  const passwordHash = await bcrypt.hash(password, 10);
  let user;
  try {
    user = await User.create({ name, email, passwordHash });
  } catch (err) {
    if (err.code === 11000) {
      const message = 'כתובת האימייל כבר רשומה';
      throw new HttpError(409, message, { email: message });
    }
    throw err;
  }
  setAuthCookie(res, user._id);
  res.status(201).json(toPublicUser(user));
}

export async function login(req, res) {
  const { email, password } = req.valid;
  const user = await User.findOne({ email }).select('+passwordHash');
  const matches = user && (await bcrypt.compare(password, user.passwordHash));
  if (!matches) throw new HttpError(401, 'האימייל או הסיסמה שגויים');
  setAuthCookie(res, user._id);
  res.json(toPublicUser(user));
}

export function logout(req, res) {
  clearAuthCookie(res);
  res.status(204).end();
}

export function me(req, res) {
  res.json(toPublicUser(req.user));
}
