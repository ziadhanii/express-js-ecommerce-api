import {validationResult} from 'express-validator';

// Finds the validation errors in this request and returns them in a standard format
const validatorMiddleware = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({errors: errors.array()});
  }
  next();
};

export default validatorMiddleware;
