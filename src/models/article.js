import { Schema, model } from 'mongoose';
import { CATEGORY_TAGS } from '../constants/tags.js';

const articleSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 200,
    },
    category: {
      type: String,
      enum: CATEGORY_TAGS,
      required: true,
    },
    content: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
    },
    cover: {
      type: String,
      default: '',
    },
    author: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      default: null, // поменяй на required: true, когда придет authenticate.js
    },
    status: {
      type: String,
      enum: ['draft', 'published'],
      default: 'published',
    },
    savedCount: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  { timestamps: true, versionKey: false },
);

articleSchema.index({ category: 1 });
export const Article = model('Article', articleSchema);
  
