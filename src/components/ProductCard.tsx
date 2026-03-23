'use client';
import Image from 'next/image';
import { useState } from 'react';
import { Product } from '@/types/product';

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const [imgError, setImgError] = useState(false);

  const formattedPrice = product.price.toLocaleString('ko-KR');
  const formattedOriginal = product.originalPrice
    ? product.originalPrice.toLocaleString('ko-KR')
    : null;
  const discountRate = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <div className='bg-white rounded-2xl overflow-hidden border border-gray-100
      shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col'>

      {/* ── 상품 사진 영역 ── */}
      <div className='relative w-full aspect-square bg-gray-50 overflow-hidden'>
        {!imgError ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            className='object-cover hover:scale-105 transition-transform duration-300'
            onError={() => setImgError(true)}
          />
        ) : (
          /* 이미지 로드 실패 시 플레이스홀더 */
          <div className='w-full h-full flex flex-col items-center
            justify-center text-gray-300'>
            <svg className='w-16 h-16' fill='none' stroke='currentColor'
              viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1}
                d='M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586
                  a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6
                  a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z' />
            </svg>
            <span className='text-xs mt-2'>이미지 준비중</span>
          </div>
        )}

        {/* 배지: 신상품 / 할인율 */}
        <div className='absolute top-2 left-2 flex flex-col gap-1'>
          {product.tags?.includes('신상품') && (
            <span className='bg-blue-600 text-white text-xs
              font-bold px-2 py-0.5 rounded'>NEW</span>
          )}
          {discountRate && (
            <span className='bg-red-500 text-white text-xs
              font-bold px-2 py-0.5 rounded'>{discountRate}% OFF</span>
          )}
        </div>
      </div>

      {/* ── 상품 정보 영역 (사진 바로 아래) ── */}
      <div className='p-4 flex flex-col gap-3 flex-1'>

        {/* 상품명 */}
        <h3 className='font-bold text-gray-900 text-base leading-snug'>
          {product.name}
        </h3>

        {/* 품번 */}
        <div className='flex items-center gap-2 text-sm'>
          <span className='text-gray-400 w-14 flex-shrink-0'>품번</span>
          <span className='text-gray-700 font-mono tracking-wide'>
            {product.id}
          </span>
        </div>

        {/* 가격 */}
        <div className='flex items-center gap-2 text-sm'>
          <span className='text-gray-400 w-14 flex-shrink-0'>가격</span>
          <div className='flex items-baseline gap-2'>
            <span className='text-blue-700 font-bold text-lg'>
              {formattedPrice}원
            </span>
            {formattedOriginal && (
              <span className='text-gray-300 line-through text-xs'>
                {formattedOriginal}원
              </span>
            )}
          </div>
        </div>

        {/* 사이즈 */}
        <div className='flex items-start gap-2 text-sm'>
          <span className='text-gray-400 w-14 flex-shrink-0 pt-0.5'>사이즈</span>
          <div className='flex flex-wrap gap-1'>
            {product.sizes.map((size) => (
              <span key={size}
                className='border border-gray-200 text-gray-600 text-xs
                  px-2 py-0.5 rounded hover:border-blue-400
                  hover:text-blue-600 cursor-pointer transition-colors'>
                {size}
              </span>
            ))}
          </div>
        </div>

        {/* 색상 */}
        <div className='flex items-start gap-2 text-sm'>
          <span className='text-gray-400 w-14 flex-shrink-0 pt-1'>색상</span>
          <div className='flex flex-wrap gap-2'>
            {product.colors.map((color) => (
              <div key={color.hex} className='flex items-center gap-1'>
                <span
                  className='w-4 h-4 rounded-full border border-gray-200
                    inline-block flex-shrink-0'
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
                <span className='text-gray-600 text-xs'>{color.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 소재 */}
        <div className='flex items-center gap-2 text-sm'>
          <span className='text-gray-400 w-14 flex-shrink-0'>소재</span>
          <span className='text-gray-700'>{product.material}</span>
        </div>

        {/* 상품 설명 */}
        <p className='text-xs text-gray-400 leading-relaxed border-t pt-3 mt-1'>
          {product.description}
        </p>
      </div>
    </div>
  );
}
