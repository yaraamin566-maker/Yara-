import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export default function Home() {
  const featuredProducts = products.filter((p) => p.featured);

  return (
    <div className="bg-gradient-to-b from-amber-50 to-white">
      <section className="relative h-[600px] flex items-center justify-center bg-gradient-to-r from-amber-600 to-amber-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            مرحباً بك في متجر الشنط
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            اكتشف أفضل وأجود أنواع الحقائب والشنط بأسعار منافسة
          </p>
          <Link
            href="/products"
            className="inline-block bg-white text-amber-700 px-8 py-4 rounded-full text-lg font-bold hover:bg-amber-100 transition-all transform hover:scale-105 shadow-lg"
          >
            تسوق الآن
          </Link>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-6 bg-white rounded-lg shadow-md">
            <div className="text-5xl mb-4">🚚</div>
            <h3 className="text-xl font-bold mb-2">شحن مجاني</h3>
            <p className="text-gray-600">للطلبات فوق 500 ريال</p>
          </div>
          <div className="text-center p-6 bg-white rounded-lg shadow-md">
            <div className="text-5xl mb-4">✨</div>
            <h3 className="text-xl font-bold mb-2">جودة عالية</h3>
            <p className="text-gray-600">منتجات أصلية 100%</p>
          </div>
          <div className="text-center p-6 bg-white rounded-lg shadow-md">
            <div className="text-5xl mb-4">🔄</div>
            <h3 className="text-xl font-bold mb-2">إرجاع سهل</h3>
            <p className="text-gray-600">خلال 14 يوم من الشراء</p>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">
            المنتجات المميزة
          </h2>
          <p className="text-center text-gray-600 mb-8">
            اختيارنا الخاص من أفضل الحقائب والشنط
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/products"
            className="inline-block bg-amber-700 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-amber-800 transition-all transform hover:scale-105 shadow-lg"
          >
            عرض جميع المنتجات
          </Link>
        </div>
      </section>

      <section className="bg-amber-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">اشترك في نشرتنا البريدية</h2>
          <p className="text-xl mb-8">احصل على أحدث العروض والمنتجات الجديدة</p>
          <div className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="أدخل بريدك الإلكتروني"
              className="flex-1 px-6 py-3 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-amber-700 px-8 py-3 rounded-full font-bold hover:bg-amber-100 transition-colors">
              اشترك
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
