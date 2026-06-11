export default function Testimonials() {
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'Professional Cricketer',
      text: 'Elite Cricket Academy transformed my game completely. The combination of professional coaching and nutrition guidance helped me reach international level.',
      rating: 5,
    },
    {
      name: 'Priya Singh',
      role: 'Cricket Player',
      text: 'The personalized training programs and nutrition plans made a huge difference. I have never felt better on the field!',
      rating: 5,
    },
    {
      name: 'Amit Patel',
      role: 'Cricket Enthusiast',
      text: 'Great coaches, excellent facilities, and incredible support. Highly recommended for anyone serious about cricket.',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-12">Student Testimonials</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">⭐</span>
                ))}
              </div>
              <p className="text-gray-600 mb-4 italic">"{testimonial.text}"</p>
              <div className="border-t pt-4">
                <p className="font-semibold text-primary">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
