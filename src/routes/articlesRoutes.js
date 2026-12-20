import { Router } from 'express';
import createError from 'http-errors';
import { upload } from '../middleware/multer.js';
import { createArticle } from '../controllers/articlesController.js';
// import { authenticate } from '../middleware/authenticate.js';   пока что нет автентификации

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

// тут тоже,,когда authenticate.js будет готов, добавь его перед uploadArticleCover
router.post('/', uploadArticleCover, createArticle);

export default router;