export const localizedFields = {
  settings: {hero:'Home headline',tagline:'Home introduction',about:'About',motto:'Agency motto',gateway:'Agency positioning',vision:'Vision',signature:'Agency signature',private:'Private trips introduction',contact:'Contact introduction',terms:'Booking terms',privacy:'Privacy policy',payment:'Payment instructions (sent after confirmation)'},
  destinations: {title:'Title',intro:'Introduction'},
  experiences: {title:'Title',intro:'Introduction',location:'Location',duration:'Duration',itinerary:'Timed itinerary',pickup:'Meeting point',map:'Map URL',transport:'Transport',included:'Inclusions',extras:'Extra costs',bring:'What to bring',cancellation:'Cancellation terms'}
};
export type ContentTable = keyof typeof localizedFields;

const seoPages = {
  home:'Home',experiences:'Experiences',private:'Private trips',destinations:'Discover Burundi',
  about:'About',contact:'Contact',packages:'Tours for two',services:'Services',
  terms:'Booking terms',privacy:'Privacy policy'
};

export function seoFields(table:ContentTable):{page:string;name:string;title:string;description:string;image:string}[] {
  if(table==='settings') {
    return Object.entries(seoPages).map(([page,name])=>({
      page,name,title:'seo_'+page+'_title',description:'seo_'+page+'_description',image:'seo_'+page+'_image'
    }));
  }
  return [{page:table,name:'Search engines and sharing',title:'seo_title',description:'seo_description',image:'seo_image'}];
}
