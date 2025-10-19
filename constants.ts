
import { Project } from './types';

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'EcoFresh E-commerce Platform',
    description: 'A cutting-edge online marketplace for organic and sustainable products. The platform aims to connect local farmers and artisans with environmentally conscious consumers. Features will include a vendor dashboard, subscription boxes, and a community forum.',
    budget: 75000,
    roles: [
      { type: 'Designer', count: 1 },
      { type: 'Developer', count: 2 },
      { type: 'Marketer', count: 1 },
    ],
    revenueSplit: [
      { role: 'Designer', percentage: 25 },
      { role: 'Developer', percentage: 50 },
      { role: 'Marketer', percentage: 25 },
    ],
    team: [
        { id: 'mem-1', name: 'Alice', role: 'Developer' }
    ],
  },
  {
    id: 'proj-2',
    title: 'AI-Powered Fitness Coach App',
    description: 'A mobile application that uses AI to create personalized workout and nutrition plans. It will feature real-time form correction via camera, progress tracking, and integration with wearable devices. The goal is to make personal fitness coaching accessible to everyone.',
    budget: 120000,
    roles: [
      { type: 'Designer', count: 2 },
      { type: 'Developer', count: 3 },
      { type: 'Marketer', count: 2 },
    ],
    revenueSplit: [
      { role: 'Designer', percentage: 30 },
      { role: 'Developer', percentage: 45 },
      { role: 'Marketer', percentage: 25 },
    ],
    team: [
        { id: 'mem-2', name: 'Bob', role: 'Designer' },
        { id: 'mem-3', name: 'Charlie', role: 'Developer' },
        { id: 'mem-4', name: 'Diana', role: 'Marketer' },
    ],
  },
   {
    id: 'proj-3',
    title: 'VR Language Learning Experience',
    description: 'An immersive virtual reality application for learning new languages. Users can practice conversations with AI-powered characters in realistic scenarios, like ordering food in a cafe or navigating a foreign city. The project requires expertise in VR development and instructional design.',
    budget: 200000,
    roles: [
      { type: 'Designer', count: 2 },
      { type: 'Developer', count: 4 },
      { type: 'Marketer', count: 1 },
    ],
    revenueSplit: [
      { role: 'Designer', percentage: 20 },
      { role: 'Developer', percentage: 65 },
      { role: 'Marketer', percentage: 15 },
    ],
    team: [],
  },
];
