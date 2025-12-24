import { useLanguage } from "../contexts/LanguageContext";
import { useState } from "react";

export default function DealsPage() {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState(0);

   // Tab labels
  const tabs = [
    { en: "Electronics", ar: "إلكترونيات" },
    { en: "Fashion", ar: "موضة" },
    { en: "Home & Living", ar: "المنزل والديكور" },
    { en: "Beauty", ar: "جمال" },
  ];

  // Content for each tab
  const tabContent = [
    [
      { name: { en: "Wireless Headphones", ar: "سماعات لاسلكية" }, price: "$79" },
      { name: { en: "Smartphone", ar: "هاتف ذكي" }, price: "$499" },
    ],
    [
      { name: { en: "Sneakers", ar: "أحذية رياضية" }, price: "$69" },
      { name: { en: "Leather Jacket", ar: "سترة جلدية" }, price: "$120" },
    ],
    [
      { name: { en: "Coffee Maker", ar: "ماكينة قهوة" }, price: "$49" },
      { name: { en: "Decorative Lamp", ar: "مصباح ديكور" }, price: "$35" },
    ],
    [
      { name: { en: "Lipstick", ar: "أحمر شفاه" }, price: "$19" },
      { name: { en: "Perfume", ar: "عطر" }, price: "$59" },
    ],
  ];

  return (
    <div className="container mx-auto px-6 py-24">
      <h1 className="text-3xl font-bold mb-8 text-center text-primary">
        {language === "en" ? "🔥 Special Deals" : "🔥 العروضات الخاصة"}
      </h1>
      <p>
         {language === "en" ? "Limited time offers and exclusive discounts" : "عروض لفترة محدودة وخصومات حصرية"}
       
      </p>
      {/* Mega Sale */}
      <section className="relative bg-red-600 text-white py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">{language === "en" ? "🔥 Mega Sale" : "🔥 التخفيضات الكبرى"}</h2>
        <p className="text-lg mb-6">{language === "en" ? "Up to 50% off on selected products!" : "خصومات تصل إلى 50٪ على منتجات مختارة!"}</p>
        <button className="bg-white text-red-600 px-6 py-3 rounded-md font-semibold hover:bg-gray-100 transition">
          {language === "en" ? "Shop Now" : "تسوق الآن"}
        </button>
      </section>
          {/* Tab Buttons */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {tabs.map((tab, idx) => (
          <button
            key={idx}
            onClick={() => setActiveTab(idx)}
            className={`px-4 py-3 rounded-md font-semibold transition
              ${activeTab === idx ? "bg-primary text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"}`}
          >
            {language === "en" ? tab.en : tab.ar}
          </button>
        ))}
      </div>
      {/* Flash Sale Title */}
       <div className="container mx-auto px-6 py-24">
      <h2 className="text-2xl font-bold mb-8 text-center text-primary">
        {language === "en" ? "⚡ Flash Deals" : "⚡ عروض سريعة"}
      </h2>
      <p>
         {language === "en" ? "Limited quantity available" : "كمية محدودة متاحة"}
      </p>
      </div>
      {/* Tab Content */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {tabContent[activeTab].map((item, idx) => (
          <div
            key={idx}
            className="border rounded-xl shadow hover:shadow-lg transition p-4 bg-white"
          >
            <div className="h-48 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-gray-400 text-sm">Image</span>
            </div>
            <h2 className="text-lg font-semibold mb-2 text-center">
              {item.name[language]}
            </h2>
            <p className="text-center text-primary font-bold">{item.price}</p>
            <div className="text-center mt-4">
              <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition">
                {language === "en" ? "Shop Now" : "تسوق الآن"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
