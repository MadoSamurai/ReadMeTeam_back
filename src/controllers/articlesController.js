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
};
