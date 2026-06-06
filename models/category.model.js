import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      unique: true,
      trim: true,
      required: [true, 'Category name is required'],
      minlength: [3, 'Too short category name'],
      maxlength: [32, 'Too long category name'],
    },

    slug: {
      type: String,
      lowercase: true,
      unique: true,
    },

    image: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

const CategoryModel = mongoose.model('Category', categorySchema);

export default CategoryModel;