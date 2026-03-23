const CTA = () => {
  const handleBookSession = () => {
    window.open(import.meta.env.VITE_GOOGLE_FORM_URL, '_blank');
  };

  return (
    <section className="py-20 bg-gradient-to-r from-orange-500 via-orange-600 to-orange-500 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}></div>
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Take the First Step Today
        </h2>

        <p className="text-xl md:text-2xl text-white/95 mb-8 leading-relaxed">
          Your journey to better mental health starts with a single conversation.
          Book your confidential consultation now.
        </p>

        <button
          onClick={handleBookSession}
          className="bg-white text-orange-600 hover:bg-gray-50 px-12 py-4 rounded-full text-lg font-bold transition-all duration-300 transform hover:scale-105 shadow-2xl"
        >
          Book Your Session Now
        </button>

        <p className="text-white/90 mt-6 text-sm">
          100% Confidential • Professional • Compassionate
        </p>
      </div>
    </section>
  );
};

export default CTA;
