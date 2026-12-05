import { StickyHeader } from '../components/common/StickyHeader';
import { HackathonsList } from '../components/sections/HackathonsList';

export function HackathonsPage() {
  return (
    <div>
      <StickyHeader
        title="Hackathons"
        subtitle="Competitions, Prototypes & Achievements"
      />
      <HackathonsList />
    </div>
  );
}
