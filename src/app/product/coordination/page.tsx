import ProductCard from '@/components/ProductCard';
import { Product } from '@/types/product';

const products: Product[] = [
  {
    id: 'FK-COD-001',
    name: '린넨 재킷 + 슬랙스 세트',
    image: '/images/product/coordination/fk-cod-001.jpg',
    price: 128000,
    originalPrice: 155000,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: '베이지',   hex: '#d4b896' },
      { name: '올리브',   hex: '#708238' },
    ],
    material: '리넨 55% 면 45%',
    description: '재킷과 슬랙스를 세트로 구성한 코디네이션. 별도 구매보다 저렴합니다.',
    tags: ['신상품'],
  },
  {
    id: 'FK-COD-002',
    name: '캐주얼 후드 + 조거팬츠 세트',
    image: '/images/product/coordination/fk-cod-002.jpg',
    price: 89000,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: '차콜',   hex: '#36454f' },
      { name: '네이비', hex: '#1e3a5f' },
      { name: '베이지', hex: '#f5f0e8' },
    ],
    material: '면 80% 폴리에스터 20%',
    description: '편안한 후드와 조거팬츠 세트. 홈웨어부터 가벼운 외출까지 활용 가능.',
    tags: ['베스트'],
  },
];

export default function CoordinationPage() {
  return (
    <section className='max-w-7xl mx-auto px-4 py-16'>
      <div className='mb-10'>
        <h1 className='text-3xl font-bold text-blue-900'>코디네이션</h1>
        <p className='text-gray-500 mt-2'>
          코디네이션 컬렉션 — 세트 · 레이어드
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
