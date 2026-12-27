import StudyLevelView, { generateStudyLevelMetadata } from '@/components/StudyLevelView';
export const metadata = generateStudyLevelMetadata('masters');
export default function Page() { return <StudyLevelView slug="masters" />; }
