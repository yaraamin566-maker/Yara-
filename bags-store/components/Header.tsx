'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function Header() {
  const { getCartCount } = useCart();
  const cartCount = getCartCount();

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-amber-700">
            متجر الشنط
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-gray-700 hover:text-amber-700 transition-colors font-medium"
            >
              الرئيسية
            </Link>
            <Link
              href="/products"
              className="text-gray-700 hover:text-amber-700 transition-colors font-medium"
            >
              المنتجات
            </Link>
            <Link
              href="/about"
              className="text-gray-700 hover:text-amber-700 transition-colors font-medium"
            >
              من نحن
            </Link>
            <Link
              href="/contact"
              className="text-gray-700 hover:text-amber-700 transition-colors font-medium"
            >
              اتصل بنا
            </Link>
          </nav>

          <Link
            href="/cart"
            className="relative flex items-center gap-2 bg-amber-700 text-white px-6 py-2 rounded-full hover:bg-amber-800 transition-colors"
          >
            <span className="font-medium">السلة</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
