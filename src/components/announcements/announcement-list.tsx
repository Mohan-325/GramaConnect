import { announcements } from '@/lib/data';
import AnnouncementCard from './announcement-card';

export default function AnnouncementList() {
  return (
    <div className="space-y-8">
      {announcements.map((announcement) => (
        <AnnouncementCard key={announcement.id} announcement={announcement} />
      ))}
    </div>
  );
}
