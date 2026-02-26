const express = require('express');
const router = express.Router();
const nutritionController = require('../controllers/nutritionController');

// GET /api/foods?q=apple  — search foods by name
router.get('/foods', nutritionController.searchFoods);

// GET /api/foods/:id       — get nutritional details for a specific food
router.get('/foods/:id', nutritionController.getFoodById);

// GET /api/nutrients       — list all tracked nutrients
router.get('/nutrients', nutritionController.getNutrients);

module.exports = router;
