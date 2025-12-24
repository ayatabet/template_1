import { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import manifest from "../manifest.json";

// Components
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductGrid from "./components/ProductGrid";
import CategoryList from "./components/CategoryList";
import Cart from "./components/Cart";
import Footer from "./components/Footer";
import "./App.css";

// Pages
import HomePage from "./pages/HomePage";
import CategoryPage from "./pages/CategoryPage";
import DealsPage from "./pages/DealsPage";
import CartPage from "./pages/CartPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage"
import ProductsPage from "./pages/ProductsPage";
import Wishlist from "./pages/Wishlist"
import Profile from "./pages/Profile";

// Layouts
import Layout from "./Layouts/Layout";

// Optional: import local assets correctly
// 🧠 Default placeholder images (only used if user doesn’t provide their own)
  const defaultLogo =
    "https://via.placeholder.com/150x50?text=Your+Logo";
  const heroBanner =
    "https://via.placeholder.com/1200x400?text=Hero+Banner";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
      <Layout>
       <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/deals" element={< DealsPage />} />
          <Route path="/cart" element={< CartPage />} />
          <Route path="/about" element={< AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/products" element={<CategoryPage/> } />
          <Route path="/wishlist" element={<Wishlist />}/>
          <Route path="/account" element={<Profile/>}/>
        </Routes>   
      </Layout>
      </main>
      <Footer />
    </div>
  );
}
export default App;