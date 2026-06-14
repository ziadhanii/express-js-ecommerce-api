import slugify from "slugify";
import BrandModel from "../models/brand.model.js";
import ApiError from "../utils/api.error.js";
import {QueryBuilder} from "../utils/queryBuilder.js";

export const getBrands = async (req, res) => {
  const features = new QueryBuilder(
    BrandModel.find().lean(),
    req.query
  )
    .search(['name', 'slug'])
    .sort()
    .paginate();

  const [brands, total] = await Promise.all([
    features.query,
    BrandModel.countDocuments(features.filterQuery),
  ]);

  res.status(200).json({
    success: true,
    data: brands,
    metadata: {
      total,
      totalPages: Math.ceil(total / features.pageSize),
      currentPage: features.page,
      pageSize: features.pageSize,
    },
  });
};

export const getBrand = async (req, res) => {
  const brand = await BrandModel.findById(req.params.id).lean();

  if (!brand) {
    throw new ApiError('Brand not found', 404);
  }

  res.status(200).json({
    success: true,
    data: brand,
  });
};

export const createBrand = async (req, res) => {
  const {name} = req.body;

  const slug = slugify(name, {lower: true});

  const existing = await BrandModel.findOne({
    $or: [{name}, {slug}],
  });

  if (existing) {
    throw new ApiError('Brand already exists', 409);
  }

  const brand = await BrandModel.create({
    name,
    slug,
  });

  res.status(201).json({
    success: true,
    data: brand,
  });
};

export const updateBrand = async (req, res) => {
  const {id} = req.params;
  const {name} = req.body;

  const updateData = {};

  if (name) {
    const slug = slugify(name, {lower: true});

    const existing = await BrandModel.findOne({
      _id: {$ne: id},
      $or: [{name}, {slug}],
    });

    if (existing) {
      throw new ApiError('Brand already exists', 409);
    }

    updateData.name = name;
    updateData.slug = slug;
  }

  const brand = await BrandModel.findByIdAndUpdate(
    id,
    updateData,
    {
      new: true,
      runValidators: true,
    }
  );

  if (!brand) {
    throw new ApiError('Brand not found', 404);
  }

  res.status(200).json({
    success: true,
    data: brand,
  });
};

export const deleteBrand = async (req, res) => {
  const {id} = req.params;

  const brand = await BrandModel.findByIdAndDelete(id);

  if (!brand) {
    throw new ApiError('Brand not found', 404);
  }

  res.status(204).send();
};