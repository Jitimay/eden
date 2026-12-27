'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { t, type Locale } from '../lib/content';

const photos = {
  office:['Un rendez-vous dans les bureaux d’Eden Global Travels à Bujumbura','A consultation at the Eden Global Travels office in Bujumbura'],
  team:['L’équipe d’Eden Global Travels au bureau de Bujumbura','The Eden Global Travels team at the Bujumbura office'],
  press:['Rencontre avec la presse pour Adventure Brunch Karera au Burundi','Adventure Brunch Karera press event in Burundi'],
  signing:['Signature lors de la campagne Eden de Karera au Burundi','Signing at the Eden Karera campaign event in Burundi'],
  beach:['Le terrain de beach-volley avant le tournoi d’Eden au Burundi','The beach volleyball court before Eden’s tournament in Burundi'],
  athletes:['Les joueurs posent avec les couleurs d’Eden au tournoi de beach-volley','Players with Eden’s colours at the beach volleyball tournament'],
  volleyball:['Un souvenir du tournoi de beach-volley d’Eden au Burundi','A moment at Eden’s beach volleyball tournament in Burundi'],
  award:['Remise d’une distinction en plein air lors d’un événement Eden','An outdoor award presentation at an Eden event']
} as const;

export function Gallery({lang,items,eager=false}:{lang:Locale;items:(keyof typeof photos)[];eager?:boolean}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index,setIndex] = useState(0);
  const [open,setOpen] = useState(false);
  const caption = (i:number) => photos[items[i]][lang==='fr'?0:1];
  const step = (by:number) => setIndex(i=>(i+by+items.length)%items.length);
  return <>
    <div className={'eden-grid count-'+items.length}>
      {items.map((id,i)=><button type="button" key={id} onClick={()=>{setIndex(i); setOpen(true); dialog.current?.showModal()}}>
        <Image src={'/eden/'+id+'.webp'} alt={caption(i)} fill sizes={items.length===1 ? '(max-width: 700px) 94vw, 570px' : items.length===2 ? '(max-width: 650px) 94vw, 590px' : '(max-width: 650px) 94vw, 390px'}
        loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined}/>
        <span aria-hidden="true">⤢</span>
      </button>)}
    </div>
    <dialog ref={dialog} className="eden-view" aria-label={t(lang,'Galerie','Gallery')} onClose={()=>setOpen(false)} onKeyDown={e=>{
      if(e.key==='ArrowRight') step(1);
      if(e.key==='ArrowLeft') step(-1);
    }}>
      <div className="eden-full">{open && <Image fill sizes="100vw" loading="eager" src={'/eden/'+items[index]+'.webp'} alt={caption(index)}/>}</div>
      <div className="eden-controls">
        {items.length>1 && <button onClick={()=>step(-1)} aria-label={t(lang,'Précédente','Previous')}>←</button>}
        <span aria-live="polite">{caption(index)}</span>
        {items.length>1 && <button onClick={()=>step(1)} aria-label={t(lang,'Suivante','Next')}>→</button>}
        <button onClick={()=>dialog.current?.close()} aria-label={t(lang,'Fermer','Close')}>×</button>
      </div>
    </dialog>
  </>;
}
