import { StickyHeader } from '../components/common/StickyHeader';
import { SkillsGrid } from '../components/sections/SkillsGrid';

export function SkillsPage() {
  return (
    <div>
      <StickyHeader
        title="Skills"
        subtitle="Languages, Frameworks, Databases & Cloud Tooling"
      />
      <SkillsGrid />
    </div>
  );
}
