import { useState } from "react";
import { ShoppingCart, Eye, Heart, Star } from "lucide-react";

export default function ProductCard({ product, language, categoryName }) {
  const [inWishlist, setInWishlist] = useState(false);

  return (
    <div className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-xl transition relative">
      {/* Product Image */}
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 object-cover"
        />

        {/* Top-right action buttons */}
        <div className="absolute top-2 right-2 flex flex-col gap-2">
          <button
            onClick={() => setInWishlist(!inWishlist)}
            className={`p-2 rounded-full ${
              inWishlist ? "bg-red-500 text-white" : "bg-white text-gray-600"
            } shadow hover:scale-110 transition`}
          >
            <Heart size={18} />
          </button>

          <button
            className="p-2 rounded-full bg-white text-gray-600 shadow hover:bg-gray-100 hover:scale-110 transition"
            title={language === "en" ? "View" : "عرض"}
          >
            <Eye size={18} />
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 text-left">
        <h3 className="font-semibold text-gray-800">{product.name}</h3>
        <p className="text-primary font-bold mt-1">{product.price}</p>

        <p className="text-sm text-gray-500 mt-1">
          {language === "en" ? "Category: " : "الفئة: "}
          <span className="font-medium text-gray-700">{categoryName}</span>
        </p>

        <div className="flex items-center mt-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={16}
              className={
                i < product.rating
                  ? "text-yellow-400 fill-yellow-400"
                  : "text-gray-300"
              }
            />
          ))}
          <span className="text-sm text-gray-600 ml-2">({product.rating})</span>
        </div>

        <button className="mt-4 w-full bg-primary text-white py-2 rounded-md hover:bg-primary/90 transition flex items-center justify-center gap-2">
          <ShoppingCart size={18} />
          {language === "en" ? "Add to Cart" : "أضف إلى السلة"}
        </button>
      </div>
    </div>
  );
}