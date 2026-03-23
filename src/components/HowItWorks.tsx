import { Calendar, FileText, CheckCircle, Video } from 'lucide-react';

const steps = [
  {
    icon: Calendar,
    title: 'Choose Your Slot',
    description: 'Browse available time slots and pick one that works best for your schedule.',
  },
  {
    icon: FileText,
    title: 'Fill the Form',
    description: 'Complete a simple Google Form with your details and consultation preferences.',
  },
  {
    icon: CheckCircle,
    title: 'Get Confirmation',
    description: 'Receive instant confirmation with session details and preparation guidelines.',
  },
  {
    icon: Video,
    title: 'Attend Your Session',
    description: 'Join your confidential session and take the first step toward positive change.',
  },
];

const HowItWorks = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Getting started is simple. Follow these easy steps to begin your journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full mb-4 shadow-lg">
                    <Icon className="w-10 h-10 text-white" />
                  </div>

                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-orange-300 to-orange-100"></div>
                  )}

                  <div className="bg-orange-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm mx-auto mb-4">
                    {index + 1}
                  </div>

                  <h3 className="text-xl font-bold text-gray-800 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
