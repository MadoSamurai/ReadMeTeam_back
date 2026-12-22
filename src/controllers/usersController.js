import { Article } from "../models/article.js";
import { FavoriteArticle } from "../models/favorite_articles.js";
import {isValidObjectId} from "mongoose";
import { getAllUsers as getAllUsersService,
  getUserById as getUserByIdService,
 } from "../services/users.js";
import createError from "http-errors";


export const getMe = async (req, res) => {
  res.status(200).json(req.user);
};

export const savedArticles = async (req, res) => {
  const { articleId } = req.params;
  const userId = req.user._id;
  const article = await Article.findById(articleId);

  if (!article) {
    return res.status(404).json({ message: "Article not found" });
  }

  const existing = await FavoriteArticle.findOne({ userId, articleId });
  if (existing) {
    return res.status(200).json(existing);
  }
  const favoriteArticle = await FavoriteArticle.create({ userId, articleId })
  await Article.findByIdAndUpdate(articleId, { $inc: { savedCount: 1 } })

  res.status(201).json(favoriteArticle);
};

export const deletedFavorite = async (req, res) => { 
  const { articleId } = req.params;
  const userId = req.user._id;
  const article = await FavoriteArticle.findOneAndDelete({ articleId:articleId, userId:userId });
   if (!article) {
    return res.status(404).json({ message: "Article not found" });
  }
  await Article.findOneAndUpdate(
    { _id: articleId, savedCount: { $gt: 0 } },
    { $inc: { savedCount: -1 } });
  res.status(200).json(article);
};

export const getAllFavoriteArticles = async (req, res) => {
  const { page = 1 , perPage = 6 } = req.query;

  const skip = (page - 1) * perPage;

  const FavoriteArticlesQuery = FavoriteArticle.find({ userId: req.user._id });

  const [totalArticles, articles] = await Promise.all([
    FavoriteArticlesQuery.clone().countDocuments(),
    FavoriteArticlesQuery.populate('articleId').skip(skip).limit(perPage)
  ])

  const totalPage = Math.ceil(totalArticles / perPage);

  res.status(200).json({
    page:page,
    perPage: perPage,
    totalPage: totalPage,
    totalArticles: totalArticles,
    articles:articles,
  })
};

export const getUserArticles = async (req, res) => {
  const { page = 1 , perPage = 6 } = req.query;

  const skip = (page - 1) * perPage;

  const userArticlesQuery = Article.find({ author: req.user._id });

  const [totalArticles, articles] = await Promise.all([
    userArticlesQuery.clone().countDocuments(),
    userArticlesQuery.skip(skip).limit(perPage)
  ])

  const totalPage = Math.ceil(totalArticles / perPage);

  res.status(200).json({
    page:page,
    perPage: perPage,
    totalPage: totalPage,
    totalArticles: totalArticles,
    articles:articles,
  })
};

export const getAllUsers = async (req, res, next) => {
try {
  const page = Number(req.query.page) || 1;
  const perPage = Number(req.query.perPage) || 3;

  if (
    !Number.isInteger(page) ||
    !Number.isInteger(perPage) ||
    page < 1 ||
    perPage < 1
  ) {
    throw createError(400, "Invalid query parameters. 'page' and 'perPage' must be positive integers.");
  }

  const result = await getAllUsersService({ page, perPage });
  res.status(200).json(result);
} catch (error) {
  next(error);
}
};

export const getUserById = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const page = Number(req.query.page) || 1;
    const perPage = Number(req.query.perPage) || 3;

    if (!isValidObjectId(userId)) {
      throw createError(400, "Invalid user ID.");
    }

    if (
      !Number.isInteger(page) ||
      !Number.isInteger(perPage) ||
      page < 1 ||
      perPage < 1
    ) {
      throw createError(400, "Invalid query parameters. 'page' and 'perPage' must be positive integers.");
    }

    const result = await getUserByIdService({ userId, page, perPage });
    if (!result) {
      throw createError(404, "User not found.");
    }
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};
