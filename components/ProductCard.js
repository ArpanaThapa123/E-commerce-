"use client";
import { useCart } from "@/context/CartContext";
import Image from "next/image";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div
  onClick={() => window.location.href = `/product/${product.id}`}
  className="bg-white rounded-2xl shadow-sm hover:shadow-md transition border border-gray-100 overflow-hidden flex flex-col cursor-pointer"
>
      <div className="relative w-full h-64">
        <Image
          src={product.image}
          alt={product.name}
          fill
        
          sizes="(max-width: 768px) 100vw, 25vw"
        />
      </div>
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs text-green-600 font-semibold uppercase tracking-wide mb-1">
          {product.category}
        </span>
        <h3 className="text-gray-800 font-semibold text-sm mb-2 flex-1">{product.name}</h3>
        <div className="flex items-center justify-between mt-auto">
          <span className="text-lg font-bold text-gray-900">Rs. {product.price.toLocaleString()}</span>
          <button
            onClick={() => addToCart(product)}
            className="bg-green-600 hover:bg-green-700 text-white text-xs font-semibold px-3 py-2 rounded-lg transition"
          >
            + Add
          </button>
        </div>
      </div>
    </div>
  );
}