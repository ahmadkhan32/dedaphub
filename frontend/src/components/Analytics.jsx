'use client';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';
export default function Analytics({id}) {
 const path=usePathname();
 useEffect(()=>{
   if(!/^G-[A-Z0-9]+$/.test(id)) return;
   // Analytics is optional; default to no tracking until visitor opts in.
   let enabled=false;
   try { enabled=localStorage.getItem('dedap-analytics')==='yes'; } catch {}
   const button=document.querySelector('[data-analytics-consent]');
   function start(){
     if(!window.gtag){
       window.dataLayer=window.dataLayer||[];
       window.gtag=function(){window.dataLayer.push(arguments)};
       const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.append(s);
       window.gtag('js',new Date());window.gtag('config',id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false});
     }
     window['ga-disable-'+id]=false;
     window.gtag('event','page_view',{page_location:location.origin+location.pathname,page_title:document.title});
   }
   function consent(){enabled=!enabled;try {localStorage.setItem('dedap-analytics',enabled?'yes':'no');}catch{} if(enabled)start();else window['ga-disable-'+id]=true;if(button)button.textContent=enabled?'Disable optional website analytics':'Allow optional website analytics';}
   if(enabled)start();if(button){button.hidden=false;button.textContent=enabled?'Disable optional website analytics':'Allow optional website analytics';button.addEventListener('click',consent);}
   function event(e){
     if(!enabled)return;
     const link=e.target.closest('a');
     if(link?.dataset.track==='student_tool')window.gtag('event','student_tool_click',{tool:new URL(link.href).pathname});
     if(link&&link.href.startsWith('https://wa.me/'))window.gtag('event','whatsapp_click');
   }
   function lead(){if(enabled)window.gtag('event','generate_lead');}
   document.addEventListener('click',event);window.addEventListener('dedap:lead',lead);
   return()=>{button?.removeEventListener('click',consent);document.removeEventListener('click',event);window.removeEventListener('dedap:lead',lead)};
 },[id,path]);
 return /^G-[A-Z0-9]+$/.test(id)?<div className="wrap py-3"><button type="button" hidden data-analytics-consent className="text-link">Allow optional website analytics</button></div>:null;
}
