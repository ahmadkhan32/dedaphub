import {getSupabaseServiceClient} from '@/lib/supabase';
import {wpBase} from '@/lib/wordpress';
const statuses=['new','contacted','shortlisting','applied','visa_stage','closed'];
const reply=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
export async function POST(request){
  if(!request.headers.get('content-type')?.startsWith('application/json'))return reply({error:'Use a JSON request.'},415);
  try {
    const text=await request.text();
    if(text.length>512)return reply({error:'Invalid reference.'},400);
    const {reference}=JSON.parse(text);
    if(typeof reference!=='string'||!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(reference))return reply({error:'Enter your private reference.'},400);
    let status;
    if(wpBase&&process.env.WORDPRESS_API_TOKEN){
      const r=await fetch(wpBase+'/application-status',{method:'POST',redirect:'error',cache:'no-store',signal:AbortSignal.timeout(8000),headers:{'Content-Type':'application/json','X-DedaHub-Token':process.env.WORDPRESS_API_TOKEN},body:JSON.stringify({reference})});
      if(!r.ok&&r.status!==404) return reply({error:'Tracking is temporarily unavailable.'},503);
      if(r.ok)status=(await r.json()).status;
    }else{
      const db=getSupabaseServiceClient();
      if(!db)return reply({error:'Online tracking is not connected. Please speak to your counsellor.'},503);
      const r=await db.from('enquiries').select('status').eq('id',reference).maybeSingle();
      if(r.error)return reply({error:'Tracking is temporarily unavailable.'},503);
      status=r.data?.status;
    }
    return statuses.includes(status)?reply({status}):reply({error:'No matching reference. Check your receipt or speak to your counsellor.'},404);
  }catch{return reply({error:'Tracking is temporarily unavailable.'},503)}
}
