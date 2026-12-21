import { Article } from '../models/article.js';


export const getAllArticles = async (req, res) => {
  const { page = 1, perPage = 10, category, search, type = 'popular' } = req.query;
  const skip = (page - 1) * perPage;
  const articlesQuery = Article.find({ status: 'published' });

  if (category) {
    articlesQuery.where('category').equals(category);
  }

  if (search) {
    articlesQuery.where({
      $or: [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
      ],
    });
  }
    if (type === 'popular') {
        articlesQuery.sort({ savedCount: -1 });
    } 
  const [totalArticles, articles] = await Promise.all([
    articlesQuery.clone().countDocuments(),
    articlesQuery.skip(skip).limit(perPage),
  ]);
  const totalPages = Math.ceil(totalArticles / perPage);

  res.status(200).json({ page, perPage, totalArticles, totalPages, articles });
import { Category } from "../models/category.js";
import { Article } from "../models/article.js";
import createError from 'http-errors';
import { isValidObjectId } from 'mongoose';
import { saveFileToCloudinary } from '../utils/saveFileToCloudinary.js';


//Категорії

export const getCategories = async (req, res) => {
    const categories = await Category.find().sort({ name: 1 });
    res.status(200).json(categories);
};

//Рекомендовані статті

export const getRecommendedArticles = async (req, res) => {
    const { category } = req.query;
    const page = Number(req.query.page) || 1;
    const perPage = Number(req.query.perPage) || 3;
    const skip = (page - 1) * perPage;

    // чернетки (status: 'draft') у рекомендації не потрапляють
    const filter = { category, status: 'published' };

    const [totalItems, articles] = await Promise.all([
        Article.countDocuments(filter),
        Article.find(filter)
            .sort({ savedCount: -1, createdAt: -1 })
            .skip(skip)
            .limit(perPage),
    ]);

    const totalPages = Math.ceil(totalItems / perPage);

    res.status(200).json({ page, perPage, totalItems, totalPages, articles });
};

export const createArticle = async (req, res, next) => {
  try {
    const { title, category, content, status } = req.body;

    if (typeof title !== 'string' || !title.trim()) {
      throw createError(400, 'Title is required');
    }
    if (title.trim().length < 3 || title.trim().length > 200) {
      throw createError(400, 'Title must be between 3 and 200 characters');
    }
    if (typeof category !== 'string' || !isValidObjectId(category)) {
      throw createError(400, 'Valid category ID is required');
    }
    if (typeof content !== 'string' || !content.trim()) {
      throw createError(400, 'Article content is required');
    }
    if (content.trim().length < 10) {
      throw createError(400, 'Article content must be at least 10 characters');
    }
    if (status !== undefined && !['draft', 'published'].includes(status)) {
      throw createError(400, 'Status must be "draft" or "published"');
    }
    if (!(await Category.exists({ _id: category }))) {
      throw createError(400, 'Category does not exist');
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
