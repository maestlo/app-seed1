import Link from 'next/link';

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className='bg-gradient-to-r from-blue-900 to-blue-600
        text-white py-32 text-center'>
        <h1 className='text-5xl font-bold mb-4'>
          패션코리아 by KOO_SI_G
        </h1>
        <p className='text-xl text-blue-200 mb-8'>
          아름다운 삶을 위한 최고의 의류
        </p>
        <Link href='/product/top'
          className='bg-white text-blue-900 px-8 py-3
            rounded-full font-semibold hover:bg-blue-50'>
          제품 보기
        </Link>
      </section>
      {/* Quick Links */}
      <section className='max-w-6xl mx-auto px-4 py-16'>
        <div className='grid grid-cols-2 md:grid-cols-5 gap-4'>
          {[
            { label: 'About',    href: '/about/company' },
            { label: 'Product',  href: '/product/top' },
            { label: 'Business', href: '/business/area' },
            { label: 'Support',  href: '/support/document' },
            { label: 'News',     href: '/news/notice' },
          ].map((item) => (
            <Link key={item.label} href={item.href}
              className='bg-blue-50 rounded-xl p-6 text-center
                hover:bg-blue-100 font-semibold text-blue-800'>
              {item.label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
