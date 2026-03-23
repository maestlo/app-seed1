const histories = [
  { year: '2024', desc: '동남아시아 5개국 수출 계약 체결' },
  { year: '2020', desc: '친환경 소재 라인 런칭' },
  { year: '2010', desc: '코스피 상장' },
  { year: '2000', desc: '공장 제2라인 증설' },
  { year: '1990', desc: '패션코리아 창립' },
];

export default function HistoryPage() {
  return (
    <section className='max-w-4xl mx-auto px-4 py-16'>
      <h1 className='text-3xl font-bold text-blue-900 mb-10'>
        History
      </h1>
      <div className='relative border-l-4 border-blue-200 pl-8 space-y-8'>
        {histories.map((h) => (
          <div key={h.year} className='relative'>
            <div className='absolute -left-11 w-6 h-6 bg-blue-600
              rounded-full border-4 border-white'/>
            <span className='text-blue-600 font-bold text-lg'>
              {h.year}
            </span>
            <p className='text-gray-600 mt-1'>{h.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
