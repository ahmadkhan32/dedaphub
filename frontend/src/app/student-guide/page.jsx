import StudyToolsPage from '@/components/StudyToolsPage';
import { buildMetadata } from '@/lib/seo';
export const metadata = buildMetadata({title:"Student guidance in English, Urdu and Roman Urdu",description:"Find the right admission, fee, scholarship or visa information. This guide uses curated answers and links to the portal. A real counsellor can help with individual decisions.",path:'/student-guide'});
export default function Page(){return <StudyToolsPage kind="guide" title={"Student guidance in English, Urdu and Roman Urdu"} description={"Find the right admission, fee, scholarship or visa information. This guide uses curated answers and links to the portal. A real counsellor can help with individual decisions."}/>;}
