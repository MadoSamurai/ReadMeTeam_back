import { Router } from 'express';
import { authenticate } from '../middleware/authenticate.js';
import { deleteArticles, getAllFavoriteArticles, getMe, getUserArticles, savedArticles } from '../controllers/usersController.js';
import { celebrate } from 'celebrate';
import { paginationQuerySchema, saveArticlesSchema } from '../validations/articlesValidation.js';

const router = Router();

router.get('/users/me', authenticate, getMe);

router.post("/users/saved/:articleId", authenticate, celebrate(saveArticlesSchema), savedArticles);

router.delete("/users/saved/:articleId", authenticate, celebrate(saveArticlesSchema), deleteArticles);

router.get("/users/saved", authenticate, celebrate(paginationQuerySchema), getAllFavoriteArticles);

router.get("/users/articles", authenticate, celebrate(paginationQuerySchema), getUserArticles);





export default router;
