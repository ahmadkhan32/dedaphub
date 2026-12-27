import StudyLevelView, { generateStudyLevelMetadata } from '@/components/StudyLevelView';
export const metadata = generateStudyLevelMetadata('phd');
export default function Page() { return <StudyLevelView slug="phd" />; }
