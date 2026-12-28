import { COURSES } from '@/data/portalData';
export function plannerData({programmes,universities,fees,scholarships,countries,settings}) {
  return {
    countries: countries.map(({iso,name})=>({iso,name})),
    courses: COURSES.map(({slug,name})=>({slug,name})),
    programmes: programmes.map(p=>{
      const u=universities.find(u=>u.slug===p.universitySlug);
      return {slug:p.slug,name:p.name,level:p.level,course:p.course,type:p.type,durationMonths:p.durationMonths,universityName:p.universityName,city:p.city,
        entry:p.entry||'',english:p.english||'',source:p.url||u?.website||'',intakes:u?.intakes||[],
        awards:(u?.scholarships||[]).map(a=>({name:a.name,source:a.sourceUrl||''})),
        href:'/programmes/'+p.slug,universityHref:'/universities/'+p.universitySlug,
        fees:fees.filter(f=>f.programmeSlug===p.slug).map(({category,min,max,period,currency,academicYear,verifiedAt,sourceUrl})=>({category,min,max,period,currency,academicYear,verifiedAt,sourceUrl}))};
    }),
    whatsapp:settings.whatsapp, links:{contact:'/enquiry',fees:'/fees',visa:'/visa-guidance',intakes:'/intakes',scholarships:'/scholarships',programmes:'/programmes',eligibility:'/eligibility',cost:'/study-cost',compare:'/compare',guide:'/student-guide',tracking:'/track-application'}
  };
}
