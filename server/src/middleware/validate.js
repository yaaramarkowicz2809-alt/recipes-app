import { matchedData, validationResult } from 'express-validator';
import { HttpError } from '../utils/httpError.js';

// Runs the given rules, then exposes only the fields they cover as req.valid.
export function validate(rules) {
  return [
    ...rules,
    (req, res, next) => {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        const fields = {};
        for (const error of errors.array()) fields[error.path] ??= error.msg;
        throw new HttpError(400, 'יש שדות שדורשים תיקון', fields);
      }
      req.valid = matchedData(req);
      next();
    },
  ];
}
