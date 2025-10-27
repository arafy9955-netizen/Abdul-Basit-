'use client';

import { motion } from 'framer-motion';
import { PricingPlan } from '@/types';

export default function Pricing() {
  const plans: PricingPlan[] = [
    {
      id: 1,
      name: 'Basic',
      price: 49,
      duration: 'month',
      features: [
        'Access to gym equipment',
        'Locker room access',
        'Free WiFi',
        'Mobile app access',
      ],
    },
    {
      id: 2,
      name: 'Pro',
      price: 99,
      duration: 'month',
      popular: true,
      features: [
        'Everything in Basic',
        '5 group classes per month',
        'Nutrition consultation',
        'Free guest passes (2/month)',
        'Access to sauna',
      ],
    },
    {
      id: 3,
      name: 'Elite',
      price: 199,
      duration: 'month',
      features: [
        'Everything in Pro',
        'Unlimited group classes',
        'Personal trainer (4 sessions/month)',
        'Customized meal plans',
        'Priority booking',
        'Free merchandise',
      ],
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Membership <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">Plans</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Choose the perfect plan that fits your fitness journey
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative"
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-2 rounded-full text-sm font-bold z-10">
                  MOST POPULAR
                </div>
              )}

              <div
                className={`relative h-full rounded-2xl p-8 ${
                  plan.popular
                    ? 'bg-gradient-to-br from-red-500 to-orange-500'
                    : 'bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700'
                }`}
              >
                <div className={plan.popular ? 'text-white' : 'text-white'}>
                  <h3 className="text-3xl font-bold mb-2">{plan.name}</h3>
                  <div className="mb-6">
                    <span className="text-5xl font-bold">${plan.price}</span>
                    <span className="text-xl">/{plan.duration}</span>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 * idx }}
                        className="flex items-start"
                      >
                        <svg
                          className={`w-6 h-6 mr-3 flex-shrink-0 ${
                            plan.popular ? 'text-white' : 'text-red-500'
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        <span className={plan.popular ? 'text-white' : 'text-gray-300'}>
                          {feature}
                        </span>
                      </motion.li>
                    ))}
                  </ul>

                  <button
                    className={`w-full py-4 rounded-full font-bold text-lg transition-all duration-300 ${
                      plan.popular
                        ? 'bg-white text-red-500 hover:bg-gray-100'
                        : 'bg-gradient-to-r from-red-500 to-orange-500 text-white hover:shadow-lg hover:shadow-red-500/50'
                    }`}
                  >
                    Get Started
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-gray-400">
            All plans include a 7-day money-back guarantee. No contracts, cancel anytime.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
