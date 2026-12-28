import Link from 'next/link';
import Tracker from '@/components/Tracker';
import {canSave,portal} from '@/lib/wordpress';
export const metadata={title:'Track your private application reference | DedaHub',robots:{index:false,follow:true}};
export default async function Page(){let {settings}=await portal();return <><section className="banner"><div className="wrap"><h1>Track your application</h1><p>Check the latest status recorded by your education counsellor.</p></div></section><section className="wrap block-space"><div className="panel stack" style={{maxWidth:720}}>{canSave?<Tracker/>:<p>Online status tracking is not connected yet. If you contacted our team on WhatsApp, request an update directly from your counsellor.</p>}<Link href={settings.whatsapp} className="btn-primary">Contact my counsellor</Link></div></section></>}
