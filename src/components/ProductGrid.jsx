{/*export default function ProductGrid({ lang }) {
  const products = [
    { id: 1, name_en: "Sneakers", name_ar: "أحذية رياضية", price: "$59" },
    { id: 2, name_en: "Watch", name_ar: "ساعة", price: "$120" },
    { id: 3, name_en: "Backpack", name_ar: "حقيبة ظهر", price: "$75" },
  ];

  return (
    <section className="p-8 container mx-auto">
      <h3 className="text-2xl font-bold mb-6">
        {lang === "en" ? "Our Products" : "منتجاتنا"}
      </h3>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <div
            key={p.id}
            className="border rounded-lg p-4 shadow-sm hover:shadow-md transition"
          >
            <div className="h-40 bg-gray-200 rounded mb-4"></div>
            <h4 className="font-semibold text-lg mb-2">
              {lang === "en" ? p.name_en : p.name_ar}
            </h4>
            <p className="text-primary font-bold">{p.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
}*/}
// src/components/ProductGrid.jsx
import React, { useState } from "react";

/**
 * ProductGrid Component
 * ---------------------
 * Props:
 * - products: array of product objects
 * - onAddToCart: function(product, selectedVariant)
 * - direction: "ltr" | "rtl" (optional, default: "ltr")
 *
 * Each product should have:
 * {
 *   id, name, price, image,
 *   variants: {
 *     colors: ["Red", "Blue", "Black"],
 *     sizes: ["S", "M", "L", "XL"]
 *   }
 * }
 */

const ProductGrid = ({ products = [], onAddToCart, direction = "ltr" }) => {
  return (
    <div
      dir={direction}
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "20px",
        padding: "20px",
        textAlign: direction === "rtl" ? "right" : "left",
      }}
    >
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          direction={direction}
        />
      ))}
    </div>
  );
};

const ProductCard = ({ product, onAddToCart, direction }) => {
  const [selectedColor, setSelectedColor] = useState(
    product.variants?.colors?.[0] || ""
  );
  const [selectedSize, setSelectedSize] = useState(
    product.variants?.sizes?.[0] || ""
  );

  const handleAddToCart = () => {
    const variant = { color: selectedColor, size: selectedSize };
    onAddToCart?.(product, variant);
    console.log("Added to cart:", { product: product.name, ...variant });
  };

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "12px",
        padding: "16px",
        textAlign: "center",
        backgroundColor: "#fff",
        boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div>
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "100%",
            height: "180px",
            objectFit: "cover",
            borderRadius: "8px",
            marginBottom: "10px",
          }}
        />
        <h3 style={{ fontSize: "1.1rem", fontWeight: "600", margin: "8px 0" }}>
          {product.name}
        </h3>
        <p style={{ color: "#555", marginBottom: "10px" }}>
          ${product.price.toFixed(2)}
        </p>

        {/* Color Dropdown */}
        {product.variants?.colors && (
          <div style={{ marginBottom: "8px" }}>
            <label>
              <span style={{ marginInlineEnd: "4px" }}>Color:</span>
              <select
                value={selectedColor}
                onChange={(e) => setSelectedColor(e.target.value)}
                style={{
                  padding: "6px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                  direction,
                }}
              >
                {product.variants.colors.map((color) => (
                  <option key={color}>{color}</option>
                ))}
              </select>
            </label>
          </div>
        )}

        {/* Size Dropdown */}
        {product.variants?.sizes && (
          <div style={{ marginBottom: "8px" }}>
            <label>
              <span style={{ marginInlineEnd: "4px" }}>Size:</span>
              <select
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                style={{
                  padding: "6px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                  direction,
                }}
              >
                {product.variants.sizes.map((size) => (
                  <option key={size}>{size}</option>
                ))}
              </select>
            </label>
          </div>
        )}
      </div>

      {/* Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        style={{
          marginTop: "10px",
          padding: "10px 14px",
          border: "none",
          borderRadius: "6px",
          backgroundColor: "#007bff",
          color: "#fff",
          fontWeight: "500",
          cursor: "pointer",
          transition: "background 0.2s",
        }}
        onMouseEnter={(e) => (e.target.style.backgroundColor = "#0056b3")}
        onMouseLeave={(e) => (e.target.style.backgroundColor = "#007bff")}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductGrid;