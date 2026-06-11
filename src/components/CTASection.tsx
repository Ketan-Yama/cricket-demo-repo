import Link from 'next/link';

export default function CTASection() {
  return (
    <section className="bg-gradient-to-r from-primary to-blue-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold mb-6">Ready to Elevate Your Cricket Game?</h2>
        <p className="text-xl mb-8 max-w-2xl mx-auto">
          Join hundreds of successful students who have transformed their cricket careers with Elite Cricket Academy
        </p>
        <Link href="/contact" className="inline-block bg-secondary text-white px-10 py-4 rounded-lg font-semibold text-lg hover:bg-red-700 transition">
          Enroll Now - Start Your Journey
        </Link>
      </div>
    </section>
  );
}
