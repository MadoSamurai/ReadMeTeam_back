import { Router } from 'express';
import { celebrate } from 'celebrate';
import createError from 'http-errors';
import { upload } from '../middleware/multer.js';
import {
  getCategories,
  getRecommendedArticles,
  createArticle,
} from '../controllers/articlesController.js';
import { getRecommendedSchema } from '../validations/articlesValidation.js';

const router = Router();

const uploadArticleCover = (req, res, next) => {
  upload.single('cover')(req, res, (err) => {
    if (!err) return next();
    if (err.code === 'LIMIT_FILE_SIZE') {
      return next(createError(400, 'Image size must be 2MB or less'));
    }
    return next(createError(400, err.message || 'Invalid file upload'));
  });
};

router.post('/', uploadArticleCover, createArticle);

router.get('/articles/categories', getCategories);

router.get(
  '/articles/recommended',
  celebrate(getRecommendedSchema),
  getRecommendedArticles,
);

export default router;
