import { type PlaceHolderImages } from "./placeholder-images";

export type Language = 'en' | 'te';

export type User = {
    name: string;
    role: 'admin' | 'villager';
};

export type AnnouncementCategory = 'Event' | 'Celebration' | 'Information' | 'Obituary' | 'Emergency';

export type Announcement = {
  id: string;
  title: string;
  content: string;
  category: AnnouncementCategory;
  imageUrl?: (typeof PlaceHolderImages)[number]["imageUrl"];
  imageHint?: (typeof PlaceHolderImages)[number]["imageHint"];
  createdAt: string;
  isEmergency: boolean;
  likes?: number;
  comments?: number;
  shares?: number;
};
