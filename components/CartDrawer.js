"use client";
import { useCart } from "@/context/CartContext";

export default function CartDrawer() {
  const { cartItems, removeFromCart, totalPrice, isOpen, setIsOpen } = useCart();

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b">
          <h2 className="text-lg font-bold text-gray-800">Your Cart</h2>
          <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-700 text-2xl leading-none">&times;</button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {cartItems.length === 0 ? (
            <p className="text-gray-400 text-sm text-center mt-16">Your cart is empty.</p>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
                <img src={item.image} alt={item.name} className="w-14 h-14 rounded-lg object-cover" />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-800 leading-tight">{item.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Rs. {item.price.toLocaleString()} × {item.qty}
                  </p>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-400 hover:text-red-600 text-lg font-bold"
                >
                  &times;
                </button>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="px-5 py-4 border-t">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-600 font-medium">Total</span>
              <span className="text-xl font-bold text-green-600">Rs. {totalPrice.toLocaleString()}</span>
            </div>
            <button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition">
              Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}