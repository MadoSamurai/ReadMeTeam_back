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

// TODO: у модель Article треба додати savedCount: { type: Number, default: 0 }.
// Поки його немає, сортування йде тільки за датою створення.

export const getRecommendedArticles = async (req, res) => {
    const { category } = req.query;
    const page = Number(req.query.page) || 1;
    const perPage = Number(req.query.perPage) || 3;
    const skip = (page - 1) * perPage;

    // чернетки (status: 'draft') у рекомендації не потрапляють
    const filter = { category, status: { $ne: 'draft' } };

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
