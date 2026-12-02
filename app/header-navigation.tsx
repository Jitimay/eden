'use client';

import Link from 'next/link';
import { useState } from 'react';

type NavLink = {href:string;label:string;current:boolean};
type Group = {label:string;links:NavLink[]};

export function DesktopNavigation({label,groups,privateTrip}:{label:string;groups:Group[];privateTrip:NavLink}) {
  const [open,setOpen] = useState<{index:number;pinned:boolean}|null>(null);

  return <nav className="desktop-nav" aria-label={label}>
    {groups.map((group,index)=>{
      const expanded = open?.index === index;
      const panelId = 'header-panel-'+index;
      return <div className="header-group" key={group.label}
        onPointerEnter={event=>{
          if (event.pointerType==='mouse') setOpen(previous=>previous?.index===index ? previous : {index,pinned:false});
        }}
        onPointerLeave={event=>{
          if (event.pointerType==='mouse' && !event.currentTarget.querySelector('.header-panel')?.contains(document.activeElement)) {
            setOpen(previous=>previous?.index===index && !previous.pinned ? null : previous);
          }
        }}
        onBlur={event=>{
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(previous=>previous?.index===index ? null : previous);
        }}
        onKeyDown={event=>{
          if (event.key==='Escape' && expanded) {
            event.preventDefault();
            event.currentTarget.querySelector('button')?.focus();
            setOpen(null);
          }
        }}>
        <button type="button" className="header-trigger" aria-expanded={expanded} aria-controls={panelId}
          onClick={()=>setOpen(previous=>previous?.index===index && previous.pinned ? null : {index,pinned:true})}>
          {group.label}<span className="header-chevron" aria-hidden="true"/>
        </button>
        <div id={panelId} className="header-panel" hidden={!expanded}>
          {group.links.map(link=><Link key={link.href} href={link.href} aria-current={link.current?'page':undefined} onClick={()=>setOpen(null)}>{link.label}</Link>)}
        </div>
      </div>;
    })}
    <Link className="header-private" href={privateTrip.href} aria-current={privateTrip.current?'page':undefined}>{privateTrip.label} <span aria-hidden="true">↗</span></Link>
  </nav>;
}
