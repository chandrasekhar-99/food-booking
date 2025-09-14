export default function IngredientModal({ dish, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white rounded-lg p-4 w-80 max-h-[80vh] overflow-y-auto">
        <h2 className="text-xl font-bold mb-2">{dish.name}</h2>
        <p className="text-gray-600 mb-4">{dish.description}</p>

        <h3 className="font-semibold mb-2">Ingredients</h3>
        <ul className="list-disc list-inside space-y-1">
          {dish.ingredients.map((ing, idx) => (
            <li key={idx}>
              {ing.name} - {ing.quantity}
            </li>
          ))}
        </ul>

        <button
          onClick={onClose}
          className="mt-4 w-full bg-blue-500 text-white py-2 rounded-lg"
        >
          Close
        </button>
      </div>
    </div>
  );
}
