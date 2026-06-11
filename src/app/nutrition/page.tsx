import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sports Nutrition - Elite Cricket Academy",
  description: "Personalized nutrition plans for cricket athletes to enhance performance and recovery.",
};

export default function Nutrition() {
  const nutritionPlans = [
    {
      name: 'Basic Nutrition Plan',
      price: '$99/month',
      description: 'General nutrition guidance for cricket training',
      features: [
        'Weekly nutrition consultation',
        'Meal plans (basic)',
        'Supplement recommendations',
        'Email support',
      ],
    },
    {
      name: 'Performance Plan',
      price: '$199/month',
      description: 'Advanced nutrition for competitive players',
      features: [
        'Bi-weekly consultations',
        'Customized meal plans',
        'Pre/post match nutrition',
        'Video consultations',
        'Priority support',
      ],
      highlight: true,
    },
    {
      name: 'Professional Plan',
      price: '$349/month',
      description: 'Elite nutrition for professional athletes',
      features: [
        'Weekly 1-on-1 sessions',
        'Personalized meal prep',
        'Tournament nutrition strategy',
        'Lab work analysis',
        '24/7 support',
        'Supplement customization',
      ],
    },
  ];

  const tips = [
    {
      title: 'Pre-Training Nutrition',
      content: 'Eat 2-3 hours before training. Include complex carbs and lean protein.',
      icon: '🍌',
    },
    {
      title: 'Hydration Strategy',
      content: 'Drink 500ml water 2 hours before, 250ml every 15-20 minutes during training.',
      icon: '💧',
    },
    {
      title: 'Post-Training Recovery',
      content: 'Consume protein and carbs within 30 minutes after training to optimize recovery.',
      icon: '🥛',
    },
    {
      title: 'Match Day Nutrition',
      content: 'Light meal 3-4 hours before match. Stay hydrated throughout the day.',
      icon: '🍎',
    },
    {
      title: 'Sleep & Nutrition',
      content: 'Avoid heavy meals 2 hours before sleep. Include magnesium-rich foods.',
      icon: '🌙',
    },
    {
      title: 'Micronutrients',
      content: 'Include vitamins and minerals. Focus on iron, zinc, and antioxidants.',
      icon: '🥗',
    },
  ];

  return (
    <main>
      <section className="bg-gradient-to-r from-accent to-orange-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4">Sports Nutrition Programs</h1>
          <p className="text-xl">Fuel Your Performance, Optimize Your Recovery</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Nutrition Plans</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {nutritionPlans.map((plan, index) => (
              <div key={index} className={`rounded-lg overflow-hidden transition transform hover:scale-105 ${
                plan.highlight 
                  ? 'bg-gradient-to-br from-accent to-orange-500 text-white shadow-lg' 
                  : 'bg-white border border-gray-200 shadow-md'
              }`}>
                {plan.highlight && (
                  <div className="bg-red-600 text-white text-center py-2 font-bold">
                    MOST POPULAR
                  </div>
                )}
                <div className="p-6">
                  <h3 className={`text-2xl font-bold mb-2 ${!plan.highlight ? 'text-primary' : ''}`}>
                    {plan.name}
                  </h3>
                  <p className={`text-3xl font-bold mb-4 ${!plan.highlight ? 'text-primary' : ''}`}>
                    {plan.price}
                  </p>
                  <p className={`mb-6 ${!plan.highlight ? 'text-gray-600' : 'text-white'}`}>
                    {plan.description}
                  </p>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex gap-2">
                        <span>✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button className={`w-full py-3 rounded-lg font-semibold transition ${
                    plan.highlight
                      ? 'bg-white text-accent hover:bg-gray-100'
                      : 'bg-accent text-white hover:bg-orange-600'
                  }`}>
                    Select Plan
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Essential Nutrition Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tips.map((tip, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition">
                <div className="text-5xl mb-4">{tip.icon}</div>
                <h3 className="text-lg font-bold mb-2">{tip.title}</h3>
                <p className="text-gray-600">{tip.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Our Nutrition Experts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-accent to-orange-400 text-white rounded-lg p-8">
              <div className="text-6xl mb-4">👩‍⚕️</div>
              <h3 className="text-2xl font-bold mb-2">Dr. Priya Nutrition</h3>
              <p className="mb-4">Certified Sports Nutritionist with 15+ years of experience</p>
              <p>"Proper nutrition is as important as training. I help athletes optimize their diet for peak performance."</p>
            </div>
            <div className="bg-gradient-to-br from-primary to-blue-900 text-white rounded-lg p-8">
              <div className="text-6xl mb-4">👨‍⚕️</div>
              <h3 className="text-2xl font-bold mb-2">Raj Dietitian</h3>
              <p className="mb-4">Sports Dietitian specializing in cricket athlete nutrition</p>
              <p>"I create personalized plans that match each player's training intensity and goals."</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
