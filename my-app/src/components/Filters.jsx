import { MagnifyingGlass, CaretLeft } from "phosphor-react";


export default function Filters({
  categories,
  activeCategory,
  onCategoryChange,
  searchTerm,
  onSearchChange,
  vegOnly,
  onVegOnlyChange,
}) {
  return (
    <div className="mb-4">
      {/* Search */}
      <div className="h-[48px]  mb-3 flex items-center space-x-2 border rounded-lg">
        <CaretLeft size={32} weight="bold" className="ml-3" />
        <input
          type="text"
          placeholder="Search dish for your party..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full p-2 pl-10 border-none outline-none bg-transparent placeholder-black text-black font-medium"
        />
        <MagnifyingGlass
          size={32}
          className="mr-3"
        />
      </div>

      {/* Category Tabs */} 
      <div className="flex space-x-2 overflow-x-auto mb-3">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            className={`px-3 mt-4 mb-4 py-1 rounded-lg font-small border-1 border-[#ADADAD]-300  ${
              activeCategory === cat
                ? "bg-[#FF941A] text-white"
                : "bg-white text-gray-700"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Veg Only Toggle */}
      <label className="flex items-center space-x-2">
        <input
          type="checkbox"
          checked={vegOnly}
          onChange={() => onVegOnlyChange(!vegOnly)}
          className="w-5 h-5 accent-green-500 bg-white border-2 border-green-500 rounded"
        />
        <span className="text-sm text-green-500 font-bold">Veg Only</span>
      </label>
    </div>
  );
}
