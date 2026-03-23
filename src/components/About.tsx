const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Meet Your Therapist
            </h2>

            <h3 className="text-2xl font-semibold text-orange-500 mb-4">
              Venkatesh Sappagaddi
            </h3>

            <div className="space-y-3 mb-6 text-gray-700">
              <p className="flex items-center">
                <span className="font-semibold">Founder & CEO</span> – Electropro India
              </p>
              <p>Global Entrepreneur | Startup Mentor</p>
              <p>Product Developer</p>
              <p>Embedded & Robotics Trainer</p>
              <p className="text-orange-600 font-semibold">Certified Psychologist</p>
            </div>

            <div className="prose prose-lg text-gray-600">
              <p className="leading-relaxed">
                With a unique blend of entrepreneurial experience and psychological expertise,
                I understand the pressures faced by students, professionals, and innovators.
                My approach combines evidence-based therapy with real-world insights to help
                you overcome challenges and unlock your full potential.
              </p>
              <p className="leading-relaxed mt-4">
                Whether you're navigating career decisions, managing stress, or seeking personal
                growth, I'm here to provide a safe, non-judgmental space where healing begins.
              </p>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-300 to-blue-300 rounded-3xl transform rotate-6"></div>
              <img
                src="/venkatesh_sir.jpeg"
                alt="Venkatesh Sappagaddi"
                className="relative rounded-3xl shadow-2xl w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
