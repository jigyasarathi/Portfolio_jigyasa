import {useLayoutEffect,useState} from 'react';

// Each main section is its own view, addressed by the URL hash, so Back and shared links work.
export const VIEWS={work:'Projects',skills:'Skills',about:'About Me',experience:'Experience',resume:'Resume',contact:'Contact Me'};
const read=()=>{const h=location.hash.slice(1);return VIEWS[h]?h:'home'};
export function useView(){
  const [view,setView]=useState(read);
  useLayoutEffect(()=>{const on=()=>setView(read());addEventListener('hashchange',on);return()=>removeEventListener('hashchange',on)},[]);
  useLayoutEffect(()=>{
    scrollTo({top:0,behavior:'instant'});
    document.title=(VIEWS[view]?VIEWS[view]+' | ':'')+'Jigyasa “Ginny” Rathi';
  },[view]);
  return view;
}
