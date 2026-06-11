import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Training Programs - Elite Cricket Academy",
  description: "Explore our comprehensive cricket training programs for all skill levels.",
};

export default function Programs() {
  const programs = [
    {
      title: 'Beginner Cricket Fundamentals',
      duration: '8 weeks',
      level: 'Beginner',
      price: '$299',
      description: 'Learn the foundations of cricket including batting techniques, bowling basics, and fielding positions.',
      highlights: [
        'Grip and stance training',
        'Bowling techniques',
        'Fielding positions',
        'Match rules and strategies',
        'Physical conditioning',
      ],
      icon: '🌱',
    },
    {
      title: 'Intermediate Skill Development',
      duration: '12 weeks',
      level: 'Intermediate',
      price: '$499',
      description: 'Advance your skills with focused training on advanced batting and bowling techniques.',
      highlights: [
        'Advanced batting strokes',
        'Spin and pace bowling',
        'Aggressive fielding',
        'Match simulation',
        'Performance analysis',
      ],
      icon: '📈',
    },
    {
      title: 'Advanced Professional Academy',
      duration: '16 weeks',
      level: 'Advanced',
      price: '$799',
      description: 'Professional-level training for competitive tournament preparation and selection.',
      highlights: [
        'Tournament preparation',
        'Individual technique refinement',
        'Strategy development',
        'Video analysis',
        'Selection guidance',
      ],
      icon: '🥇',
    },
    {
      title: 'Youth Development Program',
      duration: 'Ongoing',
      level: 'Ages 8-16',
      price: '$199/month',
      description: 'Special programs designed for young talents with focus on fundamentals and fun.',
      highlights: [
        'Age-appropriate training',
        'Fun cricket activities',
        'Basic skills development',
        'Team building',
        'Parent involvement',
      ],
      icon: '👶',
    },
  ];

  return (
    <main>
      <section className="bg-gradient-to-r from-primary to-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4">Training Programs</h1>
          <p className="text-xl">Choose the perfect program for your cricket journey</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {programs.map((program, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition">
                <div className="bg-gradient-to-r from-primary to-blue-900 text-white p-6">
                  <div className="text-5xl mb-4">{program.icon}</div>
                  <h3 className="text-2xl font-bold mb-2">{program.title}</h3>
                  <p className="text-blue-100">{program.level} • {program.duration}</p>
                </div>
                
                <div className="p-6">
                  <p className="text-gray-600 mb-6">{program.description}</p>
                  
                  <h4 className="font-semibold mb-3">What You'll Learn:</h4>
                  <ul className="space-y-2 mb-6">
                    {program.highlights.map((highlight, i) => (
                      <li key={i} className="flex gap-2 text-gray-600">
                        <span className="text-accent">✓</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold text-primary">{program.price}</span>
                    <button className="bg-secondary text-white px-6 py-2 rounded-lg hover:bg-red-700 transition font-semibold">
                      Enroll
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">What's Included in Every Program</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg p-6 shadow-md">
              <div className="text-4xl mb-4">👨‍🏫</div>
              <h3 className="font-bold mb-2">Expert Coaching</h3>
              <p className="text-gray-600 text-sm">Professional coaches with international experience</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md">
              <div className="text-4xl mb-4">🥗</div>
              <h3 className="font-bold mb-2">Nutrition Plans</h3>
              <p className="text-gray-600 text-sm">Personalized nutrition guidance included</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="font-bold mb-2">Performance Tracking</h3>
              <p className="text-gray-600 text-sm">Regular assessment and progress reports</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md">
              <div className="text-4xl mb-4">🏆</div>
              <h3 className="font-bold mb-2">Tournament Access</h3>
              <p className="text-gray-600 text-sm">Opportunities to play in competitions</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
