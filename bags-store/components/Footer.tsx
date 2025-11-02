export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold text-amber-500 mb-4">متجر الشنط</h3>
            <p className="text-gray-400">
              وجهتك الأولى للحصول على أفضل وأجود أنواع الحقائب والشنط بأسعار منافسة
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">روابط سريعة</h4>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-gray-400 hover:text-amber-500 transition-colors">
                  الرئيسية
                </a>
              </li>
              <li>
                <a href="/products" className="text-gray-400 hover:text-amber-500 transition-colors">
                  المنتجات
                </a>
              </li>
              <li>
                <a href="/about" className="text-gray-400 hover:text-amber-500 transition-colors">
                  من نحن
                </a>
              </li>
              <li>
                <a href="/contact" className="text-gray-400 hover:text-amber-500 transition-colors">
                  اتصل بنا
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">خدمة العملاء</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">
                  سياسة الإرجاع
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">
                  الشحن والتوصيل
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">
                  الأسئلة الشائعة
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">
                  الشروط والأحكام
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">تواصل معنا</h4>
            <ul className="space-y-2 text-gray-400">
              <li>📧 info@bags-store.com</li>
              <li>📱 +966 50 123 4567</li>
              <li>📍 الرياض، المملكة العربية السعودية</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 متجر الشنط. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
