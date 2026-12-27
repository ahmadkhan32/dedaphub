import StudyLevelView, { generateStudyLevelMetadata } from '@/components/StudyLevelView';
export const metadata = generateStudyLevelMetadata('bachelor');
export default function Page() { return <StudyLevelView slug="bachelor" />; }
