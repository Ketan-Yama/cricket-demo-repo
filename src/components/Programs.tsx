import Link from 'next/link';

export default function Programs() {
  const programs = [
    {
      title: 'Beginner Cricket',
      duration: '8 weeks',
      description: 'Learn fundamentals of cricket including batting, bowling, and fielding techniques.',
      icon: '🌱',
    },
    {
      title: 'Intermediate Training',
      duration: '12 weeks',
      description: 'Develop advanced skills and match strategies with experienced coaches.',
      icon: '📈',
    },
    {
      title: 'Advanced Academy',
      duration: '16 weeks',
      description: 'Professional-level training for competitive tournament preparation.',
      icon: '🥇',
    },
    {
      title: 'Youth Development',
      duration: 'Ongoing',
      description: 'Special programs for young talents aged 8-16 with personalized coaching.',
      icon: '👶',
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-4">Training Programs</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Choose from our comprehensive cricket training programs designed for all skill levels
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden">
              <div className="p-6">
                <div className="text-5xl mb-4">{program.icon}</div>
                <h3 className="text-xl font-bold mb-2">{program.title}</h3>
                <p className="text-sm text-accent font-semibold mb-3">Duration: {program.duration}</p>
                <p className="text-gray-600 mb-4">{program.description}</p>
                <button className="w-full bg-primary text-white py-2 rounded hover:bg-blue-700 transition">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/programs" className="inline-block bg-secondary text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition">
            View All Programs
          </Link>
        </div>
      </div>
    </section>
  );
}
