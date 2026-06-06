import CategoryModel from '../models/category.model.js';
import slugify from 'slugify';
import {QueryBuilder} from '../utils/queryBuilder.js';


export const getCategories = async (req, res) => {
  try {
    const features = new QueryBuilder(CategoryModel.find(), req.query)
      .search(['name', 'slug'])
      .sort()
      .paginate();

    const [categories, total] = await Promise.all([
      features.query,
      CategoryModel.countDocuments(features.filterQuery),
    ]);

    return res.status(200).json({
      success: true,
      data: categories,
      metadata: {
        total,
        totalPages: Math.ceil(total / features.pageSize),
        currentPage: features.page,
        pageSize: features.pageSize,
      },
    });
  } catch (error) {
    return res.status(500).json({success: false, message: error.message});
  }
};

export const getCategoryById = async (req, res) => {
  try {
    const {id} = req.params;
    const category = await CategoryModel.findById(id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: category,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

export const createCategory = async (req, res) => {
  try {
    const {name} = req.body;

    const category = await CategoryModel.create({
      name,
      slug: slugify(name, {lower: true}),
    });

    return res.status(201).json({
      success: true,
      data: category,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const {id} = req.params;
    const {name} = req.body;

    const category = await CategoryModel.findByIdAndUpdate(
      id,
      {
        name,
        slug: slugify(name, {lower: true}),
      },
      {new: true, runValidators: true}
    );

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: category,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const deleteCategory = async (req, res) => {
  try {
    const {id} = req.params;

    const category = await CategoryModel.findByIdAndDelete(id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found',
      });
    }

    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};