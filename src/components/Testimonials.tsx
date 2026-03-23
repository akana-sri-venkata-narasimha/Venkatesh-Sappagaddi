import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Priya M.',
    role: 'Engineering Student',
    content: 'I was struggling with exam anxiety and constant pressure. The counselling sessions helped me develop coping strategies that actually work. I feel more confident and in control now.',
    rating: 5,
  },
  {
    name: 'Rahul K.',
    role: 'Software Professional',
    content: 'Work stress was affecting my personal life and health. The therapy sessions gave me practical tools to manage stress and maintain work-life balance. Highly recommend!',
    rating: 5,
  },
  {
    name: 'Ananya S.',
    role: 'Medical Student',
    content: 'Dealing with depression felt overwhelming until I started these sessions. The safe, understanding environment made it easier to open up. I\'m grateful for the support during my darkest times.',
    rating: 5,
  },
  {
    name: 'Vikram P.',
    role: 'Startup Founder',
    content: 'Career guidance sessions helped me navigate a major career transition. The unique blend of psychological insight and entrepreneurial experience was exactly what I needed.',
    rating: 5,
  },
  {
    name: 'Sneha R.',
    role: 'Graduate Student',
    content: 'I was lost and confused about my future. The career counselling helped me identify my strengths and make confident decisions. Best investment in myself!',
    rating: 5,
  },
  {
    name: 'Arjun T.',
    role: 'Working Professional',
    content: 'Relationship issues were taking a toll on my mental health. The counselling helped me communicate better and rebuild trust. Things are so much better now.',
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-cream-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Stories of Healing & Growth
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real experiences from individuals who took the first step toward positive change.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>

              <div className="border-t pt-4">
                <p className="font-semibold text-gray-800">
                  {testimonial.name}
                </p>
                <p className="text-sm text-gray-500">
                  {testimonial.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
