'use client';

import { motion } from 'framer-motion';

export default function Services() {
  const services = [
    {
      id: 1,
      title: 'Personal Training',
      description: 'One-on-one customized workout plans with expert trainers tailored to your goals',
      icon: '💪',
    },
    {
      id: 2,
      title: 'Group Classes',
      description: 'High-energy group sessions including HIIT, Yoga, Spinning, and more',
      icon: '👥',
    },
    {
      id: 3,
      title: 'Nutrition Coaching',
      description: 'Personalized meal plans and nutrition guidance for optimal results',
      icon: '🥗',
    },
    {
      id: 4,
      title: 'Strength Training',
      description: 'Build muscle and increase strength with our advanced equipment and programs',
      icon: '🏋️',
    },
    {
      id: 5,
      title: 'Cardio Programs',
      description: 'Improve endurance and burn calories with our cardio training programs',
      icon: '🏃',
    },
    {
      id: 6,
      title: 'Recovery & Wellness',
      description: 'Massage therapy, sauna, and recovery programs to optimize your performance',
      icon: '🧘',
    },
  ];

  return (
    <section id="services" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Our <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Comprehensive fitness solutions designed to help you reach your peak performance
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative group"
            >
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl p-8 h-full hover:border-red-500 transition-all duration-300">
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.6 }}
                  className="text-6xl mb-6"
                >
                  {service.icon}
                </motion.div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-red-500 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {service.description}
                </p>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-orange-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
