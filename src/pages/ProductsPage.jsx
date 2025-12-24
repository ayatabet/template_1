import { useLanguage } from "../contexts/LanguageContext";
import { useState } from "react";
import ProductCard from "./ProductCard";

const products = [
    {
      id: 1,
      name: { en: "Leather Backpack", ar: "حقيبة جلدية" },
      price: "$89",
      image: "https://via.placeholder.com/200x200?text=Backpack",
      category: { en: "Accessories", ar: "اكسسوارات" },
    },
    {
      id: 2,
      name: { en: "Sneakers", ar: "أحذية رياضية" },
      price: "$69",
      image: "https://via.placeholder.com/200x200?text=Sneakers",
      category: { en: "Shoes", ar: "أحذية" },
    },
    {
      id: 3,
      name: { en: "Denim Jacket", ar: "سترة جينز" },
      price: "$99",
      image: "https://via.placeholder.com/200x200?text=Jacket",
      category: { en: "Clothing", ar: "ملابس" },
    },
    {
      id: 4,
      name: { en: "Sunglasses", ar: "نظارات شمسية" },
      price: "$39",
      image: "https://via.placeholder.com/200x200?text=Sunglasses",
      category: { en: "Accessories", ar: "اكسسوارات" },
    },
    {
      id: 5,
      name: { en: "Smartphone Case", ar: "غطاء هاتف ذكي" },
      price: "$19",
      image: "https://via.placeholder.com/200x200?text=Phone+Case",
      category: { en: "Electronics", ar: "إلكترونيات" },
    },
    {
      id: 6,
      name: { en: "Casual Shirt", ar: "قميص كاجوال" },
      price: "$45",
      image: "https://via.placeholder.com/200x200?text=Shirt",
      category: { en: "Clothing", ar: "ملابس" },
    },
  ];

export default function ProductsPage() {
  const { language } = useLanguage();

  return (
    <div className="container mx-auto px-6 py-24">
      <h1 className="text-3xl font-bold mb-8 text-center text-primary">
        {language === "en" ? "🛍️ All Products" : "🛍️ جميع المنتجات"}
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="border rounded-xl shadow hover:shadow-lg transition-all p-4 bg-white"
          >
            <img
              src={product.image}
              alt={product.name[language]}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />

            <h2 className="text-lg font-semibold mb-1 text-gray-800 text-center">
              {product.name[language]}
            </h2>
            <p className="text-sm text-gray-500 text-center mb-2">
              {product.category[language]}
            </p>

            <p className="text-center text-primary font-bold mb-3">
              {product.price}
            </p>

            <div className="text-center">
              <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition">
                {language === "en" ? "Add to Cart" : "أضف إلى السلة"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
