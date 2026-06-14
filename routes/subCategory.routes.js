import express from 'express';
import {
  createFilterObject,
  createSubcategory,
  deleteSubCategory,
  getSubCategories,
  getSubcategoryById,
  setCategoryIdToBody,
  updateSubCategory
} from "../services/subCategory.service.js";
import {
  createSubCategoryValidator,
  deleteSubCategoryValidator,
  getSubCategoryValidator,
  updateSubCategoryValidator
} from "../utils/validators/subCategory.validator.js";

// mergeParams: Allow us to access parameters on other routers
// ex: We need to access categoryId from category router
const router = express.Router({mergeParams: true});

router
  .route('/')
  .get(createFilterObject, getSubCategories)
  .post(setCategoryIdToBody, createSubCategoryValidator, createSubcategory);

router
  .route('/:id')
  .get(getSubCategoryValidator, getSubcategoryById)
  .put(updateSubCategoryValidator, updateSubCategory)
  .delete(deleteSubCategoryValidator, deleteSubCategory);

export default router;