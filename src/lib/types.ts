import { type PlaceHolderImages } from "./placeholder-images";

export type Language = 'en' | 'te';

export type Announcement = {
  id: string;
  title: string;
  content: string;
  imageUrl?: (typeof PlaceHolderImages)[number]["imageUrl"];
  imageHint?: (typeof PlaceHolderImages)[number]["imageHint"];
  createdAt: string;
  isEmergency: boolean;
};
