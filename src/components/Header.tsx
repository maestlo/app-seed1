'use client';
import { useState } from 'react';
import Link from 'next/link';

const navItems = [
  { label: 'About', children: [
    { label: '회사소개',    href: '/about/company' },
    { label: 'CEO Message', href: '/about/ceo-message' },
    { label: 'History',     href: '/about/history' },
    { label: 'Location',    href: '/about/location' },
  ]},
  { label: 'Product', children: [
    { label: '웃도리',    href: '/product/top' },
    { label: '바지',      href: '/product/pants' },
    { label: '내의',      href: '/product/underwear' },
    { label: '코디네이션', href: '/product/coordination' },
  ]},
  { label: 'Business', children: [
    { label: 'Business Area', href: '/business/area' },
    { label: 'Application',   href: '/business/application' },
    { label: 'Distributors',  href: '/business/distributors' },
  ]},
  { label: 'Support', children: [
    { label: 'Document', href: '/support/document' },
    { label: 'Career',   href: '/support/career' },
  ]},
  { label: 'News', children: [
    { label: 'Notice',            href: '/news/notice' },
    { label: 'Press',             href: '/news/press' },
    { label: 'Exhibition & Events',href: '/news/exhibition' },
    { label: 'New Column',        href: '/news/column' },
    { label: 'Video',             href: '/news/video' },
  ]},
];

export default function Header() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  return (
    <header className='fixed top-0 w-full bg-white shadow z-50'>
      <div className='max-w-6xl mx-auto px-4 flex items-center h-20'>
        <Link href='/' className='text-xl font-bold text-blue-800 mr-10'>
          패션코리아
        </Link>
        <nav className='flex gap-8'>
          {navItems.map((item) => (
            <div key={item.label} className='relative group'
              onMouseEnter={() => setOpenMenu(item.label)}
              onMouseLeave={() => setOpenMenu(null)}>
              <button className='py-2 font-semibold hover:text-blue-600'>
                {item.label}
              </button>
              {openMenu === item.label && (
                <div className='absolute top-full left-0 bg-white
                  shadow-lg rounded min-w-[160px] py-2'>
                  {item.children.map((child) => (
                    <Link key={child.href} href={child.href}
                      className='block px-4 py-2 hover:bg-blue-50
                        text-sm text-gray-700'>
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
    </header>
  );
}
