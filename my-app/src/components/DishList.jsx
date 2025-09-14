import DishCard from "./DishCard";

export default function DishList({ dishes, selectedDishes, onToggleDish, onViewIngredients }) {
  if (dishes.length === 0) {
    return <p className="text-center text-gray-500">No dishes found</p>;
  }


  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-20">
      {dishes.map((dish) => (
        <DishCard
          key={dish.id}
          dish={dish}
          isSelected={selectedDishes.includes(dish.id)}
          onToggleDish={onToggleDish}
          onViewIngredients={onViewIngredients}
        />
      ))}
    </div>
  );
}
