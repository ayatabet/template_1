import { useState } from "react";
import { User, Mail, Phone, MapPin, Edit, Heart, ShoppingBag, Settings } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export default function Profile() {
  const { language } = useLanguage();

  // Example user info (replace with real user data)
  const [user, setUser] = useState({
    name: "John Doe",
    email: "john@example.com",
    phone: "+961 70 123 456",
    address: "Hamra Street, Beirut, Lebanon",
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  return (
    <section
      dir={language === "ar" ? "rtl" : "ltr"}
      className="min-h-screen flex justify-center items-center bg-background py-24 px-6"
    >
      <div className="bg-white shadow-lg rounded-2xl p-10 w-full max-w-3xl">
        {/* Title + User Icon on the left */}
        <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary text-2xl">
         <User size={32} />
        </div>
         <h2 className="text-3xl font-bold text-primary">
         {language === "en" ? "My Account" : "حسابي"}
         </h2>
         <h3 className="text-xl font-light text-gray-600 mt-4">
         {language === "en" ? "Manage your account settings and preferences" : "إدارة إعدادات حسابك وتفضيلاتك"}
         </h3>
         </div>

        <div className="space-y-4 text-gray-700">
          {/* Name */}
          <div className="flex items-center gap-3">
            <User className="text-primary w-5 h-5" />
            {isEditing ? (
              <input
                type="text"
                name="name"
                value={user.name}
                onChange={handleChange}
                className="border rounded-md p-2 w-full"
              />
            ) : (
              <p className="font-medium">{user.name}</p>
            )}
          </div>

          {/* Email */}
          <div className="flex items-center gap-3">
            <Mail className="text-primary w-5 h-5" />
            {isEditing ? (
              <input
                type="email"
                name="email"
                value={user.email}
                onChange={handleChange}
                className="border rounded-md p-2 w-full"
              />
            ) : (
              <p>{user.email}</p>
            )}
          </div>

          {/* Phone */}
          <div className="flex items-center gap-3">
            <Phone className="text-primary w-5 h-5" />
            {isEditing ? (
              <input
                type="text"
                name="phone"
                value={user.phone}
                onChange={handleChange}
                className="border rounded-md p-2 w-full"
              />
            ) : (
              <p>{user.phone}</p>
            )}
          </div>

          {/* Address */}
          <div className="flex items-center gap-3">
            <MapPin className="text-primary w-5 h-5" />
            {isEditing ? (
              <input
                type="text"
                name="address"
                value={user.address}
                onChange={handleChange}
                className="border rounded-md p-2 w-full"
              />
            ) : (
              <p>{user.address}</p>
            )}
          </div>
        </div>

        {/* Edit Button */}
        <div className="mt-6 text-center">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="bg-primary text-white px-6 py-2 rounded-md hover:bg-primary/90 transition inline-flex items-center gap-2"
          >
            <Edit size={18} />
            {isEditing
              ? language === "en"
                ? "Save Changes"
                : "حفظ التعديلات"
              : language === "en"
              ? "Edit Profile"
              : "تعديل الملف الشخصي"}
          </button>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10 text-center">
          <button className="p-4 bg-gray-50 rounded-xl shadow hover:shadow-md transition">
            <ShoppingBag className="mx-auto text-primary mb-2" size={28} />
            <span className="font-semibold text-gray-700">
              {language === "en" ? "My Orders" : "طلباتي"}
            </span>
          </button>

          <button className="p-4 bg-gray-50 rounded-xl shadow hover:shadow-md transition">
            <Heart className="mx-auto text-primary mb-2" size={28} />
            <span className="font-semibold text-gray-700">
              {language === "en" ? "Wishlist" : "المفضلة"}
            </span>
          </button>

          <button className="p-4 bg-gray-50 rounded-xl shadow hover:shadow-md transition">
            <Settings className="mx-auto text-primary mb-2" size={28} />
            <span className="font-semibold text-gray-700">
              {language === "en" ? "Settings" : "الإعدادات"}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
