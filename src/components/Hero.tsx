const Hero = () => {
  const handleBookSession = () => {
    window.open(import.meta.env.VITE_GOOGLE_FORM_URL, '_blank');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/5699456/pexels-photo-5699456.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-orange-50/95 via-cream-50/90 to-blue-50/95"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-gray-800 mb-6 leading-tight">
          Every Silent Struggle<br />
          <span className="text-orange-500">Deserves to Be Heard</span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-700 mb-4 max-w-3xl mx-auto leading-relaxed">
          Whether you're a student facing academic pressure, a professional battling stress,
          or someone navigating anxiety, trauma, or life transitions—
        </p>

        <p className="text-2xl md:text-3xl font-medium text-gray-800 mb-10">
          You don't have to go through it alone.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={handleBookSession}
            className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Book a Session
          </button>
          <button
            onClick={handleBookSession}
            className="bg-white hover:bg-gray-50 text-gray-800 px-10 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg border-2 border-gray-200"
          >
            Let's Talk When You're Ready
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
