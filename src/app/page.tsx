export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-zinc-900 via-neutral-800 to-gray-900 text-white">
      <header className="flex justify-between items-center px-10 py-6 border-b border-neutral-700">
        <h1 className="text-2xl font-bold">seungsik company</h1>
        <nav className="space-x-6">
          <a href="#about" className="hover:underline">About</a>
          <a href="#services" className="hover:underline">Services</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </nav>
      </header>

      <section className="text-center py-32 px-4">
        <h2 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-white to-zinc-400 text-transparent bg-clip-text">
          당신의 가능성을 현실로
        </h2>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          seungsik company는 창의성과 기술로 세상을 변화시키는 기업입니다.
        </p>
      </section>

      <section id="services" className="py-20 bg-neutral-900 text-center">
        <h3 className="text-3xl font-bold mb-12">Our Services</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-10">
          {['기술 컨설팅', '웹 개발', '브랜딩 디자인'].map((service, idx) => (
            <div
              key={idx}
              className="p-6 rounded-xl bg-gradient-to-br from-gray-800 to-neutral-700 hover:from-neutral-700 hover:to-gray-600 transition duration-300 shadow-lg"
            >
              <h4 className="text-xl font-semibold mb-2">{service}</h4>
              <p className="text-gray-300">전문성과 혁신을 바탕으로 최고의 결과를 제공합니다.</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center py-10 border-t border-neutral-700 text-sm text-gray-400">
        © 2025 seungsik company. All rights reserved.
      </footer>
    </main>
  );
}
