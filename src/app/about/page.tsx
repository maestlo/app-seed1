export default function CompanyPage() {
  return (
    <section className='max-w-4xl mx-auto px-4 py-16'>
      <h1 className='text-3xl font-bold text-blue-900 mb-6'>
        회사소개
      </h1>
      <p className='text-gray-600 leading-relaxed mb-4'>
        저희 패션코리아는 1990년 창립 이래 30년 이상의 역사를 가진
        국내 대표 의류 전문기업입니다.
      </p>
      <div className='grid grid-cols-3 gap-6 mt-10'>
        {[
          { label: '창립연도', value: '1990' },
          { label: '임직원수', value: '500+' },
          { label: '연매출',   value: '1,000억' },
        ].map((item) => (
          <div key={item.label}
            className='bg-blue-50 rounded-lg p-6 text-center'>
            <p className='text-3xl font-bold text-blue-700'>
              {item.value}
            </p>
            <p className='text-gray-500 mt-2'>{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
