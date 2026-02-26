// Placeholder service for fetching nutritional data.
// Swap out these stubs with real DB queries or third-party API calls (e.g. USDA FoodData Central).

async function searchFoods(query) {
  // TODO: query DB or third-party API with `query`
  return [];
}

async function getFoodById(id) {
  // TODO: fetch single food item by ID
  return null;
}

async function getNutrients() {
  // TODO: return list of all tracked nutrients
  return [];
}

module.exports = { searchFoods, getFoodById, getNutrients };
