import SubCategoryModel from "../models/subCategory.model.js";
import slugify from "slugify";
import ApiError from "../utils/api.error.js";
import CategoryModel from "../models/category.model.js";
import {QueryBuilder} from "../utils/queryBuilder.js";

export const setCategoryIdToBody = (req, res, next) => {
  if (!req.body.categoryId) req.body.categoryId = req.params.categoryId;
  next();
}
export const createFilterObject = (req, res, next) => {
  req.filterObject = {};
  if (req.params.categoryId) {
    req.filterObject.categoryId = req.params.categoryId;
  }
  next();
};

export const getSubCategories = async (req, res) => {
  const features = new QueryBuilder(
    SubCategoryModel
      .find(req.filterObject)
      .lean(),
    req.query
  )
    .search(['name', 'slug'])
    .sort()
    .paginate();

  const [subCategories, total] = await Promise.all([
    features.query,
    SubCategoryModel.countDocuments({...features.filterQuery, ...req.filterObject}),
  ]);

  res.status(200).json({
    success: true,
    data: subCategories,
    metadata: {
      total,
      totalPages: Math.ceil(total / features.pageSize),
      currentPage: features.page,
      pageSize: features.pageSize,
    },
  });
};
export const getSubcategoryById = async (req, res) => {
  const {id} = req.params;

  const subCategory = await SubCategoryModel.findById(id);

  if (!subCategory) {
    throw new ApiError('Subcategory not found', 404);
  }

  res.status(200).json({
    success: true,
    data: subCategory,
  });
};
export const createSubcategory = async (req, res) => {

  const {name, categoryId} = req.body;

  const category = await CategoryModel.findById(categoryId);

  if (!category) {
    throw new ApiError('Parent category not found', 404);
  }

  const slug = slugify(name, {lower: true});

  const existing = await SubCategoryModel.findOne({
    categoryId,
    $or: [{name}, {slug}],
  });

  if (existing) {
    throw new ApiError('Subcategory already exists in this category', 409);
  }

  const subCategory = await SubCategoryModel.create({
    name,
    slug,
    categoryId,
  });

  res.status(201).json({
    success: true,
    data: subCategory,
  });
};

export const updateSubCategory = async (req, res) => {

  const {id} = req.params;
  const {name, categoryId} = req.body;

  const subCategory = await SubCategoryModel.findById(id);

  if (!subCategory) {
    throw new ApiError('Subcategory not found', 404);
  }

  const updateData = {};

  if (categoryId) {

    const category = await CategoryModel.findById(categoryId);

    if (!category) {
      throw new ApiError('Parent category not found', 404);
    }

    updateData.categoryId = categoryId;
  }

  if (name) {
    const slug = slugify(name, {lower: true});
    const targetCategoryId = updateData.categoryId || subCategory.categoryId;

    const existing = await SubCategoryModel.findOne({
      categoryId: targetCategoryId,
      _id: {$ne: id},
      $or: [{name}, {slug}],
    });

    if (existing) {
      throw new ApiError('Subcategory already exists in this category', 409);
    }

    updateData.name = name;
    updateData.slug = slug;
  }

  const updatedSubCategory = await SubCategoryModel.findByIdAndUpdate(
    id,
    updateData,
    {
      new: true,
      runValidators: true,
    }
  );

  res.status(200).json({
    success: true,
    data: updatedSubCategory,
  });
};

export const deleteSubCategory = async (req, res) => {
  const {id} = req.params;

  const subCategory = await SubCategoryModel.findByIdAndDelete(id);

  if (!subCategory) {
    throw new ApiError('Subcategory not found', 404);
  }

  res.status(204).send();
};