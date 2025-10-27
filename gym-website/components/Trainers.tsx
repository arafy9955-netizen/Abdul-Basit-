'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Trainer } from '@/types';

export default function Trainers() {
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/trainers')
      .then((res) => res.json())
      .then((data) => {
        setTrainers(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="trainers" className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Meet Our <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">Elite Trainers</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            World-class professionals dedicated to helping you achieve your fitness goals
          </p>
        </motion.div>

        {loading ? (
          <div className="text-center text-white">Loading trainers...</div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {trainers.map((trainer) => (
              <TrainerCard key={trainer.id} trainer={trainer} variants={cardVariants} />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}

function TrainerCard({ trainer, variants }: { trainer: Trainer; variants: any }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      variants={variants}
      className="relative h-[500px] perspective-1000"
      onHoverStart={() => setIsFlipped(true)}
      onHoverEnd={() => setIsFlipped(false)}
    >
      <motion.div
        className="relative w-full h-full"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front of Card */}
        <div
          className="absolute w-full h-full backface-hidden rounded-2xl overflow-hidden"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="relative w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700">
            {/* Trainer Image Placeholder */}
            <div className="h-3/5 bg-gradient-to-br from-red-500/20 to-orange-500/20 flex items-center justify-center">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center text-white text-4xl font-bold">
                {trainer.name.split(' ').map(n => n[0]).join('')}
              </div>
            </div>
            
            <div className="p-6">
              <h3 className="text-2xl font-bold text-white mb-2">{trainer.name}</h3>
              <p className="text-red-500 font-semibold mb-2">{trainer.specialty}</p>
              <p className="text-gray-400 text-sm">{trainer.experience}</p>
            </div>

            {/* Hover Indicator */}
            <div className="absolute bottom-4 right-4 text-gray-500 text-sm">
              Hover for details →
            </div>
          </div>
        </div>

        {/* Back of Card */}
        <div
          className="absolute w-full h-full backface-hidden rounded-2xl overflow-hidden"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <div className="w-full h-full bg-gradient-to-br from-red-500 to-orange-500 p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">{trainer.name}</h3>
              <p className="text-white/90 text-sm mb-4">{trainer.bio}</p>
              
              <div className="mb-4">
                <h4 className="text-white font-semibold mb-2">Certifications:</h4>
                <ul className="space-y-1">
                  {trainer.certifications.map((cert, index) => (
                    <li key={index} className="text-white/80 text-sm flex items-start">
                      <span className="mr-2">✓</span>
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <button className="w-full bg-white text-red-500 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors duration-300">
              Book Session
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
