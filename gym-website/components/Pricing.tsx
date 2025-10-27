export default function Pricing() {
  const plans = [
    {
      name: "Basic",
      price: "29",
      period: "month",
      features: [
        "Access to gym equipment",
        "Locker room access",
        "Free fitness assessment",
        "Mobile app access",
      ],
      popular: false,
    },
    {
      name: "Premium",
      price: "59",
      period: "month",
      features: [
        "Everything in Basic",
        "Unlimited group classes",
        "2 personal training sessions/month",
        "Nutrition consultation",
        "Guest passes (2/month)",
      ],
      popular: true,
    },
    {
      name: "Elite",
      price: "99",
      period: "month",
      features: [
        "Everything in Premium",
        "Unlimited personal training",
        "Priority class booking",
        "Spa & sauna access",
        "Customized meal plans",
        "24/7 trainer support",
      ],
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl text-white mb-4">
            MEMBERSHIP <span className="text-primary">PLANS</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Choose the perfect plan that fits your fitness goals and lifestyle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-dark-lighter rounded-lg p-8 border-2 transition-all duration-300 transform hover:-translate-y-2 ${
                plan.popular
                  ? 'border-primary shadow-xl shadow-primary/20 scale-105'
                  : 'border-dark-light hover:border-primary/50'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-bold">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-4">{plan.name}</h3>
                <div className="flex items-baseline justify-center">
                  <span className="text-5xl font-display text-primary">${plan.price}</span>
                  <span className="text-gray-400 ml-2">/{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <svg
                      className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-md font-bold transition-all duration-200 ${
                  plan.popular
                    ? 'bg-primary hover:bg-primary-dark text-white shadow-lg hover:shadow-primary/50'
                    : 'bg-primary/10 hover:bg-primary text-primary hover:text-white'
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-400 mt-12">
          All plans include a 7-day money-back guarantee. No long-term contracts required.
        </p>
      </div>
    </section>
  );
}
