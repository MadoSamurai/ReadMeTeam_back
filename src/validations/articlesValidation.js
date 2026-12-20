// валидация артиклей
import { Joi, Segments } from 'celebrate';
import { isValidObjectId } from 'mongoose';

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
