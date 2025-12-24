import { useLanguage } from "../contexts/LanguageContext"
import { useState, useEffect } from "react";
import { RotateCw } from "lucide-react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function ContactPage(){
    const { language } = useLanguage();
    const [activeSection, setActiveSection] = useState(null); //Track which section is visible

    function Privacy() {
        return(
        <div className="min-h-screen text-left bg- w-full max-w-4xl p-8 rounded-xl shadow-lg"> 
            <h2 className="text-2xl text-black font-bold mb-4">
                { language === "en" ? "🔒 Privacy Policy " :" سياسة الخصوصية 🔒" }
            </h2>
            <ol className="list-decimal list-inside space-y-2 text-black font-bold">
                <li>
                    { language === "en" ? "Information Collection" : "جمع المعلومات" }
                    <p className="text-gray-700 font-normal">
            {language==="en"
            ?"We collect information you provide directly to us, such as when you create an account, make a purchase, or contact us.This may include your name, email address, phone number, shipping address, and payment information."
            :".نقوم بجمع المعلومات التي تزودنا بها مباشرة، مثل عند إنشاء حساب، أو إجراء عملية شراء، أو الاتصال بنا. قد تتضمن هذه المعلومات اسمك، عنوان بريدك الإلكتروني، رقم هاتفك، عنوان الشحن، ومعلومات الدفع"}
                    </p>
                </li>
                <li>
                     { language==="en" ? "Information Use" : "استخدام المعلومات" }
                     <p className="text-gray-700 font-normal">
            {language==="en"
            ?"We use the information we collect to: Process and fulfill your orders, Communicate with you about your account and orders, Send you promotional materials (with your consent), Improve our services and customer experience, Prevent fraud and ensure security"
            :".نستخدم المعلومات التي نجمعها من أجل معالجة وتنفيذ طلباتك، والتواصل معك بشأن حسابك وطلباتك، وإرسال مواد ترويجية إليك (بموافقتك)، وتحسين خدماتنا وتجربة العملاء، ومنع الاحتيال وضمان الأمان"}
                    </p>
                </li>
                <li>
                     { language === "en" ? "Information Sharing" : "مشاركة المعلومات" }
                     <p className="text-gray-700 font-normal">
            {language==="en"
            ?"We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy. We may share information with: Service providers who assist us in operating our website, Payment processors for transaction processing, Shipping companies for order delivery, Law enforcement when required by law"
            :"نحن لا نبيع أو نتاجر أو ننقل معلوماتك الشخصية إلى أطراف ثالثة بدون موافقتك، إلا كما هو موضح في هذه السياسة. قد نشارك المعلومات مع مزودي الخدمات الذين يساعدوننا في تشغيل موقعنا الإلكتروني، ومعالجي الدفع لتنفيذ المعاملات، وشركات الشحن لتسليم الطلبات، والجهات القانونية عند طلب ذلك بموجب القانون"}
                    </p>
                </li>
                <li>
                     {language==="en"?"Data Security":"أمان البيانات"}
                     <p className="text-gray-700 font-normal">
            {language==="en"
            ?"We implement appropriate security measures to protect your personal information. However, no method of transmission over the internet is 100% secure."
            :"نطبق تدابير أمنية مناسبة لحماية معلوماتك الشخصية. ومع ذلك، لا توجد وسيلة نقل عبر الإنترنت آمنة بنسبة ١٠٠٪."}
                    </p>
                </li>
                <li>
                     {language==="en"?"Cookies":"ملفات تعريف الارتباط"}
                     <p className="text-gray-700 font-normal">
            {language==="en"
            ?"We use cookies to enhance your browsing experience, analyze site traffic, and personalize content. You can control cookie settings through your browser."
            :"نستخدم ملفات تعريف الارتباط لتحسين تجربتك في التصفح، وتحليل حركة الموقع، وتخصيص المحتوى. يمكنك التحكم في إعدادات الكوكيز من خلال متصفحك."}
                    </p>
                </li>
                <li>
                     {language==="en"?"Your Rights":"حقوقك"}
                     <p className="text-gray-700 font-normal">
            {language==="en"
            ?"You have the right to access, update, or delete your personal information. Contact us at privacy@ourstore.com to exercise these rights."
            :"لديك الحق في الوصول إلى معلوماتك الشخصية أو تحديثها أو حذفها. تواصل معنا عبر البريد الإلكتروني: privacy@ourstore.com لممارسة هذه الحقوق."}
                    </p>
                </li>
            </ol>
            </div>
        )
    }

    function Terms(){
        return(
            <section className="mt-8 text-left bg-background w-full max-w-4xl p-8 rounded-xl shadow-lg"> 
            <h2 className="text-2xl text-black font-bold mb-4">
                { language === "en" ? "📜 Terms & Conditions" :"الشروط والأحكام 📜" }
            </h2>
            <ol className="list-decimal list-inside space-y-2 text-black font-bold">
                <li>
                    { language === "en" ? "Acceptance of Terms" : "قبول الشروط" }
                    <p className="text-gray-700 font-normal">
            {language==="en"
            ?"By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement."
            :".نقوم بجمع المعلومات التي تزودنا بها مباشرة، مثل عند إنشاء حساب، أو إجراء عملية شراء، أو الاتصال بنا. قد تتضمن هذه المعلومات اسمك، عنوان بريدك الإلكتروني، رقم هاتفك، عنوان الشحن، ومعلومات الدفع"}
                    </p>
                </li>
                <li>
                     { language==="en" ? "Website Use" : "استخدام الموقع" }
                     <p className="text-gray-700 font-normal">
            {language==="en"
            ?"You may use our website for lawful purposes only. You agree not to use the site: In any way that violates local, national, or international law; To transmit unauthorized advertising or spam; To impersonate any person or entity; To interfere with the security of the website"
            :"يمكنك استخدام موقعنا لأغراض قانونية فقط، وتوافق على عدم استخدام الموقع بأي طريقة تنتهك القوانين المحلية أو الوطنية أو الدولية، أو لإرسال إعلانات غير مصرح بها أو رسائل مزعجة، أو لانتحال شخصية أي شخص أو جهة، أو للتدخل في أمان الموقع وسلامته."}
                    </p>
                </li>
                <li>
                     { language === "en" ? "Products" : "المنتجات" }
                     <p className="text-gray-700 font-normal">
            {language==="en"
            ?"All products are subject to availability. We reserve the right to discontinue any product at any time. Prices are subject to change without notice."
            :"جميع المنتجات تخضع للتوفر. نحتفظ بالحق في إيقاف أي منتج في أي وقت. كما أن الأسعار قابلة للتغيير دون إشعار مسبق."}
                    </p>
                </li>
                <li>
                     {language==="en"?"Order Acceptance":"قبول الطلبات"}
                     <p className="text-gray-700 font-normal">
            {language==="en"
            ?"Your receipt of an order confirmation does not signify our acceptance of your order. We reserve the right to accept or decline your order for any reason."
            :"استلامك لتأكيد الطلب لا يعني بالضرورة قبولنا له. نحتفظ بالحق في قبول أو رفض أي طلب لأي سبب كان."}
                    </p>
                </li>
                <li>
                     {language==="en"?"Intellectual Property":"الملكية الفكرية"}
                     <p className="text-gray-700 font-normal">
            {language==="en"
            ?"The content on this website, including text, graphics, logos, and images, is our property and is protected by copyright and trademark laws."
            :"إن المحتوى الموجود على هذا الموقع، بما في ذلك النصوص والرسومات والشعارات والصور، هو ملك لنا ومحمي بموجب قوانين حقوق النشر والعلامات التجارية."}
                    </p>
                </li>
                <li>
                     {language==="en"?"Limitation of Liability":"تحديد المسؤولية"}
                     <p className="text-gray-700 font-normal">
            {language==="en"
            ?"We shall not be liable for any direct, indirect, incidental, or consequential damages arising from your use of this website."
            :"لن نتحمل أي مسؤولية عن أي أضرار مباشرة أو غير مباشرة أو عرضية أو تبعية تنشأ عن استخدامك لهذا الموقع."}
                    </p>
                </li>
            </ol>
        </section>
        )
    }

    function Refund(){
        return(
            <section className="mt-8 text-left bg-background w-full max-w-4xl p-8 rounded-xl shadow-lg"> 
            <h2 className="text-2xl text-black font-bold mb-4">
                { language === "en" ? " Refund Policy" :" سياسة الاسترداد " }
            </h2>
            <ol className="list-decimal list-inside space-y-2 text-black font-bold">
                <li>
                    { language === "en" ? "Return Eligibility" : "أهلية الإرجاع" }
                    <p className="text-gray-700 font-normal">
            {language==="en"
            ?"Items can be returned within 30 days of delivery if they are: In original condition and packaging; Unworn and unused (for clothing and accessories); Not personalized or customized items; Not perishable goods"
            :"مكن إرجاع المنتجات خلال 30 يومًا من تاريخ التسليم إذا كانت في حالتها الأصلية وبعبوتها الأصلية،غير ملبوسة أو مستخدمة (بالنسبة للملابس والإكسسوارات)، ليست منتجات مخصصة أو مصممة خصيصًا،وليست سلعًا قابلة للتلف."}
                    </p>
                </li>
                <li>
                     { language==="en" ? "Return Process" : "عملية الإرجاع" }
                     <p className="text-gray-700 font-normal">
            {language==="en"
            ?"To initiate a return: Contact our customer service team; Receive a return authorization number; Package the item securely; Ship using the provided return label"
            :" لبدء عملية الإرجاع: يرجى التواصل مع فريق خدمة العملاء،الحصول على رقم تفويض للإرجاع، تعبئة المنتج بإحكام داخل العبوة، وشحنه باستخدام ملصق الإرجاع المقدم."}
                    </p>
                </li>
                <li>
                     { language === "en" ? "Refund Timeframe" : "مدة استرداد المبلغ" }
                     <p className="text-gray-700 font-normal">
            {language==="en"
            ?"Refunds will be processed within 5-7 business days after we receive your returned item. The refund will be credited to your original payment method."
            :"تُعالج المبالغ المستردة خلال 5 إلى 7 أيام عمل بعد استلامنا المنتج المرتجع، وسيُعاد المبلغ إلى وسيلة الدفع الأصلية التي استخدمتها في الطلب."}
                    </p>
                </li>
                <li>
                     {language==="en"?"Return Shipping":"تكاليف الشحن للإرجاع"}
                     <p className="text-gray-700 font-normal">
            {language==="en"
            ?"Return shipping costs are the customer's responsibility unless the item was defective or incorrectly sent."
            :"يتحمل العميل تكاليف شحن الإرجاع ما لم يكن المنتج تالفًا أو تم إرساله عن طريق الخطأ."}
                    </p>
                </li>
                <li>
                     {language==="en"?"Exchanges":"ملفات تعريف الارتباط"}
                     <p className="text-gray-700 font-normal">
            {language==="en"
            ?"We currently do not offer direct exchanges. Please return the item for a refund and place a new order for the desired item."
            :"حاليًا، لا نقدم خدمة الاستبدال المباشر. يرجى إعادة المنتج لاسترداد المبلغ ثم تقديم طلب جديد للمنتج المطلوب."}
                    </p>
                </li>
            </ol>
        </section>
        )
    }

    function Shipping(){
        return(
              <section className="mt-8 text-left bg-background w-full max-w-4xl p-8 rounded-xl shadow-lg"> 
            <h2 className="text-2xl text-black font-bold mb-4">
                { language === "en" ? " Shipping Policy" :" سياسة الشحن " }
            </h2>
           <ol className="list-decimal list-inside space-y-2 text-black font-bold">
                <li>
                    { language === "en" ? "Shipping Areas" : "مناطق الشحن" }
                    <p className="text-gray-700 font-normal">
            {language==="en"
            ?"We currently ship to Syria and Lebanon. International shipping may be available for certain products."
            :"نقوم حاليًا بالشحن إلى سوريا ولبنان. قد يتوفر الشحن الدولي لبعض المنتجات في حالات محددة."}
                    </p>
                </li>
                {/** Shipping details with squares */}
                <li>
                     { language==="en" ? "Shipping Options" : "خيارات الشحن " }
        <div className="flex gap-6">
        {/* Rectangle 1 */}
        <div className="bg-white border border-gray-300 rounded-lg shadow-md w-56 h-32 flex flex-col justify-center items-center hover:shadow-lg transition">
          <h3 className="text-primary font-semibold text-lg">
            {language === "en" ? "Standard Shipping " : "الشحن العادي"}
          </h3>
          <p className="text-gray-600 font-light text-sm text-center mt-2">
             {language === "en" ? "3-7 business days" : "3-7 أيام عمل"}
          </p>
          <h4 className="text-primary font-semibold">5.99$</h4>
        </div>

        {/* Rectangle 2 */}
        <div className="bg-white border border-gray-300 rounded-lg shadow-md w-56 h-32 flex flex-col justify-center items-center hover:shadow-lg transition">
          <h3 className="text-primary font-semibold text-lg">
            {language === "en" ? "Express Shipping " : "الشحن السريع"}
          </h3>
          <p className="text-gray-600 font-light text-sm text-center mt-2">
             {language === "en" ? "1-3 business days" : "1-3 أيام عمل"}
          </p>
          <h4 className="text-primary font-semibold">12.99$</h4>
        </div>
      </div>
                </li>
                <li>
                     { language === "en" ? "Free Shipping" : "الشحن المجاني" }
                     <p className="text-gray-700 font-normal">
            {language==="en"   
            ?"Free standard shipping on orders over $100 within Syria and Lebanon."
            :"يتوفر الشحن المجاني للطلبات التي تتجاوز قيمتها 100 دولار أمريكي داخل سوريا ولبنان."}
                    </p>
                </li>
                <li>
                     {language==="en"?"Order Processing":"معالجة الطلب"}
                     <p className="text-gray-700 font-normal">
            {language==="en"
            ?"Orders are processed within 1-2 business days. You will receive a tracking number once your order ships."
            :"يتم تجهيز الطلبات خلال 1 إلى 2 يوم عمل. ستتلقى رقم تتبع بمجرد شحن طلبك."}
                    </p>
                </li>
                <li>
                     {language==="en"?"Delivery Issues":"مشاكل التسليم"}
                     <p className="text-gray-700 font-normal">
            {language==="en"
            ?"If you experience any delivery issues, please contact our customer service team with your tracking number."
            :"في حال واجهت أي مشكلة في التسليم، يرجى التواصل مع فريق خدمة العملاء وتزويدهم برقم التتبع الخاص بطلبك."}
                    </p>
                </li>
            </ol>
        </section>
        )
    }

    function Payment(){
         return(
              <section className="mt-8 text-left bg-background w-full max-w-4xl p-8 rounded-xl shadow-lg"> 
            <h2 className="text-2xl text-black font-bold mb-4">
                { language === "en" ? " Shipping Policy" :" سياسة الشحن " }
            </h2>
           <ol className="list-decimal list-inside space-y-2 text-black font-bold">
                {/** Shipping details with squares */}
                <li>
                     { language==="en" ? "Accepted Payment Methods" : "خيارات الشحن " }
                     <p className="text-gray-700 font-normal">
            {language==="en"
            ?"We accept the following payment methods:"
            :"نقبل الطرق التالية للدفع:"}
                    </p>
        <div className="flex flex-col md:flex-row gap-6">
        {/* Rectangle 1 */}
        <div className="bg-white border border-gray-300 rounded-lg shadow-md w-56 h-32 flex flex-col justify-center items-center hover:shadow-lg transition">
          <h3 className="text-primary font-semibold text-lg">
            {language==="en"?"Cash on Delivery":"الدفع عند التسليم"}</h3>
          <p className="text-gray-600 text-sm text-center mt-2">
            {language==="en"?"Pay when you receive":"ادفع عند الاستلام"}
          </p>
        </div>

        {/* Rectangle 2 */}
        <div className="bg-white border border-gray-300 rounded-lg shadow-md w-56 h-32 flex flex-col justify-center items-center hover:shadow-lg transition">
          <h3 className="text-primary font-semibold text-lg">
            {language==="en"?"Bank Transfer":"تحويل بنكي"}</h3>
          <p className="text-gray-600 text-sm text-center mt-2">
            {language==="en"?"Direct bank payment":"دفع بنكي مباشر"}
          </p>
        </div>

        {/* Rectangle 3 */}
        <div className="bg-white border border-gray-300 rounded-lg shadow-md w-56 h-32 flex flex-col justify-center items-center hover:shadow-lg transition">
          <h3 className="text-primary font-semibold text-lg">
             {language==="en"?"Digital Wallet":"محفظة رقمية"}</h3>
          <p className="text-gray-600 text-sm text-center mt-2">
            OMT, Whish Money
          </p>
        </div>
      </div>                    
                </li>
                <li>
                     { language === "en" ? "Payment Security" : "أمان الدفع" }
                     <p className="text-gray-700 font-normal">
            {language==="en"   
            ?"All payment information is processed securely. We do not store credit card information on our servers."
            :"تتم معالجة جميع معلومات الدفع بشكل آمن. نحن لا نقوم بتخزين بيانات بطاقات الائتمان على خوادمنا."}
                    </p>
                </li>
                <li>
                     {language==="en"?"Pricing & Currency":"معالجة الطلب"}
                     <p className="text-gray-700 font-normal">
            {language==="en"
            ?"All prices are displayed in USD. Local currency conversion may apply depending on your payment method."
            :"جميع الأسعار معروضة بالدولار الأمريكي (USD). قد يتم تطبيق تحويل العملة المحلية حسب طريقة الدفع المستخدمة."}
                    </p>
                </li>
                <li>
                     {language==="en"?"Payment Failure":"مشاكل التسليم"}
                     <p className="text-gray-700 font-normal">
            {language==="en"
            ?"If a payment fails, we will notify you immediately. Your order will be held for 24 hours to allow for payment resolution."
            :"في حال فشل عملية الدفع، سنقوم بإشعارك فورًا. سيتم الاحتفاظ بطلبك لمدة 24 ساعة لإتاحة الوقت لحل مشكلة الدفع."}
                    </p>
                </li>
            </ol>
        </section>
        ) 
    }

    function Contact(){
          const contactInfo = {
    en: {
      title: "📞 Contact Information",
      customerService: {
        title: "Customer Service",
        phone: "+961 1 234567",
        email: "support@ourstore.com",
        hours: "Mon - Fri: 9 AM - 6 PM",
      },
      business: {
        title: "Business Inquiries",
        phone: "+961 1 234568",
        email: "business@ourstore.com",
        hours: "Mon - Fri: 9 AM - 5 PM",
      },
      offices: {
        title: "Office Locations",
        beirut: {
          name: "Beirut Office",
          address: "Hamra Street, Building 123, Beirut, Lebanon",
          phone: "+961 1 234567",
        },
        damascus: {
          name: "Damascus Office",
          address: "Mazzeh, Al-Sharq Building, Damascus, Syria",
          phone: "+963 11 987654",
        },
      },
      socialTitle: "Social Media",
      social: ["Facebook", "Twitter", "Instagram", "LinkedIn"],
    },
    ar: {
      title: "📞 معلومات التواصل",
      customerService: {
        title: "خدمة العملاء",
        phone: "+961 1 234567",
        email: "support@ourstore.com",
        hours: "الاثنين - الجمعة: 9 صباحاً - 6 مساءً",
      },
      business: {
        title: "الاستفسارات التجارية",
        phone: "+961 1 234568",
        email: "business@ourstore.com",
        hours: "الاثنين - الجمعة: 9 صباحاً - 5 مساءً",
      },
      offices: {
        title: "مكاتبنا",
        beirut: {
          name: "مكتب بيروت",
          address: "شارع الحمرا، المبنى 123، بيروت، لبنان",
          phone: "+961 1 234567",
        },
        damascus: {
          name: "مكتب دمشق",
          address: "المزة، بناء الشرق، دمشق، سوريا",
          phone: "+963 11 987654",
        },
      },
      socialTitle: "وسائل التواصل الاجتماعي",
      social: ["فيسبوك", "تويتر", "إنستغرام", "لينكدإن"],
    },
  };

  const t = contactInfo[language];

  return (
    <section
      dir={language === "ar" ? "rtl" : "ltr"}
      className="min-h-screen flex justify-center items-center bg-background py-24 px-6"
    >
      <div className="bg-white shadow-lg rounded-2xl p-10 w-full max-w-3xl text-center">
        {/* Title */}
        <h2 className="text-3xl font-bold text-primary mb-8">{t.title}</h2>

        {/* Customer Service */}
        <div className="mb-8 text-left">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">
            {t.customerService.title}
          </h3>
          <p className="text-gray-700"><strong>📞</strong> {t.customerService.phone}</p>
          <p className="text-gray-700"><strong>📧</strong> {t.customerService.email}</p>
          <p className="text-gray-700"><strong>⏰</strong> {t.customerService.hours}</p>
        </div>

        {/* Business Inquiries */}
        <div className="mb-8 text-left">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">
            {t.business.title}
          </h3>
          <p className="text-gray-700"><strong>📞</strong> {t.business.phone}</p>
          <p className="text-gray-700"><strong>📧</strong> {t.business.email}</p>
          <p className="text-gray-700"><strong>⏰</strong> {t.business.hours}</p>
        </div>

        {/* Office Locations */}
        <div className="mb-10 text-left">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">{t.offices.title}</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border border-gray-200 rounded-lg p-4 shadow-sm">
              <h4 className="text-lg font-semibold text-primary mb-2">
                {t.offices.beirut.name}
              </h4>
              <p className="text-gray-700">{t.offices.beirut.address}</p>
              <p className="text-gray-700">{t.offices.beirut.phone}</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-4 shadow-sm">
              <h4 className="text-lg font-semibold text-primary mb-2">
                {t.offices.damascus.name}
              </h4>
              <p className="text-gray-700">{t.offices.damascus.address}</p>
              <p className="text-gray-700">{t.offices.damascus.phone}</p>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="mt-10 border-t pt-6">
          <h3 className="font-semibold text-gray-800 mb-4">{t.socialTitle}</h3>
          <div className="flex justify-center gap-6 flex-wrap text-primary font-medium">
            {t.social.map((platform, index) => (
              <a key={index} href="#" className="hover:text-secondary transition">
                {platform === "Facebook" || platform === "فيسبوك"
                  ? "🌐 " + platform
                  : platform === "Twitter" || platform === "تويتر"
                  ? "🐦 " + platform
                  : platform === "Instagram" || platform === "إنستغرام"
                  ? "📸 " + platform
                  : "💼 " + platform}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
    }

    return(
        <div className="container mx-auto px-6 py-24 text-center">
            <h2 className="text-3xl font-bold mb-8 text-center text-primary">
             { language === "en" ? "Legal Information" : "المعلومات القانونية"}
            </h2>
            <p>
             { language === "en" ? "Important policies and information for our customers" : "سياسات ومعلومات مهمة لعملائنا"}
            </p>

            {/**Buttons */}
            <div className="flex justify-center gap-4 mt-10">
                {/**Privacy Button */}
            <button
             onClick={() => setActiveSection( activeSection === "privacy" ? null : "privacy" )}
             className="bg-primary text-white px-4 py-2 rounded hover:bg-primary/90">
                Privacy
            </button>
                {/**Terms Button */}
                 <button
             onClick={() => setActiveSection( activeSection === "terms" ? null : "terms" )}
             className="bg-primary text-white px-4 py-2 rounded hover:bg-primary/90">
                Terms
            </button>
                {/**Refund Button */}
                 <button
             onClick={() => setActiveSection( activeSection === "refund" ? null : "refund" )}
             className="bg-primary text-white px-4 py-2 rounded hover:bg-primary/90">
                Refund
            </button>
                {/**Shipping Button */}
                <button
             onClick={() => setActiveSection( activeSection === "shipping" ? null : "shipping" )}
             className="bg-primary text-white px-4 py-2 rounded hover:bg-primary/90">
                Shipping
            </button>
                {/**Payment Button */}
                <button
             onClick={() => setActiveSection( activeSection === "payment" ? null : "payment" )}
             className="bg-primary text-white px-4 py-2 rounded hover:bg-primary/90">
                Payment
            </button>
                {/**Contact Button */}
                <button
             onClick={() => setActiveSection( activeSection === "contact" ? null : "contact" )}
             className="bg-primary text-white px-4 py-2 rounded hover:bg-primary/90">
                Contact
            </button>
            </div>

              {/* 🧱 Render based on active section */}
              <div>
                {activeSection === "privacy" && <Privacy/>}
                {activeSection === "terms" && <Terms/>}
                {activeSection === "refund" && <Refund/>}
                {activeSection === "shipping" && <Shipping/>}
                {activeSection === "payment" && <Payment/>}
                {activeSection === "contact" && <Contact/>}
              </div>
        </div>
    )
}