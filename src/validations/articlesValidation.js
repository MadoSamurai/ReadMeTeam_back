import { Joi, Segments } from 'celebrate';
import { CATEGORY_TAGS } from '../constants/tags.js';
import { isValidObjectId } from 'mongoose';

export const getAllArticlesSchema = {
  [Segments.QUERY]: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    perPage: Joi.number().integer().min(5).max(20).default(10),
    category: Joi.string().valid(...CATEGORY_TAGS),
    search: Joi.string().allow(''),
    type: Joi.string().valid('popular'),
  }),
};
// валидация артиклей

const objectId = (value, helpers) =>
  isValidObjectId(value) ? value : helpers.message('Invalid id');

// Рекомендовані статті
export const getRecommendedSchema = {
  [Segments.QUERY]: Joi.object({
    category: Joi.string().custom(objectId).required(),
    page: Joi.number().integer().min(1),
    perPage: Joi.number().integer().min(1).max(20),
  }),
};
