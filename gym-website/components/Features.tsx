export default function Features() {
  const features = [
    {
      title: "State-of-the-Art Equipment",
      description: "Access to the latest fitness technology and premium equipment for optimal training results.",
    },
    {
      title: "Expert Personal Trainers",
      description: "Certified professionals dedicated to helping you achieve your fitness goals safely and effectively.",
    },
    {
      title: "Diverse Class Schedule",
      description: "From yoga to HIIT, find the perfect class that fits your schedule and fitness level.",
    },
    {
      title: "24/7 Access",
      description: "Train on your schedule with round-the-clock gym access for ultimate flexibility.",
    },
    {
      title: "Nutrition Guidance",
      description: "Personalized meal plans and nutritional advice to complement your training program.",
    },
    {
      title: "Community Support",
      description: "Join a motivating community of like-minded individuals on their fitness journey.",
    },
  ];

  return (
    <section id="features" className="py-20 bg-dark-lighter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl text-white mb-4">
            WHY CHOOSE <span className="text-primary">FITZONE</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Everything you need to succeed in your fitness journey, all under one roof.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-dark p-8 rounded-lg border border-dark-light hover:border-primary transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <div className="w-6 h-6 bg-primary rounded"></div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
