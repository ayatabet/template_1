export default function Cart({ lang }) {
  return (
    <section className="p-8 container mx-auto">
      <h3 className="text-2xl font-bold mb-4">
        {lang === "en" ? "Shopping Cart" : "عربة التسوق"}
      </h3>
      <p className="text-gray-600">
        {lang === "en"
          ? "Your cart is empty."
          : "عربة التسوق الخاصة بك فارغة."}
      </p>
    </section>
  );
}