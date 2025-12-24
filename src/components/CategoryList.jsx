export default function CategoryList({ lang, asDropdown = false }) {
  const categories = [
    { en: "Electronics", ar: "إلكترونيات" },
    { en: "Clothing", ar: "ملابس" },
    { en: "Home", ar: "المنزل" },
    { en: "Beauty", ar: "جمال" },
  ];

  return (
    <ul className={`${asDropdown ? "space-y-2" : "grid grid-cols-2 gap-4 p-4"}`}>
      {categories.map((cat, idx) => (
        <li
          key={idx}
          className="text-gray-700 hover:text-primary cursor-pointer transition-colors"
        >
          {lang === "en" ? cat.en : cat.ar}
        </li>
      ))}
    </ul>
  );
}
