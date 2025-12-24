import { useState } from "react";
import {
  Menu,
  X,
  ChevronDown,
  Search,
  ShoppingCart,
  Heart,
  User,
  Phone,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import CategoryList from "./CategoryList";

export default function Header({ logo }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const { language, toggleLanguage } = useLanguage();

  const navLinks = [
    { en: "Home", ar: "الرئيسية", href: "/" },
    { en: "Deals", ar: "العروضات", href: "/deals" },
    { en: "About", ar: "معلومات", href: "/about" },
    { en: "Contact", ar: "التواصل", href: "/contact" },
    { en: "All Products", ar: "جميع المنتجات", href: "/products" },
  ];

  return (
    <header className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
      {/* ================= TOP BAR ================= */}
      <div className="bg-gray-100 py-2 px-6 flex justify-between items-center text-sm text-gray-700">
        {/* Phone Number */}
        <div className="flex items-center gap-2">
          <Phone size={16} className="text-primary" />
          <span>+961 1 234567</span>
        </div>

        {/* Icons + Language */}
        <div className="flex items-center gap-5">
          <Link to="/wishlist" className="hover:text-primary transition">
            <Heart size={18} />
          </Link>
          <Link to="/cart" className="hover:text-primary transition">
            <ShoppingCart size={18} />
          </Link>
          <Link to="/account" className="hover:text-primary transition">
            <User size={18} />
          </Link>

          {/* Language Switch */}
          <button
            onClick={toggleLanguage}
            className="bg-primary text-white px-3 py-1 rounded-md shadow hover:bg-primary/90 transition"
          >
            {language === "en" ? "AR" : "EN"}
          </button>
        </div>
      </div>

      {/* ================= MIDDLE SECTION (Logo + Search) ================= */}
      <div className="container mx-auto px-4 py-2 flex flex-col md:flex-row items-center justify-center gap-3">
        {/* Logo */}
        <Link to="/" className="flex-shrink-0 absolute left-6 md:static">
          <img src={logo} alt="Logo" className="h-10 object-contain" />
        </Link>

        {/* Search Bar */}
        <div className="flex items-center bg-gray-100 rounded-full px-4 py-1 w-full md:w-1/2">
          <Search className="text-gray-500 mr-2" size={18} />
          <input
            type="text"
            placeholder={
              language === "en" ? "Search products..." : "ابحث عن المنتجات..."
            }
            className="bg-transparent outline-none w-full text-gray-700"
          />
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 rounded-md hover:bg-gray-100 absolute right-6 md:static"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* ================= NAVIGATION BAR ================= */}
      <nav className="hidden md:flex justify-center bg-gray-50 py-3 shadow-sm">
        <div className="flex items-center gap-8 relative">
          {navLinks.map((link, idx) => (
            <Link
              key={idx}
              to={link.href}
              className="relative text-gray-700 hover:text-primary font-medium transition-colors"
            >
              {language === "en" ? link.en : link.ar}
            </Link>
          ))}

          {/* Categories Dropdown */}
          <div
            className="relative cursor-pointer"
            onMouseEnter={() => setCategoriesOpen(true)}
            onMouseLeave={() => setCategoriesOpen(false)}
          >
            <div className="flex items-center text-gray-700 hover:text-primary font-medium transition-colors">
              {language === "en" ? "Categories" : "الفئات"}
              <ChevronDown size={18} className="ml-1" />
            </div>

            {categoriesOpen && (
              <div className="absolute top-full left-0 bg-white shadow-lg rounded-md p-4 min-w-[220px] mt-2 z-50">
                <CategoryList lang={language} asDropdown />
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* ================= MOBILE MENU ================= */}
      {menuOpen && (
        <nav className="md:hidden bg-white shadow-inner border-t p-4 space-y-4 animate-slideDown">
          {/* Search in Mobile */}
          <div className="flex items-center bg-gray-100 rounded-full px-4 py-2 mb-4">
            <Search className="text-gray-500 mr-2" size={18} />
            <input
              type="text"
              placeholder={language === "en" ? "Search..." : "ابحث..."}
              className="bg-transparent outline-none w-full text-gray-700"
            />
          </div>

          {navLinks.map((link, idx) => (
            <Link
              key={idx}
              to={link.href}
              onClick={() => setMenuOpen(false)}
              className="block text-gray-700 hover:text-primary font-medium"
            >
              {language === "en" ? link.en : link.ar}
            </Link>
          ))}

          {/* Categories in Mobile */}
          <div>
            <div
              onClick={() => setCategoriesOpen(!categoriesOpen)}
              className="flex items-center justify-between text-gray-700 hover:text-primary font-medium cursor-pointer"
            >
              <span>{language === "en" ? "Categories" : "الفئات"}</span>
              <ChevronDown
                size={18}
                className={`transition-transform ${
                  categoriesOpen ? "rotate-180" : ""
                }`}
              />
            </div>

            {categoriesOpen && (
              <div className="pl-4 pt-2">
                <CategoryList lang={language} asDropdown />
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
