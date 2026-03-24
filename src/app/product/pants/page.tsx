import ProductCard from '@/components/ProductCard';
import { Product } from '@/types/product';

const products: Product[] = [
  {
    id: 'FK-PNT-001',
    name: '슬림핏 슬랙스',
    image: '/images/product/pants/fk-pnt-001.jpg',
    price: 65000,
    sizes: ['W28/L30', 'W30/L30', 'W32/L32', 'W34/L32'],
    colors: [
      { name: '차콜',  hex: '#36454f' },
      { name: '네이비', hex: '#1e3a5f' },
      { name: '베이지', hex: '#d4b896' },
    ],
    material: '폴리에스터 70% 레이온 30%',
    description: '편안한 착용감의 슬림핏 슬랙스. 세미포멀부터 캐주얼까지 활용 가능.',
    tags: ['베스트'],
  },
  {
    id: 'FK-PNT-002',
    name: '와이드 데님 팬츠',
    image: '/images/product/pants/fk-pnt-002.jpg',
    price: 72000,
    sizes: ['W26/L30', 'W28/L30', 'W30/L32', 'W32/L32'],
    colors: [
      { name: '라이트블루', hex: '#add8e6' },
      { name: '인디고',    hex: '#4b0082' },
    ],
    material: '면 99% 스판덱스 1%',
    description: '편안한 와이드 핏 데님. 일상과 캐주얼 코디에 적합합니다.',
  },
];

export default function PantsPage() {
  return (
    <section className='max-w-7xl mx-auto px-4 py-16'>
      <div className='mb-10'>
        <h1 className='text-3xl font-bold text-blue-900'>바지</h1>
        <p className='text-gray-500 mt-2'>
          하의 컬렉션 — 슬랙스 · 데님 · 트레이닝
        </p>
        <p className='text-sm text-gray-400 mt-1'>
          총 {products.length}개 상품
        </p>
      </div>
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3
        lg:grid-cols-4 gap-6'>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
