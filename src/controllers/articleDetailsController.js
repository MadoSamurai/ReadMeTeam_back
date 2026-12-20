import createError from 'http-errors';
import { isValidObjectId } from 'mongoose';
import { getArticleById } from '../services/articleDetails.js';

export const getArticleByIdController = async (req, res, next) => {
  try {
    const { articleId } = req.params;

    if (!isValidObjectId(articleId)) {
      throw createError(400, 'Invalid article ID');
    }

    const article = await getArticleById(articleId);

    if (!article) {
      throw createError(404, 'Article not found');
    }

    res.status(200).json(article);
  } catch (err) {
    next(err);
  }
};
