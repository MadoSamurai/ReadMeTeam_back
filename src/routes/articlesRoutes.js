import { Router } from 'express';
import { getCategories } from '../controllers/articlesController.js';

const router = Router();


//Категорії

router.get('/articles/categories', getCategories);

// №5: роут /articles/:articleId став НИЖЧЕ за /articles/categories.
// Якщо поставити його вище, Express сприйме "categories" як articleId,
// і ендпоінт категорій перестане працювати.



export default router;
