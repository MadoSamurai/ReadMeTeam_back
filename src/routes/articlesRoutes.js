import { Router } from 'express';
import { getAllArticles } from '../controllers/articlesController.js';
import { celebrate } from 'celebrate';
import { getAllArticlesSchema } from '../validations/articlesValidation.js';

const router = Router();

router.get('/articles', celebrate(getAllArticlesSchema), getAllArticles);

export default router;
