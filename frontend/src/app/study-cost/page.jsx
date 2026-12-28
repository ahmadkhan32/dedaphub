import StudyToolsPage from '@/components/StudyToolsPage';
import { buildMetadata } from '@/lib/seo';
export const metadata = buildMetadata({title:"Plan your total study budget",description:"Combine published tuition with your own living and other expense estimates. All calculations are indicative and in Malaysian ringgit.",path:'/study-cost'});
export default function Page(){return <StudyToolsPage kind="cost" title={"Plan your total study budget"} description={"Combine published tuition with your own living and other expense estimates. All calculations are indicative and in Malaysian ringgit."}/>;}
