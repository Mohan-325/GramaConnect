import { type Announcement } from '@/lib/types';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id);

export const announcements: Announcement[] = [
  {
    id: '1',
    title: 'Urgent: Gram Sabha Meeting on Water Supply',
    content:
      'An emergency Gram Sabha meeting will be held this Sunday at 10 AM at the Panchayat office to discuss the recent water supply disruptions. All villagers are requested to attend.',
    imageUrl: getImage('gram-sabha-meeting')?.imageUrl,
    imageHint: getImage('gram-sabha-meeting')?.imageHint,
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    isEmergency: true,
  },
  {
    id: '2',
    title: 'Free Health Check-up Camp',
    content:
      'A free health check-up camp, organized in collaboration with the district hospital, will take place on the 15th of next month at the community hall. Services include blood pressure monitoring, sugar testing, and general consultation.',
    imageUrl: getImage('health-camp')?.imageUrl,
    imageHint: getImage('health-camp')?.imageHint,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    isEmergency: false,
  },
  {
    id: '3',
    title: 'Update on New Village Road Construction',
    content:
      'The construction of the new concrete road connecting to the main highway is scheduled to begin from the 20th of this month. Please expect temporary traffic diversions. We appreciate your cooperation.',
    imageUrl: getImage('new-road-construction')?.imageUrl,
    imageHint: getImage('new-road-construction')?.imageHint,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    isEmergency: false,
  },
  {
    id: '4',
    title: 'Seminar on Modern Farming Techniques',
    content:
      'The Agriculture Department is organizing a seminar for all farmers on modern farming techniques and government subsidies. The event will be held on the 25th at the school grounds. Experts will be present to answer your queries.',
    imageUrl: getImage('farming-seminar')?.imageUrl,
    imageHint: getImage('farming-seminar')?.imageHint,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    isEmergency: false,
  },
];
