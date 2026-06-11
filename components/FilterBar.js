"use client";

const categories = ["All", "Electronics", "Clothing", "Books"];

export default function FilterBar({ selected, onSelect }) {
  return (
    <div className="flex gap-3 flex-wrap mb-8">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`px-5 py-2 rounded-full text-sm font-medium border transition ${
            selected === cat
              ? "bg-green-600 text-white border-green-600"
              : "bg-white text-gray-700 border-gray-300 hover:border-green-500 hover:text-green-600"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}