import StudyLevelView, { generateStudyLevelMetadata } from '@/components/StudyLevelView';
export const metadata = generateStudyLevelMetadata('diploma');
export default function Page() { return <StudyLevelView slug="diploma" />; }
