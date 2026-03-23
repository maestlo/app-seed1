import ProductCard from '@/components/ProductCard';
import { Product } from '@/types/product';

const products: Product[] = [
  {
    id: 'FK-TOP-001',
    name: '클래식 옥스퍼드 셔츠',
    image: '/images/product/top/fk-top-001.jpg',
    price: 39000,
    originalPrice: 55000,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: '화이트', hex: '#ffffff' },
      { name: '스카이', hex: '#87ceeb' },
      { name: '네이비', hex: '#1e3a5f' },
    ],
    material: '면 100%',
    description: '부드러운 면 소재의 클래식 셔츠. 비즈니스와 캐주얼 모두 활용 가능합니다.',
    tags: ['신상품'],
  },
  {
    id: 'FK-TOP-002',
    name: '울 블렌드 브이넥 니트',
    image: '/images/product/top/fk-top-002.jpg',
    price: 55000,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: '아이보리', hex: '#fffff0' },
      { name: '카멜',    hex: '#c19a6b' },
      { name: '차콜',    hex: '#36454f' },
    ],
    material: '울 60% 아크릴 40%',
    description: '울 혼방 소재로 보온성이 뛰어나며, 부드러운 착용감을 제공합니다.',
  },
  {
    id: 'FK-TOP-003',
    name: '오버핏 코튼 티셔츠',
    image: '/images/product/top/fk-top-003.jpg',
    price: 29000,
    sizes: ['Free (S~XL)'],
    colors: [
      { name: '블랙', hex: '#000000' },
      { name: '화이트', hex: '#ffffff' },
      { name: '베이지', hex: '#f5f0e8' },
      { name: '민트',   hex: '#98d8c8' },
    ],
    material: '면 100% (230g)',
    description: '두꺼운 230g 중량의 오버핏 티셔츠. 어깨 드롭으로 편안한 착용감.',
    tags: ['베스트'],
  },
  {
    id: 'FK-TOP-004',
    name: '리넨 루즈핏 블라우스',
    image: '/images/product/top/fk-top-004.jpg',
    price: 45000,
    originalPrice: 52000,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: '오프화이트', hex: '#faf9f6' },
      { name: '핑크베이지', hex: '#e8c4b8' },
    ],
    material: '리넨 55% 면 45%',
    description: '리넨 혼방 소재로 통기성이 우수하며 봄여름에 적합합니다.',
  },
];

export default function TopPage() {
  return (
    <section className='max-w-7xl mx-auto px-4 py-16'>
      {/* 페이지 헤더 */}
      <div className='mb-10'>
        <h1 className='text-3xl font-bold text-blue-900'>웃도리</h1>
        <p className='text-gray-500 mt-2'>
          상의 컬렉션 — 셔츠 · 블라우스 · 티셔츠 · 니트
        </p>
        <p className='text-sm text-gray-400 mt-1'>
          총 {products.length}개 상품
        </p>
      </div>

      {/* 상품 그리드 */}
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3
        lg:grid-cols-4 gap-6'>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
