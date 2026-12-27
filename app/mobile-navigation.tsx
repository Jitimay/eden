'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';

type NavLink = {href:string;label:string;current:boolean};

export function MobileNavigation({label,groups,privateTrip}:{label:string;groups:{label:string;links:NavLink[]}[];privateTrip:NavLink}) {
  const menu = useRef<HTMLDetailsElement>(null);
  const close = () => { if (menu.current) menu.current.open = false; };

  useEffect(() => {
    const outside = (event:PointerEvent) => {
      if (menu.current?.open && !menu.current.contains(event.target as Node)) menu.current.open = false;
    };
    document.addEventListener('pointerdown',outside);
    return () => document.removeEventListener('pointerdown',outside);
  },[]);

  return <details className="mobile-nav" ref={menu} onKeyDown={event=>{
    if (event.key==='Escape' && menu.current?.open) {
      close();
      menu.current?.querySelector('summary')?.focus();
    }
  }}>
    <summary>Menu</summary>
    <nav aria-label={label}>{[...groups.flatMap(group=>group.links),privateTrip].map(link=>
      <Link key={link.href} href={link.href} aria-current={link.current?'page':undefined} onClick={close}>{link.label}</Link>
    )}</nav>
  </details>;
}
