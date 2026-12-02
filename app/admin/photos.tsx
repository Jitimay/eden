'use client';

import { useState } from 'react';
import type { Photo } from '../../lib/content';

const empty = {src:'',fr:'',en:'',demo:false};

export function PhotoFields({name,initial,label}:{name:string;initial:Photo[];label:string}) {
  const [items,setItems] = useState(() => initial.map((photo,index)=>({id:index,photo})));
  const [nextId,setNextId] = useState(initial.length);
  function change(id:number, values:Partial<Photo>) {
    setItems(items.map(item=>item.id===id ? {...item,photo:{...item.photo,...values}} : item));
  }
  return <fieldset className="photo-fields">
    <legend>{label}</legend>
    <p>Use public, optimized image URLs. Mark stock or generated photos as illustrative.</p>
    <input type="hidden" name={name} value={JSON.stringify(items.map(item=>item.photo))}/>
    {items.map(({id,photo},index)=><fieldset className="photo-fields" key={id}>
      <legend>Photo {index+1}</legend>
      <label>Image URL<input required value={photo.src} onChange={event=>change(id,{src:event.target.value})}/></label>
      <label>French alt text<input required maxLength={240} value={photo.fr} onChange={event=>change(id,{fr:event.target.value})}/></label>
      <label>English alt text<input required maxLength={240} value={photo.en} onChange={event=>change(id,{en:event.target.value})}/></label>
      <label className="check"><input type="checkbox" checked={!!photo.demo} onChange={event=>change(id,{demo:event.target.checked})}/> Illustrative photo</label>
      <button type="button" className="button quiet" onClick={()=>setItems(items.filter(item=>item.id!==id))}>Remove photo {index+1}</button>
    </fieldset>)}
    <button type="button" className="button quiet" disabled={items.length>=30} onClick={()=>{
      setItems([...items,{id:nextId,photo:empty}]);
      setNextId(nextId+1);
    }}>Add photo</button>
  </fieldset>;
}
