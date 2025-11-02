export default function ContactPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
          اتصل بنا
        </h1>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-bold mb-6 text-gray-800">
                معلومات التواصل
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="text-3xl">📧</div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">البريد الإلكتروني</h3>
                    <p className="text-gray-600">info@bags-store.com</p>
                    <p className="text-gray-600">support@bags-store.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-3xl">📱</div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">الهاتف</h3>
                    <p className="text-gray-600">+966 50 123 4567</p>
                    <p className="text-gray-600">+966 11 234 5678</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-3xl">📍</div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">العنوان</h3>
                    <p className="text-gray-600">
                      شارع الملك فهد، حي العليا
                      <br />
                      الرياض 12345
                      <br />
                      المملكة العربية السعودية
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-3xl">🕐</div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">ساعات العمل</h3>
                    <p className="text-gray-600">السبت - الخميس: 9:00 ص - 10:00 م</p>
                    <p className="text-gray-600">الجمعة: 2:00 م - 10:00 م</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-bold mb-6 text-gray-800">
                أرسل لنا رسالة
              </h2>
              <form className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    الاسم
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500"
                    placeholder="أدخل اسمك"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    البريد الإلكتروني
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500"
                    placeholder="أدخل بريدك الإلكتروني"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    الموضوع
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500"
                    placeholder="موضوع الرسالة"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    الرسالة
                  </label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500"
                    placeholder="اكتب رسالتك هنا..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-700 text-white py-3 rounded-full font-bold hover:bg-amber-800 transition-all"
                >
                  إرسال الرسالة
                </button>
              </form>
            </div>
          </div>

          <div className="bg-amber-700 text-white rounded-lg shadow-md p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">تابعنا على وسائل التواصل الاجتماعي</h2>
            <div className="flex justify-center gap-6 text-4xl">
              <a href="#" className="hover:scale-110 transition-transform">📘</a>
              <a href="#" className="hover:scale-110 transition-transform">📷</a>
              <a href="#" className="hover:scale-110 transition-transform">🐦</a>
              <a href="#" className="hover:scale-110 transition-transform">📱</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
