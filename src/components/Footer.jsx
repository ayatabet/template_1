export default function Footer({ lang }) {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-12">
      <div className="container mx-auto text-center">
        <p className="text-sm">
          {lang === "en"
            ? "© 2025 skrstore. All rights reserved."
            : "© 2025 skrstore. جميع الحقوق محفوظة."}
        </p>
      </div>
    </footer>
  );
}
