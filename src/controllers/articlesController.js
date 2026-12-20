// контроллер артиклей
import { Category } from "../models/category.js";
import { Article } from "../models/article.js";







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
