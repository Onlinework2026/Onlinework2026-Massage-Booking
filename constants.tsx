
import React from 'react';
import { Service, Therapist } from './types';

export const INITIAL_SERVICES: Service[] = [
  { id: 's1', name: 'Swedish Massage', description: 'Relaxing full body massage with long strokes.', duration: 60, price: 80 },
  { id: 's2', name: 'Deep Tissue', description: 'Focuses on realigning deeper layers of muscles.', duration: 90, price: 120 },
  { id: 's3', name: 'Sports Therapy', description: 'Designed for athletes to prevent injuries.', duration: 60, price: 95 },
  { id: 's4', name: 'Aromatherapy', description: 'Massage with essential oils for holistic healing.', duration: 75, price: 110 }
];

export const INITIAL_THERAPISTS: Therapist[] = [
  { id: 't1', name: 'Elena Gilbert', specialties: ['Swedish', 'Aromatherapy'], avatar: 'https://picsum.photos/seed/elena/200' },
  { id: 't2', name: 'Marcus Aurelius', specialties: ['Deep Tissue', 'Sports'], avatar: 'https://picsum.photos/seed/marcus/200' },
  { id: 't3', name: 'Sarah Chen', specialties: ['All'], avatar: 'https://picsum.photos/seed/sarah/200' }
];

export const ADMIN_PASSWORD = 'admin'; // For demo purposes
