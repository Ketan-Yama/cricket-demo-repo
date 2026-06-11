'use client';

import { useState } from 'react';
import type { Metadata } from "next";

export const metadata = {
  title: "Contact & Enrollment - Elite Cricket Academy",
  description: "Enroll in our cricket training programs today!",
} as Metadata;

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    cricketExperience: '',
    program: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      age: '',
      cricketExperience: '',
      program: '',
      message: '',
    });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <main>
      <section className="bg-gradient-to-r from-secondary to-red-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4">Enroll Today</h1>
          <p className="text-xl">Join Elite Cricket Academy and start your journey to becoming a champion</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="text-center">
              <div className="text-5xl mb-4">📍</div>
              <h3 className="text-xl font-bold mb-2">Location</h3>
              <p className="text-gray-600">123 Cricket Lane<br />Sports City, SC 12345</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">📞</div>
              <h3 className="text-xl font-bold mb-2">Phone</h3>
              <p className="text-gray-600">+1 (555) 123-4567<br />+1 (555) 987-6543</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">📧</div>
              <h3 className="text-xl font-bold mb-2">Email</h3>
              <p className="text-gray-600">info@elitecricketacademy.com<br />enrollment@elitecricketacademy.com</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-6">Quick Enrollment</h2>
              
              {submitted && (
                <div className="bg-green-50 border border-green-400 text-green-700 p-4 rounded-lg mb-6">
                  ✓ Thank you! We'll contact you within 24 hours.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Your name"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Phone *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Age *</label>
                    <input
                      type="number"
                      name="age"
                      value={formData.age}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="18"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Cricket Experience *</label>
                    <select
                      name="cricketExperience"
                      value={formData.cricketExperience}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">Select</option>
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                      <option value="professional">Professional</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Program Interest *</label>
                  <select
                    name="program"
                    value={formData.program}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">Select a program</option>
                    <option value="beginner">Beginner Cricket Fundamentals</option>
                    <option value="intermediate">Intermediate Skill Development</option>
                    <option value="advanced">Advanced Professional Academy</option>
                    <option value="youth">Youth Development Program</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Tell us about your cricket goals..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-secondary text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition text-lg"
                >
                  Enroll Now
                </button>
              </form>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-6">Why Enroll Now?</h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="text-3xl">🎯</div>
                  <div>
                    <h3 className="font-bold mb-1">Personalized Training</h3>
                    <p className="text-gray-600">Get customized training plans based on your goals and skill level.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-3xl">🥗</div>
                  <div>
                    <h3 className="font-bold mb-1">Nutrition Guidance</h3>
                    <p className="text-gray-600">Expert nutritionists create meal plans for optimal performance.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-3xl">🏆</div>
                  <div>
                    <h3 className="font-bold mb-1">Tournament Opportunities</h3>
                    <p className="text-gray-600">Participate in competitions and showcase your skills.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-3xl">👥</div>
                  <div>
                    <h3 className="font-bold mb-1">Community Support</h3>
                    <p className="text-gray-600">Join a network of cricket enthusiasts and professional players.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-3xl">📊</div>
                  <div>
                    <h3 className="font-bold mb-1">Performance Tracking</h3>
                    <p className="text-gray-600">Regular assessments and detailed progress reports.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-3xl">🌟</div>
                  <div>
                    <h3 className="font-bold mb-1">Career Support</h3>
                    <p className="text-gray-600">Guidance for professional opportunities and trials.</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-blue-50 rounded-lg p-6 border-l-4 border-primary">
                <h3 className="font-bold mb-2">Special Offer!</h3>
                <p className="text-gray-700">Enroll this month and get 20% off your first program + Free nutrition consultation!</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
