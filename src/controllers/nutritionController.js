const nutritionService = require('../services/nutritionService');

async function searchFoods(req, res) {
  const { q } = req.query;
  if (!q) return res.status(400).json({ error: 'Query parameter "q" is required' });

  const results = await nutritionService.searchFoods(q);
  res.json(results);
}

async function getFoodById(req, res) {
  const food = await nutritionService.getFoodById(req.params.id);
  if (!food) return res.status(404).json({ error: 'Food not found' });

  res.json(food);
}

async function getNutrients(req, res) {
  const nutrients = await nutritionService.getNutrients();
  res.json(nutrients);
}

module.exports = { searchFoods, getFoodById, getNutrients };
