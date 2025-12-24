import { useLanguage } from "../contexts/LanguageContext";
import {Link} from "react-router-dom";

export default function Hero({ banner, title, subtitle }) {

  const { language } = useLanguage();

  return (
    <section id="Hero" className="relative w-full h-[70vh] flex items-center justify-center">
      {/* Background Banner */}
      <img
        src={banner}
        alt="Hero Banner"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Text */}
      <div
        className="relative z-10 text-center px-6"
      >
        <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">
          {title}
        </h1>
        <p className="mt-4 text-lg md:text-2xl text-gray-200">
          {subtitle}
        </p>
        <br></br>

         {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/products"
            className="bg-primary text-white px-6 py-3 rounded-md font-semibold hover:bg-primary/90 transition"
          >
            {language === "en" ? "Shop Now >" : " < تسوق الآن"}
          </Link>

          <Link
            to="/deals"
            className="bg-white text-primary px-6 py-3 rounded-md font-semibold hover:bg-gray-100 transition"
          >
            {language === "en" ? "View Deals" : "تصفح العروض"}
          </Link>
        </div>
      </div>
    </section>
  );
}