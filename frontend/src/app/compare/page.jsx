import StudyToolsPage from '@/components/StudyToolsPage';
import { buildMetadata } from '@/lib/seo';
export const metadata = buildMetadata({title:"Compare programmes",description:"Compare two or three programmes by fees, duration, academic entry, English requirements, intakes and available awards.",path:'/compare'});
export default function Page(){return <StudyToolsPage kind="compare" title={"Compare programmes"} description={"Compare two or three programmes by fees, duration, academic entry, English requirements, intakes and available awards."}/>;}
