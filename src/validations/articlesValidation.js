// валидация артиклей
import { Joi, Segments } from "celebrate";
import { isValidObjectId } from "mongoose";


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