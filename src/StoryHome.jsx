import React,{useLayoutEffect,useRef} from 'react';
import gsap from 'gsap'; import {ScrollTrigger} from 'gsap/ScrollTrigger';
import './storyhome.css';

// Short homepage story. The screen holds still and the words light up as you scroll.
// The full story lives in Story.jsx. Edit these lines to change the homepage.
const lines=[
  'Some things have always belonged to women. The right to feel beautiful is one of them.',
  'Times have changed. Yet every woman deserves to feel extraordinary in her own skin.',
  'She doesn’t need a special occasion. She doesn’t need permission to choose herself.',
  'Life is too short to save beautiful things for another day.',
  'You are not waiting for life to become special. You are part of what makes it special.'];

export default function StoryHome(){
  const root=useRef();
  useLayoutEffect(()=>{
    const mm=gsap.matchMedia(root);
    mm.add('(prefers-reduced-motion: no-preference)',()=>{
      const says=gsap.utils.toArray('.cred-line');
      gsap.set(says.slice(1),{autoAlpha:0,y:40});
      const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:root.current,
        start:()=>`top ${document.querySelector('header').offsetHeight}px`,end:'bottom bottom',scrub:.5,invalidateOnRefresh:true}});
      says.forEach((el,i)=>{
        const w=el.querySelectorAll('.w');
        if(i)tl.to(el,{autoAlpha:1,y:0,duration:.3});
        tl.fromTo(w,{opacity:.14},{opacity:1,duration:.3,stagger:1.2/w.length}).to({},{duration:.4});
        if(i<says.length-1)tl.to(el,{autoAlpha:0,y:-40,duration:.3});
      });
      tl.fromTo('.cred-bar',{scaleX:0},{scaleX:1,duration:tl.duration()},0);
    });
    return ()=>mm.revert();
  },[]);
  return <section className="cred" ref={root} aria-label="Our story">
    <div className="cred-screen">
      <div className="cred-lines">{lines.map((l,i)=>{
        const H=i?'p':'h1';
        return <div className="cred-line" key={i}>
          <H>{l.split(' ').map((w,j)=><React.Fragment key={j}><span className="w">{w}</span> </React.Fragment>)}</H>
          {i===lines.length-1&&<a href="#story">Read the full story</a>}
        </div>})}</div>
      <i className="cred-bar" aria-hidden="true"/>
    </div>
  </section>;
}
