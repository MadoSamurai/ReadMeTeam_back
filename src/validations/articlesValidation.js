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

const objectIdValidator = (value, helpers) => {
  return !isValidObjectId(value) ? helpers.message("Invalid id format") : value;
};


export const saveArticlesSchema = {
    [Segments.PARAMS]: Joi.object({
        articleId: Joi.string().trim().custom(objectIdValidator).required(),
    })
};

export const paginationQuerySchema = {
    [Segments.QUERY]: Joi.object({
        page: Joi.number().integer().min(1).default(1),
        perPage: Joi.number().integer().min(1).default(6),
    })
}


// Рекомендовані статті
export const getRecommendedSchema = {
  [Segments.QUERY]: Joi.object({
    category: Joi.string().custom(objectIdValidator).required(),
    page: Joi.number().integer().min(1),
    perPage: Joi.number().integer().min(1).max(20),
  }),
};
