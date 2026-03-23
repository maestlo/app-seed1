const notices = [
  { id: 1, title: '2026 S/S 신제품 출시 안내',   date: '2026-03-15' },
  { id: 2, title: '홈페이지 개편 안내',           date: '2026-02-01' },
  { id: 3, title: '본사 이전 안내',               date: '2026-01-10' },
];

export default function NoticePage() {
  return (
    <section className='max-w-4xl mx-auto px-4 py-16'>
      <h1 className='text-3xl font-bold text-blue-900 mb-8'>공지사항</h1>
      <table className='w-full border-collapse'>
        <thead>
          <tr className='bg-blue-900 text-white'>
            <th className='p-3 text-left w-16'>번호</th>
            <th className='p-3 text-left'>제목</th>
            <th className='p-3 text-right w-32'>날짜</th>
          </tr>
        </thead>
        <tbody>
          {notices.map((n) => (
            <tr key={n.id}
              className='border-b hover:bg-blue-50 cursor-pointer'>
              <td className='p-3 text-gray-400'>{n.id}</td>
              <td className='p-3'>{n.title}</td>
              <td className='p-3 text-right text-gray-400'>
                {n.date}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
