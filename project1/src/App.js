import React from "react";
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 129.99,
    status: "In Stock",
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    price: 89.99,
    status: "Out of Stock",
  },
  {
    id: 3,
    name: "Smart Watch",
    price: 199.99,
    status: "In Stock",
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">
      <div className="flex gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="w-64 bg-white rounded-2xl p-5 shadow-lg"
          >
            {/* Image placeholder */}
            <div className="h-36 rounded-xl bg-slate-200 mb-4"></div>

            <h3 className="text-lg font-semibold mb-1">
              {product.name}
            </h3>

            <p className="text-xl font-bold mb-4">
              ${product.price}
            </p>

            <span
              className={`inline-block px-4 py-1 text-sm font-medium rounded-full
                ${
                  product.status === "In Stock"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-600"
                }`}
            >
              {product.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
