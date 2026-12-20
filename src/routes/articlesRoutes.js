import { Router } from 'express';
import { celebrate } from 'celebrate';
import {
  getCategories,
  getRecommendedArticles,
} from '../controllers/articlesController.js';
import { getRecommendedSchema } from '../validations/articlesValidation.js';

const router = Router();


//Категорії

router.get('/articles/categories', getCategories);

//Рекомендовані статті

router.get(
  '/articles/recommended',
  celebrate(getRecommendedSchema),
  getRecommendedArticles,
);

// №5: роут /articles/:articleId став НИЖЧЕ за /articles/categories
// і /articles/recommended. Якщо поставити його вище, Express сприйме
// "categories" або "recommended" як articleId, і ці ендпоінти перестануть працювати.



export default router;
