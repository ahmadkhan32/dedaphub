import StudyLevelView, { generateStudyLevelMetadata } from '@/components/StudyLevelView';
export const metadata = generateStudyLevelMetadata('foundation');
export default function Page() { return <StudyLevelView slug="foundation" />; }
