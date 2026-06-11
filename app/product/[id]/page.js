"use client";
import { useCart } from "@/context/CartContext";
import { products } from "@/data/products";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";

export default function ProductDetail() {
  const { id } = useParams();
  const router = useRouter();
  const { addToCart } = useCart();

  const product = products.find((p) => p.id === parseInt(id));

  if (!product) return <p className="p-10 text-center">Product not found.</p>;

  return (
    <main className="max-w-5xl mx-auto px-4 py-10 bg-white min-h-screen"> 
      <button
        onClick={() => router.back()}
        className="mb-6 text-green-600 hover:text-green-800 font-medium flex items-center gap-2"
      >
        ← Back
      </button>

      <div className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col md:flex-row">
        <div className="relative w-full md:w-1/2 h-80 md:h-auto">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover object-center"
          />
        </div>

        <div className="p-8 flex flex-col justify-center md:w-1/2">
          <span className="text-xs text-green-600 font-bold uppercase tracking-widest mb-2">
            {product.category}
          </span>
          <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.name}</h1>
          <p className="text-gray-500 text-sm mb-6">
            High quality {product.category.toLowerCase()} product. Perfect for everyday use.
            Comes with manufacturer warranty and free delivery across Nepal.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-3xl font-bold text-gray-900">
              Rs. {product.price.toLocaleString()}
            </span>
          </div>
          <button
            onClick={() => addToCart(product)}
            className="mt-6 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-xl transition w-full md:w-auto"
          >
            + Add to Cart
          </button>
        </div>
      </div>
    </main>
  );
}