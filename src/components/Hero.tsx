import Link from 'next/link';

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-primary to-blue-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Become a Champion Cricketer 🏏
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              Elite Cricket Academy combines professional cricket training with personalized nutrition guidance to help you achieve peak athletic performance.
            </p>
            <div className="flex gap-4">
              <Link href="/contact" className="bg-secondary text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition">
                Enroll Today
              </Link>
              <Link href="/about" className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-blue-100 transition">
                Learn More
              </Link>
            </div>
          </div>
          <div className="text-6xl text-center">
            🏏🏟️⚡
          </div>
        </div>
      </div>
    </section>
  );
}
