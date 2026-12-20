// контроллер артиклей
import { Category } from "../models/category.js";







//Категорії

export const getCategories = async (req, res) => {
    const categories = await Category.find().sort({ name: 1 });
    res.status(200).json(categories);
};
