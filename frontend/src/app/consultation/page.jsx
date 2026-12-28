import StudentPage from '@/components/StudentPage';
import {buildMetadata} from '@/lib/seo';
export const metadata=buildMetadata({title:'Request a study consultation',description:'Ask a Dedap Hub counsellor to review your preferences and arrange a consultation.',path:'/consultation'});
export default function Page(){return <StudentPage title="Request a consultation" description="Tell us your qualification, preferred course and budget. Include your preferred day, time zone and contact method in the message. Our team will confirm availability and any service charges before you commit." kind="counselling"/>}
