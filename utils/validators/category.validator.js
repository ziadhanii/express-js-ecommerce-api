import validatorMiddleware from '../../middlewares/validator.middleware.js';
import {check, param} from 'express-validator';

export const getCategoryValidator = [
  param('id').isMongoId().withMessage('Invalid category id format'),
  validatorMiddleware,
];

export const createCategoryValidator = [
  check('name')
    .notEmpty()
    .withMessage('Category required')
    .isLength({min: 3})
    .withMessage('Too short category name')
    .isLength({max: 32})
    .withMessage('Too long category name'),
  validatorMiddleware,
];

export const updateCategoryValidator = [

  param('id').isMongoId().withMessage('Invalid category id format'),

  // name is optional on update but if provided must be valid
  check('name')
    .optional()
    .isLength({min: 3})
    .withMessage('Too short category name')
    .isLength({max: 32})
    .withMessage('Too long category name'),
  validatorMiddleware,
];

export const deleteCategoryValidator = [
  param('id').isMongoId().withMessage('Invalid category id format'),
  validatorMiddleware,
];