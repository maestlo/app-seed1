import ProductCard from '@/components/ProductCard';
import { Product } from '@/types/product';

const products: Product[] = [
  {
    id: 'FK-UND-001',
    name: '순면 브리프 3종 세트',
    image: '/images/product/underwear/fk-und-001.jpg',
    price: 18000,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: '화이트', hex: '#ffffff' },
      { name: '그레이', hex: '#808080' },
      { name: '블랙',  hex: '#000000' },
    ],
    material: '면 100%',
    description: '부드러운 순면 소재의 브리프 3종 세트. 일상 착용에 최적입니다.',
    tags: ['베스트'],
  },
  {
    id: 'FK-UND-002',
    name: '발열 내복 상하 세트',
    image: '/images/product/underwear/fk-und-002.jpg',
    price: 35000,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: '아이보리', hex: '#fffff0' },
      { name: '차콜',    hex: '#36454f' },
    ],
    material: '폴리에스터 60% 레이온 40%',
    description: '발열 기능성 소재로 체온을 유지해주는 겨울용 내복 세트.',
    tags: ['신상품'],
  },
];

export default function UnderwearPage() {
  return (
    <section className='max-w-7xl mx-auto px-4 py-16'>
      <div className='mb-10'>
        <h1 className='text-3xl font-bold text-blue-900'>내의</h1>
        <p className='text-gray-500 mt-2'>
          내의 컬렉션 — 런닝 · 팬티 · 내복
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
