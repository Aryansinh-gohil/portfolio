import { StickyHeader } from '../components/common/StickyHeader';
import { ExperienceList } from '../components/sections/ExperienceList';

export function ExperiencePage() {
  return (
    <div>
      <StickyHeader
        title="Experience"
        subtitle="Internships & Engineering Roles"
      />
      <ExperienceList />
    </div>
  );
}
