import { StickyHeader } from '../components/common/StickyHeader';
import { EducationList } from '../components/sections/EducationList';

export function EducationPage() {
  return (
    <div>
      <StickyHeader
        title="Education"
        subtitle="Academic Timeline · Degrees, Coursework & Achievements"
      />
      <EducationList />
    </div>
  );
}
