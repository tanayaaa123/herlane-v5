import React,{useLayoutEffect,useRef} from 'react';
import gsap from 'gsap'; import {ScrollTrigger} from 'gsap/ScrollTrigger';
import './story.css';

// Each entry is a text block (string) or a pair/single of pictures (array).
export const story=[
`Some things have always belonged to women. The right to feel beautiful is one of them.`,
`For generations, women have expressed themselves in a thousand different ways.
In the way they dress, the details they treasure, the traditions they reinvent and the little rituals that make them feel like themselves.`,
[['portrait','A woman wearing the HERLANE scarf'],['desk','Passport holder on a desk']],
`Times have changed. Fashion has evolved. Generations have rewritten the rules.
Yet, one thing remains unchanged: every woman deserves to feel extraordinary in her own skin.`,
`She is the woman who knows that beauty isn’t a competition. She admires other women without questioning her own worth. She celebrates their achievements, appreciates their individuality and knows that another woman’s light never makes hers any dimmer.`,
`She takes pride in herself. In her choices. In the way she carries herself.
She doesn’t need a special occasion to celebrate being a woman. She doesn’t need permission to indulge in something beautiful. And she certainly doesn’t need a reason to choose herself.`,
[['totes','Two HERLANE totes'],['walk','A woman walking with a HERLANE tote']],
`Because there is a difference between simply owning something beautiful and finding something that feels beautifully, unmistakably you.
That feeling. That little moment in front of the mirror. The smile when everything comes together. The compliment you weren’t expecting. The confidence that stays long after you’ve left the room.`,
`These are the moments worth celebrating.
And these are the moments HerLane is here for.`,
`We believe every woman deserves to discover pieces that make her feel seen, celebrated and a little more in love with herself.
Not just things to wear. But little reminders of the woman she is, the woman she is becoming and everything she deserves along the way.`,
[['street','A woman in the HERLANE trench coat'],['flat','HERLANE scarf, passport holder, pouch and cap']],
`Because life is too short to save beautiful things for another day.
Wear the beautiful dress. Choose the lovely detail. Buy yourself the thing you’ve been admiring. Make an ordinary Tuesday feel like an occasion.`,
`You are not waiting for life to become special.
You are part of what makes it special.`];

const words=t=>t.split(' ').map((w,i)=><React.Fragment key={i}><span className="w">{w}</span> </React.Fragment>);

export default function Story({home}){
  const root=useRef();
  useLayoutEffect(()=>{
    const mm=gsap.matchMedia(root);
    mm.add('(prefers-reduced-motion: no-preference)',()=>{
      gsap.utils.toArray('.say').forEach(el=>gsap.fromTo(el.querySelectorAll('.w'),{opacity:.2},{opacity:1,ease:'none',stagger:.1,
        scrollTrigger:{trigger:el,start:'top 92%',end:'bottom 75%',scrub:.4}}));
      gsap.utils.toArray('.look figure').forEach((el,i)=>gsap.fromTo(el,{clipPath:'inset(45% 18% 0% 18% round 999px 999px 8px 8px)'},
        {clipPath:'inset(0% 0% 0% 0% round 999px 999px 8px 8px)',ease:'none',scrollTrigger:{trigger:el,start:'top 95%',end:'top 45%',scrub:.4}}));
      if(!home)gsap.fromTo('.thread',{scaleX:0},{scaleX:1,ease:'none',scrollTrigger:{trigger:root.current,start:'top top',end:'bottom bottom',scrub:true}});
    });
    const fix=()=>ScrollTrigger.refresh(); document.fonts?.ready.then(fix);
    return ()=>mm.revert();
  },[]);
  return <article className="story" ref={root}>
    <div className="storybg" aria-hidden="true"><img src="/img/story/group.jpg" alt=""/></div>
    {!home&&<i className="thread" aria-hidden="true"/>}
    {story.map((b,i)=>Array.isArray(b)
      ?<div className="look" key={i}>{b.map(([f,alt])=><figure key={f}><img src={`/img/story/${f}.jpg`} alt={alt} onLoad={()=>ScrollTrigger.refresh()}/></figure>)}</div>
      :<div className={`say${i===0?' first':''}${i===story.length-1?' last':''}`} key={i}>{b.split('\n').map((l,j)=>i===0&&!j?<h1 key={j}>{words(l)}</h1>:<p key={j}>{words(l)}</p>)}</div>)}
    <img className="group" src="/img/story/group.jpg" alt="Five women together, one holding a HERLANE tote" onLoad={()=>ScrollTrigger.refresh()}/>
    <div className="say sign"><h2>{words('HERLANE')}</h2><p>{words('For the woman you are. And every version of her you’ll ever become.')}</p></div>
    <a className="shop" href="#lane">Shop the collection</a>
  </article>;
}
