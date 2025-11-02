'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
  const router = useRouter();
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } =
    useCart();

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="text-8xl mb-6">🛒</div>
        <h1 className="text-3xl font-bold mb-4 text-gray-800">
          سلة التسوق فارغة
        </h1>
        <p className="text-gray-600 mb-8">
          لم تقم بإضافة أي منتجات إلى سلة التسوق بعد
        </p>
        <button
          onClick={() => router.push('/products')}
          className="bg-amber-700 text-white px-8 py-3 rounded-full hover:bg-amber-800 font-bold"
        >
          تصفح المنتجات
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">سلة التسوق</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div
                key={`${item.id}-${item.selectedColor}`}
                className="bg-white rounded-lg shadow-md p-6 flex gap-6"
              >
                <div className="relative w-32 h-32 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {item.name}
                  </h3>
                  <p className="text-gray-600 mb-2">اللون: {item.selectedColor}</p>
                  <p className="text-2xl font-bold text-amber-700 mb-4">
                    {item.price} ر.س
                  </p>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="w-8 h-8 bg-gray-200 rounded-full hover:bg-gray-300 font-bold"
                      >
                        -
                      </button>
                      <span className="text-xl font-bold w-8 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="w-8 h-8 bg-gray-200 rounded-full hover:bg-gray-300 font-bold"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="mr-auto text-red-500 hover:text-red-700 font-medium"
                    >
                      حذف
                    </button>
                  </div>
                </div>

                <div className="text-left">
                  <p className="text-xl font-bold text-gray-800">
                    {item.price * item.quantity} ر.س
                  </p>
                </div>
              </div>
            ))}

            <button
              onClick={clearCart}
              className="text-red-500 hover:text-red-700 font-medium"
            >
              إفراغ السلة
            </button>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h2 className="text-2xl font-bold mb-6 text-gray-800">
                ملخص الطلب
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>المجموع الفرعي:</span>
                  <span className="font-bold">{getCartTotal()} ر.س</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>الشحن:</span>
                  <span className="font-bold">
                    {getCartTotal() >= 500 ? 'مجاني' : '50 ر.س'}
                  </span>
                </div>
                <div className="border-t pt-4 flex justify-between text-xl font-bold text-gray-800">
                  <span>المجموع الكلي:</span>
                  <span className="text-amber-700">
                    {getCartTotal() >= 500
                      ? getCartTotal()
                      : getCartTotal() + 50}{' '}
                    ر.س
                  </span>
                </div>
              </div>

              {getCartTotal() < 500 && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6 text-sm text-amber-800">
                  أضف منتجات بقيمة {500 - getCartTotal()} ر.س للحصول على شحن
                  مجاني!
                </div>
              )}

              <button className="w-full bg-amber-700 text-white py-4 rounded-full font-bold hover:bg-amber-800 transition-all transform hover:scale-105 mb-4">
                إتمام الطلب
              </button>

              <button
                onClick={() => router.push('/products')}
                className="w-full bg-gray-200 text-gray-800 py-4 rounded-full font-bold hover:bg-gray-300 transition-all"
              >
                متابعة التسوق
              </button>

              <div className="mt-6 space-y-3 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <span>✓</span>
                  <span>دفع آمن ومضمون</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>✓</span>
                  <span>شحن سريع وموثوق</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>✓</span>
                  <span>إرجاع مجاني خلال 14 يوم</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
