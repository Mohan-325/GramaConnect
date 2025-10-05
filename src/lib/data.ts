import { type Announcement } from '@/lib/types';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id);

export const announcements: Announcement[] = [
  {
    id: '1',
    title: 'Urgent: Gram Sabha Meeting on Water Supply',
    content:
      'An emergency Gram Sabha meeting will be held this Sunday at 10 AM at the Panchayat office to discuss the recent water supply disruptions. All villagers are requested to attend.',
    category: 'Emergency',
    imageUrl: getImage('gram-sabha-meeting')?.imageUrl,
    imageHint: getImage('gram-sabha-meeting')?.imageHint,
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    isEmergency: true,
    likes: 12,
    comments: 3,
    shares: 5,
  },
  {
    id: '5',
    title: "Anjali's Birthday Celebration!",
    content:
      "You are all invited to celebrate Anjali's 10th birthday at our home this evening at 6 PM. There will be cake and games for everyone!",
    category: 'Celebration',
    imageUrl: getImage('birthday-celebration')?.imageUrl,
    imageHint: getImage('birthday-celebration')?.imageHint,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    isEmergency: false,
    likes: 55,
    comments: 18,
    shares: 10,
  },
  {
    id: '2',
    title: 'Free Health Check-up Camp',
    content:
      'A free health check-up camp, organized in collaboration with the district hospital, will take place on the 15th of next month at the community hall. Services include blood pressure monitoring, sugar testing, and general consultation.',
    category: 'Event',
    imageUrl: getImage('health-camp')?.imageUrl,
    imageHint: getImage('health-camp')?.imageHint,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    isEmergency: false,
    likes: 45,
    comments: 7,
    shares: 15,
  },
  {
    id: '6',
    title: 'Marriage Announcement: Rahul & Priya',
    content:
      "With great joy, we announce the wedding of our son Rahul to Priya, daughter of Mr. & Mrs. Sharma. The ceremony will be held at the village temple next Friday. Please join us in celebrating their union.",
    category: 'Celebration',
    imageUrl: getImage('marriage-celebration')?.imageUrl,
    imageHint: getImage('marriage-celebration')?.imageHint,
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    isEmergency: false,
    likes: 120,
    comments: 25,
    shares: 30,
  },
  {
    id: '3',
    title: 'Update on New Village Road Construction',
    content:
      'The construction of the new concrete road connecting to the main highway is scheduled to begin from the 20th of this month. Please expect temporary traffic diversions. We appreciate your cooperation.',
    category: 'Information',
    imageUrl: getImage('new-road-construction')?.imageUrl,
    imageHint: getImage('new-road-construction')?.imageHint,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    isEmergency: false,
    likes: 80,
    comments: 12,
    shares: 18,
  },
  {
    id: '7',
    title: 'Ration Distribution for this Month',
    content:
      'The monthly ration distribution will take place tomorrow from 9 AM to 4 PM at the usual distribution center. Please bring your ration cards and a valid ID.',
    category: 'Information',
    imageUrl: getImage('ration-distribution')?.imageUrl,
    imageHint: getImage('ration-distribution')?.imageHint,
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    isEmergency: false,
    likes: 95,
    comments: 10,
    shares: 22,
  },
  {
    id: '4',
    title: 'Seminar on Modern Farming Techniques',
    content:
      'The Agriculture Department is organizing a seminar for all farmers on modern farming techniques and government subsidies. The event will be held on the 25th at the school grounds. Experts will be present to answer your queries.',
    category: 'Event',
    imageUrl: getImage('farming-seminar')?.imageUrl,
    imageHint: getImage('farming-seminar')?.imageHint,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    isEmergency: false,
    likes: 62,
    comments: 9,
    shares: 11,
  },
  {
    id: '8',
    title: 'With Deep Regret: Passing of Shri. Ramesh Patel',
    content: 'It is with a heavy heart that we inform you of the passing of our beloved elder, Shri. Ramesh Patel. He was a pillar of our community. The final rites will be held tomorrow morning at 10 AM.',
    category: 'Obituary',
    imageUrl: getImage('sad-news')?.imageUrl,
    imageHint: getImage('sad-news')?.imageHint,
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    isEmergency: false,
    likes: 210,
    comments: 45,
    shares: 2,
  }
];
