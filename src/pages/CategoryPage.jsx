import { useState } from "react";
import ProductCard from "./ProductCard";
import { useLanguage } from "../contexts/LanguageContext"; 

export default function CategoriesPage() {
  const { language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState(null);

  // ✅ Categories for English & Arabic
  const categoriesData = {
    en: [
      {
        id: "clothing",
        name: "👕 Clothing",
        image: "https://picsum.photos/seed/clothing/300/200",
        products: [
          { id: 1, name: "T-Shirt", price: "$20", image: "https://picsum.photos/seed/tshirt/300/200" },
          { id: 2, name: "Jeans", price: "$40", image: "https://picsum.photos/seed/jeans/300/200" },
          { id: 3, name: "Jacket", price: "$60", image: "https://picsum.photos/seed/jacket/300/200" },
        ],
      },
      {
        id: "accessories",
        name: "👜 Accessories",
        image: "https://picsum.photos/seed/accessories/300/200",
        products: [
          { id: 4, name: "Leather Bag", price: "$50", image: "https://picsum.photos/seed/bag/300/200" },
          { id: 5, name: "Sunglasses", price: "$25", image: "https://picsum.photos/seed/sunglasses/300/200" },
        ],
      },
      {
        id: "electronics",
        name: "📱 Electronics",
        image: "https://picsum.photos/seed/electronics/300/200",
        products: [
          { id: 6, name: "Smartphone", price: "$400", image: "https://picsum.photos/seed/phone/300/200" },
          { id: 7, name: "Headphones", price: "$100", image: "https://picsum.photos/seed/headphones/300/200" },
        ],
      },
    ],
    ar: [
      {
        id: "clothing",
        name: "👕 الملابس",
        image: "https://picsum.photos/seed/clothing/300/200",
        products: [
          { id: 1, name: "قميص", price: "$20", image: "https://picsum.photos/seed/tshirt/300/200" },
          { id: 2, name: "جينز", price: "$40", image: "https://picsum.photos/seed/jeans/300/200" },
          { id: 3, name: "سترة", price: "$60", image: "https://picsum.photos/seed/jacket/300/200" },
        ],
      },
      {
        id: "accessories",
        name: "👜 الإكسسوارات",
        image: "https://picsum.photos/seed/accessories/300/200",
        products: [
          { id: 4, name: "حقيبة جلدية", price: "$50", image: "https://picsum.photos/seed/bag/300/200" },
          { id: 5, name: "نظارات شمسية", price: "$25", image: "https://picsum.photos/seed/sunglasses/300/200" },
        ],
      },
      {
        id: "electronics",
        name: "📱 الإلكترونيات",
        image: "https://picsum.photos/seed/electronics/300/200",
        products: [
          { id: 6, name: "هاتف ذكي", price: "$400", image: "https://picsum.photos/seed/phone/300/200" },
          { id: 7, name: "سماعات", price: "$100", image: "https://picsum.photos/seed/headphones/300/200" },
        ],
      },
    ],
  };

  const currentCategories = categoriesData[language];

  const t = {
    title: language === "en" ? "🛍️ All Products" : "🛍️ جميع المنتجات",
    back: language === "en" ? "← Back to Categories" : "← الرجوع إلى الفئات",
  };

  const handleCategoryClick = (categoryId) => {
    setActiveCategory(categoryId === activeCategory ? null : categoryId);
  };

  const activeData = currentCategories.find((cat) => cat.id === activeCategory);

  return (
    <section
      dir={language === "ar" ? "rtl" : "ltr"}
      className="min-h-screen bg-background py-16 px-6"
    >
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-primary mb-10">{t.title}</h2>

        {/* CATEGORY GRID */}
        {!activeCategory && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {currentCategories.map((category) => (
              <div
                key={category.id}
                onClick={() => handleCategoryClick(category.id)}
                className="cursor-pointer bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-xl font-semibold text-gray-800">{category.name}</h3>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PRODUCTS GRID */}
        {activeCategory && (
          <div className="mt-10">
            <button
              onClick={() => setActiveCategory(null)}
              className="text-secondary hover:underline mb-6"
            >
              {t.back}
            </button>

            <h3 className="text-2xl font-semibold text-primary mb-6">
              {activeData.name}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
               {currentCategories.find((cat) => cat.id === activeCategory) ?.products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    categoryName={
                      currentCategories.find((cat) => cat.id === activeCategory)?.name
                    }
                    language={language}
                  />
                ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
