'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { products } from '@/data/products';
import { useCart } from '@/context/CartContext';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const productId = parseInt(params.id as string);
  const product = products.find((p) => p.id === productId);

  const [selectedColor, setSelectedColor] = useState(
    product?.colors[0] || ''
  );
  const [quantity, setQuantity] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">المنتج غير موجود</h1>
        <button
          onClick={() => router.push('/products')}
          className="bg-amber-700 text-white px-6 py-3 rounded-full hover:bg-amber-800"
        >
          العودة للمنتجات
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product, selectedColor);
    }
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const getColorHex = (color: string) => {
    const colorMap: { [key: string]: string } = {
      أسود: '#000',
      بني: '#8B4513',
      بيج: '#F5F5DC',
      رمادي: '#808080',
      أزرق: '#0000FF',
      أحمر: '#FF0000',
      وردي: '#FFC0CB',
      ذهبي: '#FFD700',
      فضي: '#C0C0C0',
    };
    return colorMap[color] || '#fff';
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <button
          onClick={() => router.back()}
          className="mb-6 text-amber-700 hover:text-amber-800 font-medium flex items-center gap-2"
        >
          ← العودة
        </button>

        {showSuccess && (
          <div className="fixed top-24 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-full shadow-lg z-50 animate-bounce">
            ✓ تمت الإضافة إلى السلة بنجاح
          </div>
        )}

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
            <div className="relative h-96 md:h-full bg-gray-100 rounded-lg overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <div className="mb-4">
                  <span className="inline-block bg-amber-100 text-amber-800 px-4 py-1 rounded-full text-sm font-medium">
                    {product.category}
                  </span>
                </div>

                <h1 className="text-4xl font-bold text-gray-800 mb-4">
                  {product.name}
                </h1>

                <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                  {product.description}
                </p>

                <div className="text-4xl font-bold text-amber-700 mb-6">
                  {product.price} ر.س
                </div>

                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-3">اختر اللون:</h3>
                  <div className="flex gap-3">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`w-12 h-12 rounded-full border-4 transition-all ${
                          selectedColor === color
                            ? 'border-amber-700 scale-110'
                            : 'border-gray-300 hover:border-amber-400'
                        }`}
                        style={{ backgroundColor: getColorHex(color) }}
                        title={color}
                      />
                    ))}
                  </div>
                  <p className="mt-2 text-gray-600">اللون المختار: {selectedColor}</p>
                </div>

                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-3">الكمية:</h3>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 bg-gray-200 rounded-full hover:bg-gray-300 font-bold"
                    >
                      -
                    </button>
                    <span className="text-2xl font-bold w-12 text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 bg-gray-200 rounded-full hover:bg-gray-300 font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className={`w-full py-4 rounded-full text-lg font-bold transition-all ${
                    product.inStock
                      ? 'bg-amber-700 text-white hover:bg-amber-800 transform hover:scale-105'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {product.inStock ? 'أضف إلى السلة' : 'غير متوفر'}
                </button>

                <div className="grid grid-cols-3 gap-4 text-center text-sm">
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl mb-1">🚚</div>
                    <div className="font-medium">شحن سريع</div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl mb-1">✨</div>
                    <div className="font-medium">جودة عالية</div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl mb-1">🔄</div>
                    <div className="font-medium">إرجاع مجاني</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <h2 className="text-3xl font-bold mb-6 text-gray-800">
            منتجات مشابهة
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products
              .filter(
                (p) => p.category === product.category && p.id !== product.id
              )
              .slice(0, 4)
              .map((p) => (
                <div
                  key={p.id}
                  onClick={() => router.push(`/products/${p.id}`)}
                  className="cursor-pointer"
                >
                  <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all">
                    <div className="relative h-48 bg-gray-100">
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-gray-800 mb-2">{p.name}</h3>
                      <p className="text-amber-700 font-bold">{p.price} ر.س</p>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
