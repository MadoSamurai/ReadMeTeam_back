import { Article } from '../models/article.js';

export const getArticleById = async (articleId) => {
  return await Article.findOne({
    _id: articleId,
    $or: [{ status: 'published' }, { status: { $exists: false } }],
  });
};
