import slugify from 'slugify';
import {body, check} from 'express-validator';

import validatorMiddleware from '../../middlewares/validator.middleware.js';

export const getSubCategoryValidator = [
  check('id')
    .isMongoId()
    .withMessage('Please provide a valid subcategory ID.'),
  validatorMiddleware,
];

export const createSubCategoryValidator = [
  check('name')
    .notEmpty()
    .withMessage('Subcategory name is required.')
    .isLength({min: 2})
    .withMessage('Subcategory name must be at least 2 characters long.')
    .isLength({max: 32})
    .withMessage('Subcategory name cannot exceed 32 characters.'),

  check('categoryId')
    .notEmpty()
    .withMessage('Please select a parent category.')
    .isMongoId()
    .withMessage('Please provide a valid category ID.'),

  validatorMiddleware,
];

export const updateSubCategoryValidator = [
  check('id')
    .isMongoId()
    .withMessage('Please provide a valid subcategory ID.'),

  body('name')
    .optional()
    .isLength({min: 2})
    .withMessage('Subcategory name must be at least 2 characters long.')
    .isLength({max: 32})
    .withMessage('Subcategory name cannot exceed 32 characters.')
    .custom((value, {req}) => {
      req.body.slug = slugify(value);
      return true;
    }),

  validatorMiddleware,
];

export const deleteSubCategoryValidator = [
  check('id')
    .isMongoId()
    .withMessage('Please provide a valid subcategory ID.'),
  validatorMiddleware,
];