import StudyToolsPage from '@/components/StudyToolsPage';
import { buildMetadata } from '@/lib/seo';
export const metadata = buildMetadata({title:"Find your study options",description:"Shortlist Malaysian programmes by qualification, study level, subject and tuition budget. Check the published entry conditions before you apply.",path:'/eligibility'});
export default function Page(){return <StudyToolsPage kind="eligibility" title={"Find your study options"} description={"Shortlist Malaysian programmes by qualification, study level, subject and tuition budget. Check the published entry conditions before you apply."}/>;}
