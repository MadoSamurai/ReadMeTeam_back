import { Joi, Segments } from 'celebrate';
import { CATEGORY_TAGS } from '../constants/tags.js';

export const getAllArticlesSchema = {
  [Segments.QUERY]: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    perPage: Joi.number().integer().min(5).max(20).default(10),
    category: Joi.string().valid(...CATEGORY_TAGS),
    search: Joi.string().allow(''),
    type: Joi.string().valid('popular'),
  }),
};
