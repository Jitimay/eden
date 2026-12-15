export const localizedFields = {
  settings: {hero:'Home headline',tagline:'Home introduction',about:'About',motto:'Agency motto',gateway:'Agency positioning',vision:'Vision',signature:'Agency signature',private:'Private trips introduction',contact:'Contact introduction',terms:'Booking terms',privacy:'Privacy policy',payment:'Payment instructions (sent after confirmation)'},
  destinations: {title:'Title',intro:'Introduction'},
  experiences: {title:'Title',intro:'Introduction',location:'Location',duration:'Duration',itinerary:'Timed itinerary',pickup:'Meeting point',map:'Map URL',transport:'Transport',included:'Inclusions',extras:'Extra costs',bring:'What to bring',cancellation:'Cancellation terms'}
};
export type ContentTable = keyof typeof localizedFields;
