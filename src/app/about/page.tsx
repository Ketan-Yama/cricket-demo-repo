import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us - Elite Cricket Academy",
  description: "Learn about Elite Cricket Academy, our mission, experienced coaches, and facilities.",
};

export default function About() {
  const team = [
    {
      name: 'Coach Virat Sharma',
      role: 'Head Coach',
      specialty: 'Batting & Strategy',
      icon: '🏏',
    },
    {
      name: 'Coach Jasprit Singh',
      role: 'Bowling Coach',
      specialty: 'Pace & Spin Bowling',
      icon: '⚡',
    },
    {
      name: 'Coach Rohit Verma',
      role: 'Fielding Coach',
      specialty: 'Fielding & Agility',
      icon: '🤸',
    },
    {
      name: 'Dr. Priya Nutrition',
      role: 'Sports Nutritionist',
      specialty: 'Performance Nutrition',
      icon: '🥗',
    },
  ];

  return (
    <main>
      <section className="bg-gradient-to-r from-primary to-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4">About Elite Cricket Academy</h1>
          <p className="text-xl">Building Champions Since 2015</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-4xl font-bold mb-6">Our Mission</h2>
              <p className="text-gray-600 mb-4 text-lg">
                At Elite Cricket Academy, we are committed to developing world-class cricketers through comprehensive training and personalized nutrition guidance.
              </p>
              <p className="text-gray-600 mb-4 text-lg">
                Our academy combines modern coaching techniques with traditional cricket values to create athletes who excel both on and off the field.
              </p>
              <p className="text-gray-600 text-lg">
                We believe that success comes from dedication, proper training, and optimal nutrition. Our holistic approach ensures every student achieves their full potential.
              </p>
            </div>
            <div className="text-6xl text-center">🎯</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <div className="bg-blue-50 rounded-lg p-8 text-center">
              <div className="text-5xl mb-4">🏆</div>
              <h3 className="text-2xl font-bold mb-2">500+</h3>
              <p className="text-gray-600">Students Trained</p>
            </div>
            <div className="bg-red-50 rounded-lg p-8 text-center">
              <div className="text-5xl mb-4">🌟</div>
              <h3 className="text-2xl font-bold mb-2">10+</h3>
              <p className="text-gray-600">Professional Players</p>
            </div>
            <div className="bg-yellow-50 rounded-lg p-8 text-center">
              <div className="text-5xl mb-4">🥇</div>
              <h3 className="text-2xl font-bold mb-2">50+</h3>
              <p className="text-gray-600">Tournament Wins</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Our Expert Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
                <div className="text-5xl text-center py-8 bg-gradient-to-br from-primary to-blue-900 text-white">
                  {member.icon}
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold mb-1">{member.name}</h3>
                  <p className="text-primary font-semibold mb-2">{member.role}</p>
                  <p className="text-sm text-gray-600">{member.specialty}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <div className="text-4xl">✅</div>
              <div>
                <h3 className="text-xl font-bold mb-2">Expert Coaching</h3>
                <p className="text-gray-600">Trained by international cricket professionals with decades of combined experience.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-4xl">✅</div>
              <div>
                <h3 className="text-xl font-bold mb-2">Nutrition Support</h3>
                <p className="text-gray-600">Personalized nutrition plans from certified sports nutritionists.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-4xl">✅</div>
              <div>
                <h3 className="text-xl font-bold mb-2">World-Class Facilities</h3>
                <p className="text-gray-600">Modern practice grounds, gym, and recovery centers.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-4xl">✅</div>
              <div>
                <h3 className="text-xl font-bold mb-2">Career Support</h3>
                <p className="text-gray-600">Assistance with professional opportunities and tournament placements.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
