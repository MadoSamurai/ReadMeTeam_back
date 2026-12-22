import { Router } from 'express';
import { authenticate } from '../middleware/authenticate.js';
import { deletedFavorite, getAllFavoriteArticles, getMe, getUserArticles, savedArticles, getAllUsers, getUserById } from '../controllers/usersController.js';
import { celebrate } from 'celebrate';
import { paginationQuerySchema, saveArticlesSchema } from '../validations/articlesValidation.js';

const router = Router();

router.get('/users/me', authenticate, getMe);
router.get("/users/saved", authenticate, celebrate(paginationQuerySchema), getAllFavoriteArticles);
router.get("/users/articles", authenticate, celebrate(paginationQuerySchema), getUserArticles);
router.get('/users', getAllUsers);
router.get('/users/:userId', getUserById);
router.post("/users/saved/:articleId", authenticate, celebrate(saveArticlesSchema), savedArticles);
router.delete("/users/saved/:articleId", authenticate, celebrate(saveArticlesSchema), deletedFavorite);


export default router;
