import { NextResponse } from 'next/server';
import { Trainer } from '@/types';

const trainers: Trainer[] = [
  {
    id: 1,
    name: 'Marcus Steel',
    specialty: 'Strength & Conditioning',
    experience: '12 years experience',
    bio: 'Former Olympic weightlifter with a passion for building champions. Specialized in powerlifting and functional strength training.',
    image: '/trainers/marcus.jpg',
    certifications: [
      'NSCA Certified Strength Coach',
      'Olympic Weightlifting Coach',
      'Sports Nutrition Specialist',
    ],
  },
  {
    id: 2,
    name: 'Sarah Phoenix',
    specialty: 'HIIT & Cardio',
    experience: '8 years experience',
    bio: 'High-energy trainer specializing in metabolic conditioning and fat loss. Known for transformative HIIT programs.',
    image: '/trainers/sarah.jpg',
    certifications: [
      'ACE Certified Personal Trainer',
      'HIIT Specialist',
      'Nutrition Coach Level 2',
    ],
  },
  {
    id: 3,
    name: 'David Chen',
    specialty: 'Bodybuilding & Aesthetics',
    experience: '10 years experience',
    bio: 'Professional bodybuilder and physique coach. Expert in muscle hypertrophy and body composition optimization.',
    image: '/trainers/david.jpg',
    certifications: [
      'ISSA Bodybuilding Specialist',
      'Advanced Nutrition Certification',
      'Posing Coach',
    ],
  },
  {
    id: 4,
    name: 'Emma Rodriguez',
    specialty: 'Yoga & Flexibility',
    experience: '15 years experience',
    bio: 'Certified yoga instructor and mobility specialist. Focuses on mind-body connection and injury prevention.',
    image: '/trainers/emma.jpg',
    certifications: [
      'RYT 500 Yoga Instructor',
      'Mobility Specialist',
      'Meditation Teacher',
    ],
  },
  {
    id: 5,
    name: 'Jake Thunder',
    specialty: 'CrossFit & Functional',
    experience: '9 years experience',
    bio: 'CrossFit Level 3 trainer with expertise in functional movements and athletic performance enhancement.',
    image: '/trainers/jake.jpg',
    certifications: [
      'CrossFit Level 3 Trainer',
      'Gymnastics Coach',
      'Mobility & Movement Specialist',
    ],
  },
  {
    id: 6,
    name: 'Lisa Morgan',
    specialty: 'Rehabilitation & Recovery',
    experience: '14 years experience',
    bio: 'Physical therapist turned trainer. Specializes in post-injury training and corrective exercise programs.',
    image: '/trainers/lisa.jpg',
    certifications: [
      'Licensed Physical Therapist',
      'Corrective Exercise Specialist',
      'Pain-Free Performance Specialist',
    ],
  },
];

export async function GET() {
  return NextResponse.json(trainers);
}
