import {check} from "express-validator";
import validatorMiddleware from "../../middlewares/validator.middleware.js";

export const getBrandValidator = [
  check('id').isMongoId().withMessage('Invalid Brand id format'),
  validatorMiddleware,
];

export const createBrandValidator = [
  check('name')
    .notEmpty()
    .withMessage('Brand required')
    .isLength({min: 3})
    .withMessage('Too short Brand name')
    .isLength({max: 32})
    .withMessage('Too long Brand name'),
  validatorMiddleware,
];

export const updateBrandValidator = [
  check('id').isMongoId().withMessage('Invalid Brand id format'),
  check('name')
    .optional()
    .isLength({min: 3})
    .withMessage('Too short Brand name')
    .isLength({max: 32})
    .withMessage('Too long Brand name'),
  validatorMiddleware,
];

export const deleteBrandValidator = [
  check('id').isMongoId().withMessage('Invalid Brand id format'),
  validatorMiddleware,
];