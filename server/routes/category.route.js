import express from 'express'
import { createCategory, createSubCategory, getAllCategoriesWithSubcategories, getAllCategoryByName, getAllCategoryDetails, getCategoryById, getCategoryWithSubCategories, updateCategory } from '../controllers/Category.controllers.js'
import { isAdmin, isAuth } from '../middlewares/isAuthenticate.js';

const router = express.Router();

// CREATE CATEGORY
router.post('/createCategory', isAuth, isAdmin, createCategory)

// GET CATEGORY
router.get('/getAllCategory', getAllCategoryDetails)

// GET ALL CATEGORY BY NAME
router.get('/getAllCategoryByName', getAllCategoryByName)

// GET CATEGORY BY ID
router.get('/getCategoryByID/:categoryId', getCategoryById)

// UPDATE CATEGORY
router.put('/update-category/:categoryId', isAuth, updateCategory)


// CREATE SUBCATEGORY 
router.post('/:categoryId/createSubCategory', isAuth, createSubCategory)


// GET SUBCATEGORIES WITH CATEGORY

router.get('/:categoryId/getCategoryWithSubCategories' , getCategoryWithSubCategories)

router.get('/getAllCategoriesWithSubcategories' , getAllCategoriesWithSubcategories)

export default router;