'use client';
import {useState} from 'react';
const labels={new:'Received',contacted:'Counsellor contacted',shortlisting:'Shortlisting',applied:'Application stage',visa_stage:'Visa stage',closed:'Closed'};
export default function Tracker(){
const [status,setStatus]=useState(''),[busy,setBusy]=useState(false);
async function track(e){e.preventDefault();setBusy(true);setStatus('');try{const reference=new FormData(e.currentTarget).get('reference');const r=await fetch('/api/application-status',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({reference})});const result=await r.json();setStatus(r.ok&&labels[result.status]?labels[result.status]:result.error||'Could not retrieve the status.');}catch{setStatus('Could not retrieve the status.');}finally{setBusy(false)}}
return <form className="tool-form" onSubmit={track}><label>Private reference<input name="reference" required maxLength={36} autoComplete="off" placeholder="Paste the reference from your receipt"/></label><div className="tool-action"><button className="tool-primary" disabled={busy}>{busy?'Checking…':'Check status'}</button></div><p className="tool-note" role="status">{status||'Keep your reference private. This shows only the consultancy workflow status, not an official visa or admission decision.'}</p></form>
}
