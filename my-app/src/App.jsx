import { useState } from "react";
import { dishes } from "./data/mockDishes";
import Filters from "./components/Filters.jsx";
import DishList from "./components/DishList.jsx";
import IngredientModal from "./components/IngredientModal.jsx";

function App() {
  const categories = ["STARTER", "MAIN COURSE", "DESSERT", "SIDES"];

  const [selectedCategory, setSelectedCategory] = useState("STARTER");
  const [searchTerm, setSearchTerm] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [selectedDishes, setSelectedDishes] = useState([]);
  const [currentDish, setCurrentDish] = useState(null);

  // Filtering logic
  const filteredDishes = dishes.filter((dish) => {
    const matchCategory = dish.mealType === selectedCategory;
    const matchSearch = dish.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchVeg = vegOnly ? dish.type === "VEG" : true;
    return matchCategory && matchSearch && matchVeg;
  });

  // const toggleDishSelection = (id) => {
  //   setSelectedDishes((prev) =>
  //     prev.includes(id) ? prev.filter((dishId) => dishId !== id) : [...prev, id]
  //   );
  // };

  const handleToggleDish = (id) => {
    if (selectedDishes.includes(id)) {
      // Remove dish
      setSelectedDishes(selectedDishes.filter((dishId) => dishId !== id));
    } else {
      // Add dish
      setSelectedDishes([...selectedDishes, id]);
    }
  };


  return (
    <div className="p-4 bg-white min-h-screen">

      {/* Filters */}
      <Filters
        categories={categories}
        activeCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        vegOnly={vegOnly}
        onVegOnlyChange={setVegOnly}
      />

      {/* Dish List */}
      <DishList
        dishes={filteredDishes}
        selectedDishes={selectedDishes}
        onToggleDish={handleToggleDish}
        onViewIngredients={setCurrentDish}
      />

      {/* Summary + Continue */}
      <div className="fixed bottom-0 left-0 w-full bg-white shadow-lg p-3 flex justify-between items-center">
        <p className="font-semibold">
          Selected: {selectedDishes.length} items
        </p>
        <button className="bg-green-500 text-white px-4 py-2 rounded-lg">
          Continue
        </button>
      </div>

      {/* Modal */}
      {currentDish && (
        <IngredientModal dish={currentDish} onClose={() => setCurrentDish(null)} />
      )}
    

    <footer className="sticky bottom-0 bg-white shadow-md border-t p-4 flex justify-between items-center">
      <span className="font-medium text-gray-700">
        Total Dishes Added: {selectedDishes.length}
      </span>
      <button
        onClick={() => alert("Proceed to purchase!")} // replace with navigation later
        className="bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-600"
      >
        Continue
      </button>
    </footer>

    </div>
  );
}

export default App;
