import Link from 'next/link';

export default function Nutrition() {
  const tips = [
    {
      title: 'Protein for Muscle Recovery',
      description: 'Essential amino acids help rebuild muscle after intense training sessions.',
      icon: '💪',
    },
    {
      title: 'Hydration & Electrolytes',
      description: 'Proper hydration improves performance and helps prevent muscle cramps.',
      icon: '💧',
    },
    {
      title: 'Carbohydrates for Energy',
      description: 'Complex carbs provide sustained energy for long training sessions.',
      icon: '⚡',
    },
    {
      title: 'Pre-match Nutrition',
      description: 'Strategic meals and snacks optimize performance during matches.',
      icon: '🍲',
    },
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-4">Sports Nutrition</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Personalized nutrition plans designed to enhance athletic performance and recovery
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {tips.map((tip, index) => (
            <div key={index} className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg p-6 border border-accent">
              <div className="text-4xl mb-4">{tip.icon}</div>
              <h3 className="text-lg font-bold mb-2">{tip.title}</h3>
              <p className="text-gray-600 text-sm">{tip.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-accent to-orange-500 text-white rounded-lg p-12">
          <h3 className="text-2xl font-bold mb-4">Get Your Personalized Nutrition Plan</h3>
          <p className="mb-6 text-lg">
            Our certified nutrition specialists will create a customized diet plan based on your training goals and preferences.
          </p>
          <Link href="/nutrition" className="inline-block bg-white text-accent px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
            Explore Nutrition Plans
          </Link>
        </div>
      </div>
    </section>
  );
}
