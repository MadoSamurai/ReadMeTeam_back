import { Router } from 'express';
import { getCategories } from '../controllers/articlesController.js';

const router = Router();


//Категорії 

router.get('/articles/categories', getCategories)



export default router;
