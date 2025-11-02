'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`}>
      <div className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
        <div className="relative h-64 overflow-hidden bg-gray-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-300"
          />
          {product.featured && (
            <div className="absolute top-4 right-4 bg-amber-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
              مميز
            </div>
          )}
          {!product.inStock && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <span className="text-white text-xl font-bold">غير متوفر</span>
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-amber-700 transition-colors">
            {product.name}
          </h3>
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
            {product.description}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-amber-700">
              {product.price} ر.س
            </span>
            <span className="text-sm text-gray-500">{product.category}</span>
          </div>
          <div className="mt-3 flex gap-2">
            {product.colors.slice(0, 3).map((color, index) => (
              <div
                key={index}
                className="w-6 h-6 rounded-full border-2 border-gray-300"
                style={{
                  backgroundColor:
                    color === 'أسود'
                      ? '#000'
                      : color === 'بني'
                      ? '#8B4513'
                      : color === 'بيج'
                      ? '#F5F5DC'
                      : color === 'رمادي'
                      ? '#808080'
                      : color === 'أزرق'
                      ? '#0000FF'
                      : color === 'أحمر'
                      ? '#FF0000'
                      : color === 'وردي'
                      ? '#FFC0CB'
                      : color === 'ذهبي'
                      ? '#FFD700'
                      : color === 'فضي'
                      ? '#C0C0C0'
                      : '#fff',
                }}
                title={color}
              />
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
