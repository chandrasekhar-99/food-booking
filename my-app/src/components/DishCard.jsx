export default function DishCard({ dish, isSelected, onToggleDish, onViewIngredients }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-3 flex flex-col">
      <img src={dish.image} alt={dish.name} className="rounded-lg mb-2 h-32 object-cover" />
      <h2 className="text-lg font-semibold">{dish.name}</h2>
      <p className="text-sm text-gray-600">{dish.description}</p>

      <div className="flex justify-between items-center mt-3">
        <button
          onClick={() => onToggleDish(dish.id)}
          className={`px-3 py-1 rounded-lg text-sm ${
            isSelected ? "bg-red-500 text-white" : "bg-green-500 text-white"
          }`}
        >
          {isSelected ? "Remove" : "Add"}
        </button>

        <button
          onClick={() => onViewIngredients(dish)}
          className="text-blue-500 underline text-sm"
        >
          Ingredients
        </button>
      </div>
    </div>
  );
}
