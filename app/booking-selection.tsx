'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import { date, price, status, t, type Copy, type Departure, type Locale } from '../lib/content';

type Selection = {selected?:string; setSelected:(id:string)=>void};
const BookingContext = createContext<Selection | null>(null);

export function BookingSelection({initial,children}:{initial?:string;children:ReactNode}) {
  const [selected,setSelected] = useState(initial);
  return <BookingContext.Provider value={{selected,setSelected}}>{children}</BookingContext.Provider>;
}

export function useBookingSelection() {
  return useContext(BookingContext);
}

export function BookingSummary({lang,dates,content,book,empty}:{lang:Locale;dates:Departure[];content:Copy;book:string;empty:ReactNode}) {
  const selection = useBookingSelection();
  const chosen = dates.find(d=>d.id===selection?.selected) || dates[0];
  const open = dates.some(d=>!d.closed && d.remaining>0);
  return <div className="card-body booking-summary">
    {chosen ? <><p className="eyebrow">{status(chosen,lang)}</p><h2>{date(chosen.starts_at,lang)}</h2>
    <p>{price(chosen.price_bif,lang)} {t(lang,'par personne','per person')} · {[content.location,content.duration].filter(Boolean).join(' · ')}</p>
    {content.included && <p className="multiline">{content.included}</p>}
    {open && <a className="button solid" href="#reserve">{book}</a>}</> : empty}
  </div>;
}

export function DepartureList({lang,dates}:{lang:Locale;dates:Departure[]}) {
  const selection = useBookingSelection();
  return <ul>{dates.map(d=><li key={d.id}>
    <button type="button" className="text-link departure-link" aria-pressed={selection?.selected===d.id} onClick={()=>selection?.setSelected(d.id)}>{date(d.starts_at,lang)}</button>
    {' · '}{price(d.price_bif,lang)} · {status(d,lang)}
  </li>)}</ul>;
}
