import createError from 'http-errors';
import { isValidObjectId } from 'mongoose';
import { Article } from '../models/article.js';
import { saveFileToCloudinary } from '../utils/saveFileToCloudinary.js';

export const createArticle = async (req, res, next) => {
  try {
    const { title, category, content, status } = req.body;

    if (!title || !title.trim()) {
      throw createError(400, 'Title is required');
    }
    if (!category || !isValidObjectId(category)) {
      throw createError(400, 'Valid category ID is required');
    }
    if (!content || !content.trim()) {
      throw createError(400, 'Article content is required');
    }

    let coverUrl = '';
    if (req.file) {
      coverUrl = await saveFileToCloudinary(req.file, 'articles');
    }

    const article = await Article.create({
      title: title.trim(),
      category,
      content: content.trim(),
      cover: coverUrl,
      author: req.user?._id ?? req.user?.id ?? null,
      status: status === 'draft' ? 'draft' : 'published',
    });

    res.status(201).json(article);
  } catch (err) {
    next(err);
  }
};