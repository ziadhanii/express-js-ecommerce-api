import slugify from 'slugify';

import CategoryModel from '../models/category.model.js';
import {QueryBuilder} from '../utils/queryBuilder.js';
import ApiError from '../utils/api.error.js';

export const getCategories = async (req, res) => {
  const features = new QueryBuilder(
    CategoryModel.find().lean(),
    req.query
  )
    .search(['name', 'slug'])
    .sort()
    .paginate();

  const [categories, total] = await Promise.all([
    features.query,
    CategoryModel.countDocuments(features.filterQuery),
  ]);

  res.status(200).json({
    success: true,
    data: categories,
    metadata: {
      total,
      totalPages: Math.ceil(total / features.pageSize),
      currentPage: features.page,
      pageSize: features.pageSize,
    },
  });
};

export const getCategoryById = async (req, res) => {
  const category = await CategoryModel.findById(req.params.id).lean();

  if (!category) {
    throw new ApiError('Category not found', 404);
  }

  res.status(200).json({
    success: true,
    data: category,
  });
};

export const createCategory = async (req, res) => {
  const {name} = req.body;

  const category = await CategoryModel.create({
    name,
    slug: slugify(name, {lower: true}),
  });

  res.status(201).json({
    success: true,
    data: category,
  });
};

export const updateCategory = async (req, res) => {
  const {id} = req.params;
  const {name} = req.body;

  const updateData = {};

  if (name) {
    updateData.name = name;
    updateData.slug = slugify(name, {lower: true});
  }

  const category = await CategoryModel.findByIdAndUpdate(
    id,
    updateData,
    {
      returnDocument: 'after',
      runValidators: true,
    }
  );

  if (!category) {
    throw new ApiError('Category not found', 404);
  }

  res.status(200).json({
    success: true,
    data: category,
  });
};

export const deleteCategory = async (req, res) => {
  const category = await CategoryModel.findByIdAndDelete(req.params.id);

  if (!category) {
    throw new ApiError('Category not found', 404);
  }

  res.status(204).send();
};