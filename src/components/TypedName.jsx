import {Fragment} from 'react';
export const TEXT='Hi, I’m Jigyasa Rathi';
export const NAME_AT=TEXT.indexOf('Jigyasa');

// Every letter keeps its space while hidden, so nothing jumps during typing.
export default function TypedName({count,typing,onReplay}){
  let i=0;
  const letter=ch=>{const k=i++;return <span key={k} className={'ch'+(k<count?' on':'')+(typing&&k===count-1?' caret':'')}>{ch}</span>};
  return <h1 aria-label={TEXT}>
    <span aria-hidden="true">{TEXT.split(' ').map((word,w)=>{
      const isName=i+(w?1:0)>=NAME_AT;
      return <Fragment key={word}>{w>0&&letter(' ')}
        <span className={'word'+(isName?' hn':'')} onPointerEnter={isName?e=>e.pointerType==='mouse'&&onReplay():undefined} onClick={isName?onReplay:undefined}>{[...word].map(letter)}</span></Fragment>})}</span>
  </h1>;
}
