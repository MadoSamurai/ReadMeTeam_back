import { Article } from "../models/article.js";
import { FavoriteArticle } from "../models/favorite_articles.js";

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

  res.status(201).json(favoriteArticle);
};

export const deleteArticles = async (req, res) => { 
  const { articleId } = req.params;
  const userId = req.user._id;
  const article = await FavoriteArticle.findOneAndDelete({ articleId:articleId, userId:userId });
   if (!article) {
    return res.status(404).json({ message: "Article not found" });
  }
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

