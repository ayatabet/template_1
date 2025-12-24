import Hero from "../components/Hero";
import CategoryList from "../components/CategoryList";
import ProductGrid from "../components/ProductGrid";
import { useLanguage } from "../contexts/LanguageContext";

export default function HomePage() {
  const { language } = useLanguage();

  // Placeholder data for featured products and new arrivals
  const featuredProducts = [
    { id: 1, name: { en: "Wireless Headphones", ar: "سماعات لاسلكية" }, price: "$79", image: "https://via.placeholder.com/200x200?text=Headphones" },
    { id: 2, name: { en: "Smartwatch", ar: "ساعة ذكية" }, price: "$99", image: "https://via.placeholder.com/200x200?text=Smartwatch" },
    { id: 3, name: { en: "Running Shoes", ar: "أحذية رياضية" }, price: "$59", image: "https://via.placeholder.com/200x200?text=Shoes" },
  ];

  const newArrivals = [
    { id: 1, name: { en: "Leather Jacket", ar: "سترة جلدية" }, price: "$120", image: "https://via.placeholder.com/200x200?text=Jacket" },
    { id: 2, name: { en: "Sunglasses", ar: "نظارات شمسية" }, price: "$49", image: "https://via.placeholder.com/200x200?text=Sunglasses" },
    { id: 3, name: { en: "Backpack", ar: "حقيبة ظهر" }, price: "$89", image: "https://via.placeholder.com/200x200?text=Backpack" },
  ];

  const customerReviews = [
    { id: 1, name: "Alice", reviewEn: "Great products and fast delivery!", reviewAr: "منتجات رائعة وتوصيل سريع!" },
    { id: 2, name: "Mohamed", reviewEn: "Excellent customer service.", reviewAr: "خدمة عملاء ممتازة." },
    { id: 3, name: "Sara", reviewEn: "I love this store!", reviewAr: "أنا أحب هذا المتجر!" },
  ];

  return (
    <div className="space-y-24">
      {/* Hero Section */}
      <Hero
        banner="https://via.placeholder.com/1200x400?text=Hero+Banner"
        title={language === "en" ? "Discover Amazing Products" : "اكتشف منتجات رائعة"}
        subtitle={language === "en" ?
           "Shop the latest trends with free shipping and easy returns" : 
           "تسوق أحدث الصيحات مع شحن مجاني وإرجاع سهل"}
      />

      {/* Specialities */}
      <section className="container mx-auto px-6">
        <div className="container mx-auto px-6 py-12">
      <div className="grid grid-cols-2 gap-4 md:gap-6">
        <div className="bg-background text-black flex items-center justify-center 
        rounded-lg text-lg font-semibold h-32 border border-gray-300 hover:border-primary
        hover:bg-primary/80 transition-all cursor-pointer">
          <p className="">Free Shipping <br /> <p>on Orders above 50$</p></p>
        </div>
        <div className="bg-background text-black flex items-center justify-center 
        rounded-lg text-lg font-semibold h-32 border border-gray-300 hover:border-primary
        hover:bg-primary/80 transition-all cursor-pointer">
           <p className="">Money Back Guarantee<br /> <p>30 days return policy</p></p>
        </div>
        <div className="bg-background text-black flex items-center justify-center 
        rounded-lg text-lg font-semibold h-32 border border-gray-300 hover:border-primary
        hover:bg-primary/80 transition-all cursor-pointer">
           <p className="">24/7 Support<br /> <p>Always here to help</p></p>
        </div>
        <div className="bg-background text-black flex items-center justify-center 
        rounded-lg text-lg font-semibold h-32 border border-gray-300 hover:border-primary
        hover:bg-primary/80 transition-all cursor-pointer">
           <p className="">Easy Exchange<br /> <p>Hassle Free returns</p></p>
        </div>
      </div>
    </div>
      </section>

      {/* Shop by Category */}
      <section className="container mx-auto px-6">
        <h2 className="text-2xl font-bold mb-6 text-center text-primary">
          {language === "en" ? "Shop by Category" : "تسوق حسب الفئة"}
        </h2>
        <CategoryList lang={language} />
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-6">
        <h2 className="text-2xl font-bold mb-6 text-center text-primary">
          {language === "en" ? "Featured Products" : "منتجات مميزة"}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featuredProducts.map(product => (
            <div key={product.id} className="border rounded-xl shadow hover:shadow-lg transition p-4 bg-white">
              <img src={product.image} alt={product.name[language]} className="w-full h-48 object-cover rounded-lg mb-4"/>
              <h3 className="text-lg font-semibold text-center">{product.name[language]}</h3>
              <p className="text-center text-primary font-bold mt-2">{product.price}</p>
              <div className="text-center mt-3">
                <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition">
                  {language === "en" ? "Shop Now" : "تسوق الآن"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mega Sale */}
      <section className="relative bg-red-600 text-white py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">{language === "en" ? "🔥 Mega Sale" : "🔥 التخفيضات الكبرى"}</h2>
        <p className="text-lg mb-6">{language === "en" ? 
        "Up to 50% off on selected products!" : "خصومات تصل إلى 50٪ على منتجات مختارة!"}</p>
        <button className="bg-white text-red-600 px-6 py-3 rounded-md font-semibold hover:bg-gray-100 transition">
          {language === "en" ? "Shop Now" : "تسوق الآن"}
        </button>
      </section>

      {/* New Arrivals */}
      <section className="container mx-auto px-6">
        <h2 className="text-2xl font-bold mb-6 text-center text-primary">
          {language === "en" ? "New Arrivals" : "المنتجات الجديدة"}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {newArrivals.map(product => (
            <div key={product.id} className="border rounded-xl shadow hover:shadow-lg transition p-4 bg-white">
              <img src={product.image} alt={product.name[language]} className="w-full h-48 object-cover rounded-lg mb-4"/>
              <h3 className="text-lg font-semibold text-center">{product.name[language]}</h3>
              <p className="text-center text-primary font-bold mt-2">{product.price}</p>
              <div className="text-center mt-3">
                <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition">
                  {language === "en" ? "Shop Now" : "تسوق الآن"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What Customers Say */}
      <section className="container mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-8 text-center text-primary">
          {language === "en" ? "What Customers Say" : "ماذا يقول العملاء"}
        </h2>
        <h3 className="text-xl font-bold mb-8 text-center text-primary">
          {language === "en" ? "Read reviews from our satisfied customers across the Middle East" : 
          "اقرأ مراجعات عملائنا الراضين في جميع أنحاء الشرق الأوسط"}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {customerReviews.map(review => (
            <div key={review.id} className="border rounded-xl shadow p-6 bg-white text-center">
              <p className="text-secondary-700 mb-4">"{language === "en" ? review.reviewEn : review.reviewAr}"</p>
              <h4 className="font-semibold text-primary">{review.name}</h4>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}