import React from "react";
import { useLanguage } from "../contexts/LanguageContext";

export default function AboutPage() {
  const { language } = useLanguage();
  const features = [
    {
      icon: "🚚",
      title: { en: "Fast Delivery", ar: "توصيل سريع" },
      description: {
        en: "Quick and reliable shipping across Syria and Lebanon",
        ar: "شحن سريع وموثوق في سوريا ولبنان",
      },
    },
    {
      icon: "✅",
      title: { en: "Quality Products", ar: "منتجات عالية الجودة" },
      description: {
        en: "Carefully curated selection of high-quality items",
        ar: "اختيار دقيق لمجموعة من العناصر عالية الجودة",
      },
    },
    {
      icon: "💝",
      title: { en: "Customer Care", ar: "خدمة العملاء" },
      description: {
        en: "Dedicated support team ready to help you",
        ar: "فريق دعم مخصص جاهز لمساعدتك",
      },
    },
  ];
  return (
    <section className="container mx-auto px-6 py-16">
      {/* Title & Subtitle */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-primary mb-2">
          {language === "en" ? "About Us" : "عن متجرنا"}
          </h1>
        <p className="text-lg text-gray-600">
           {language === "en" ?
            "Learn more about who we are and what we stand for." :
             "اعرف المزيد عنا وعن قيمنا"}
        </p>
      </div>

      {/* Side-by-Side Section */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-10">
        {/* Paragraph / Text Section */}
        <div className="md:w-1/2 text-gray-700 leading-relaxed text-justify">
          <h2 className="text-2xl font-semibold mb-4">
            { language === "en" ? "Our Story" : "قصتنا"}
          </h2>
          <p className="mb-4">
            {language === "en" ? "StoreNext was founded with a simple mission: to provide the best online shopping experience for customers in Syria and Lebanon. We believe that everyone deserves access to quality products at fair prices." : "تأسست  بهدف بسيط: تقديم أفضل تجربة تسوق عبر الإنترنت للعملاء في سوريا ولبنان. نحن نؤمن بأن الجميع يستحق الوصول إلى منتجات عالية الجودة بأسعار عادلة."}
          </p>
          <p className="mb-4">
            {language === "en" ? "Since our founding, we've grown to serve thousands of satisfied customers across the region, offering everything from electronics and fashion to groceries and home goods." : "  منذ تأسيسنا، نما نشاطنا لنخدم آلاف العملاء الراضين في جميع أنحاء المنطقة، حيث نقدم كل شيء من الإلكترونيات والموضة إلى البقالة والسلع المنزلي"}
          </p>
        </div>

        {/* Image Section */}
        <div className="md:w-1/2">
          <div className="w-full h-80 bg-gray-200 rounded-xl overflow-hidden shadow-lg">
            <img
              src="https://via.placeholder.com/600x400?text=About+Us+Image"
              alt="About us"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Features */}
       <section className="container mx-auto px-6 py-12">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 text-center">
        {features.map((feature, idx) => (
          <div key={idx} className="flex flex-col items-center">
            {/* Circle with emoji */}
            <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center text-4xl text-white mb-4 shadow-lg">
              {feature.icon}
            </div>

            {/* Title */}
            <h3 className="text-xl font-bold mb-2">
              {language === "en" ? feature.title.en : feature.title.ar}
            </h3>

            {/* Description */}
            <p className="text-gray-600">
              {language === "en" ? feature.description.en : feature.description.ar}
            </p>
          </div>
        ))}
      </div>
    </section>
            {/* Browsing */}
            <section className="container mx-auto px-6 py-12">
              <h2 className="text-3xl font-bold mb-4 text-primary">
                {language === "en" ? "Ready to Start Shopping?" : "جاهزون للتسوق؟"}
              </h2>
              <p className="mb-4">
                {language === "en" ? "Discover thousands of products at great prices" : "اكتشف آلاف المنتجات بأسعار رائعة"}
              </p>
              <div className="mb-4">
                <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition">
                  {language === "en" ? "Browse All Products" : "تصفح جميع المنتجات"}
                </button>
              </div>
            </section>
    </section>
  );
}