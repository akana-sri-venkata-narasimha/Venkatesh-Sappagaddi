import { Heart, GraduationCap, Compass, Brain, Users, ClipboardList } from 'lucide-react';

const services = [
  {
    icon: Heart,
    title: 'Individual Counselling',
    description: 'Personalized one-on-one sessions to help you navigate life challenges, build resilience, and discover your inner strength.',
    image: 'https://images.pexels.com/photos/4101143/pexels-photo-4101143.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    icon: GraduationCap,
    title: 'Student Counselling',
    description: 'Specialized support for students dealing with academic pressure, exam anxiety, peer relationships, and career confusion.',
    image: 'https://images.pexels.com/photos/5212703/pexels-photo-5212703.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    icon: Compass,
    title: 'Career Guidance',
    description: 'Expert guidance to help you make informed career decisions, overcome professional challenges, and achieve your goals.',
    image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    icon: Brain,
    title: 'Stress, Anxiety & Depression Therapy',
    description: 'Evidence-based therapeutic interventions to help you manage overwhelming emotions and regain control of your mental health.',
    image: 'https://images.pexels.com/photos/5699475/pexels-photo-5699475.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    icon: Users,
    title: 'Relationship & Family Counselling',
    description: 'Compassionate support to improve communication, resolve conflicts, and strengthen your most important relationships.',
    image: 'https://images.pexels.com/photos/5699509/pexels-photo-5699509.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    icon: ClipboardList,
    title: 'Psychological Assessment',
    description: 'Comprehensive evaluations to better understand your mental health, personality traits, and cognitive strengths.',
    image: 'https://images.pexels.com/photos/5428836/pexels-photo-5428836.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

const Services = () => {
  const handleBookSlot = () => {
    window.open(import.meta.env.VITE_GOOGLE_FORM_URL, '_blank');
  };

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-orange-50 via-cream-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            How I Can Help You
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Tailored therapeutic services designed to support your unique journey toward healing and growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <div className="bg-white/90 rounded-full p-3">
                      <Icon className="w-6 h-6 text-orange-500" />
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {service.description}
                  </p>
                  <button
                    onClick={handleBookSlot}
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
                  >
                    Book Slot
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
