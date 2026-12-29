'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import { date, price, status, t, type Departure, type Locale } from '../lib/content';

const Selection = createContext<{selected?:Departure; choose:(id:string)=>void} | null>(null);

export function DepartureSelection({dates,initial,children}:{dates:Departure[];initial?:string;children:ReactNode}) {
  const [id, setId] = useState(initial);
  return <Selection.Provider value={{selected:dates.find(d=>d.id===id),choose:setId}}>{children}</Selection.Provider>;
}

export function useDeparture() {
  return useContext(Selection);
}

export function DepartureSummary({lang,details}:{lang:Locale;details:string}) {
  const trip = useDeparture()?.selected;
  if (!trip) return <p>{t(lang,'Choisissez un départ disponible.','Choose an available departure.')}</p>;
  return <>
    <p className="eyebrow">{status(trip,lang)}</p>
    <h2>{date(trip.starts_at,lang)}</h2>
    <p>{price(trip.price_bif,lang)} {t(lang,'par personne','per person')}{details && ' · '+details}</p>
  </>;
}
