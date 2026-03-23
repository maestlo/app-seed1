export default function CeoMessagePage() {
  return (
    <section className='max-w-4xl mx-auto px-4 py-16'>
      <h1 className='text-3xl font-bold text-blue-900 mb-8'>
        CEO Message
      </h1>
      <div className='flex gap-8 items-start'>
        <div className='w-48 h-48 bg-gray-200 rounded-full
          flex-shrink-0 flex items-center justify-center'>
          <span className='text-gray-400 text-sm'>CEO 사진</span>
        </div>
        <div>
          <p className='text-gray-600 leading-loose'>
            존경하는 고객 여러분, 저희 패션코리아를 찾아주셔서
            감사합니다. 저희는 고품질 의류를 통해 고객의 삶을
            아름답게 만들겠습니다.
          </p>
          <p className='mt-6 font-bold text-blue-900'>
            대표이사 홍길동
          </p>
        </div>
      </div>
    </section>
  );
}
