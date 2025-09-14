import { GrSquare } from "react-icons/gr";

export default function DishCard({ dish, isSelected, onToggleDish, onViewIngredients }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-3 flex flex-row items-center space-x-4">
      
      <div className="flex-1 pr-3">
        <div className="flex items-center">
        <h2 className="text-lg font-semibold pr-2">{dish.name}</h2>
        <GrSquare
          className={`inline-block mr-1 ${
            dish.type === "VEG" ? "text-green-600" : "text-red-600"
          }`}
        />
        </div>
        <p className="text-sm text-gray-600">{dish.description}</p>
        <button
            onClick={() => onViewIngredients(dish)}
            className="text-orange-500  mt-2 text-[12px] font-bold"
        >
            Ingredients
        </button>
      </div>
    
      <div className="flex flex-col items-center relative">
        <img src={dish.image} alt={dish.name} className="rounded-lg mb-2 h-32 w-32 object-cover" />

        <div className="flex justify-between items-center mt-3">
          <button
            onClick={() => onToggleDish(dish.id)}
            className={`absolute w-22 bottom-2 left-1/2 transform -translate-x-1/2 px-3 py-1 rounded-lg text-sm ${
              isSelected ? "bg-white text-orange-500" : "bg-white border-2 border-green-500 text-green-500"
            }`}
          >
            {isSelected ? "Remove" : "Add+"}
          </button>
        </div>
      </div>
      
    </div>
  );
}
