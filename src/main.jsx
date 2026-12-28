import React,{useEffect,useLayoutEffect,useRef,useState} from 'react'; import {createRoot} from 'react-dom/client';
import {motion,AnimatePresence,MotionConfig,useMotionValue,useAnimationFrame,useReducedMotion} from 'framer-motion';
import gsap from 'gsap'; import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {ShoppingBag,X,Plus,Minus,Check,ChevronLeft,ChevronRight,Presentation,Scissors,Users} from 'lucide-react';
import Story from './Story.jsx';
import StoryHome from './StoryHome.jsx';
import products from '../server/products.json'; import './style.css';
gsap.registerPlugin(ScrollTrigger);
const money=n=>'₹'+n.toLocaleString('en-IN'), find=id=>products.find(p=>p.id===id);
const moments=[
  {name:'Studio day',text:'Easy layers for making and planning.',Icon:Scissors,pic:'desk',ids:['shirt','passport','scarf'],tint:'#e4dccb'},
  {name:'Investor meeting',text:'Sharp, calm pieces for the big room.',Icon:Presentation,pic:'meeting',ids:['shirt','tote','passport'],tint:'#ead8d2'},
  {name:'Out with my girls',text:'Relaxed colour for a long afternoon.',Icon:Users,pic:'girls',ids:['cap','tote','scarf'],tint:'#e9d3bd'}];

const ROAD='M50 0C95 50 95 100 50 100S5 150 5 200S95 250 95 300S5 350 5 400S95 450 95 500S50 550 50 600';

const Logo=()=><span className="logo"><span className="mono"><img src="/img/h.png" alt=""/><img src="/img/l.png" alt=""/></span><span>HERLANE</span></span>;
const Word=({go=true,delay=0,as:T='h1'})=><T className="brand" aria-label="HERLANE">{[...'HERLANE'].map((c,i)=><span key={i} aria-hidden="true"><motion.span initial={{y:'110%'}} animate={{y:go?'0%':'110%'}} transition={{delay:delay+i*.08,duration:.8,ease:[.22,1,.36,1]}}>{c}</motion.span></span>)}</T>;
function Intro({onDone}){
  useEffect(()=>{const t=setTimeout(onDone,5000); document.body.style.overflow='hidden'; return ()=>{clearTimeout(t); document.body.style.overflow=''}},[]);
  return <motion.div className="intro" onClick={onDone} exit={{y:'-100%'}} transition={{duration:.9,ease:[.76,0,.24,1]}}>
    <img className="back" src="/img/work.jpg" alt=""/>
    <motion.picture initial={{scale:1.25}} animate={{scale:1.02}} transition={{duration:3,ease:[.22,1,.36,1]}}><img src="/img/work.jpg" alt=""/></motion.picture>
    <div className="tint"/><Word as="div" delay={.6}/>
    <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.6}}>One lane. Every version of you.</motion.p>
    <motion.button initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:2}} onClick={onDone}>Enter the lane</motion.button>
  </motion.div>;
}
function Ring(){
  // One angle drives the ring, so dragging and auto-spin can never pull against each other.
  const angle=useMotionValue(0), still=useReducedMotion();
  const drag=useRef(null), dir=useRef(-1), speed=useRef(0), extra=useRef(0);
  useAnimationFrame((_,ms)=>{
    if(drag.current!==null)return;
    const t=Math.min(ms,50)/1000, k=Math.min(1,t*3);
    speed.current+=((still?0:dir.current*12)-speed.current)*k; // 12 degrees a second: one turn in 30s
    const nudge=extra.current*Math.min(1,t*7); extra.current-=nudge;
    angle.set(angle.get()+speed.current*t+nudge);
  });
  const down=e=>{if(e.button)return; drag.current={x:e.clientX,at:e.timeStamp}; speed.current=0; extra.current=0; e.currentTarget.setPointerCapture(e.pointerId)};
  const move=e=>{
    const d=drag.current; if(!d)return;
    const by=(e.clientX-d.x)*.35, t=Math.max(8,e.timeStamp-d.at)/1000;
    if(by){dir.current=Math.sign(by); speed.current=Math.max(-160,Math.min(160,by/t))}
    drag.current={x:e.clientX,at:e.timeStamp}; angle.set(angle.get()+by);
  };
  const up=e=>{const d=drag.current; if(d&&e.timeStamp-d.at>90)speed.current=0; drag.current=null};
  const step=d=>{dir.current=d; extra.current+=d*60};
  return <div className="ringbox">
    <div className="scene" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onLostPointerCapture={up}>
      <motion.div className="ring" style={{rotateY:angle}}>{[1,2,3,4,5,6].map((n,i)=>
        <div className="face" key={n} style={{transform:`rotateY(${i*60}deg) translateZ(var(--r))`}}><img src={`/img/ring/${n}.jpg`} alt="HERLANE pieces" draggable="false"/></div>)}
      </motion.div></div>
    <div className="arrows"><button aria-label="Turn left" onClick={()=>step(-1)}><ChevronLeft/></button><span>Drag to spin</span><button aria-label="Turn right" onClick={()=>step(1)}><ChevronRight/></button></div>
  </div>;
}

function Hero({go}){
  return <section className="opener">
    <img className="opener-fill" src="/img/car.jpg" alt="" aria-hidden="true"/>
    <motion.img className="opener-shot" src="/img/car.jpg" alt="A woman in an open vintage car with a wine HERLANE tote and scarf" initial={{opacity:0,scale:1.06}} animate={go?{opacity:1,scale:1}:{}} transition={{duration:1.8,ease:[.22,1,.36,1]}}/>
  </section>;
}
const scenes=[['car','Weekend drive'],['library','Quiet hours'],['arches','City walk'],['yacht','By the sea'],['street','Commute'],['train','Long way home']];
function App(){
  const [bag,setBag]=useState([]),[open,setOpen]=useState(false),[sizes,setSizes]=useState({});
  const [msg,setMsg]=useState(''),[done,setDone]=useState(null),[busy,setBusy]=useState(false),[m,setM]=useState(0),[intro,setIntro]=useState(location.hash!=='#story');
  const [story,setStory]=useState(location.hash==='#story');
  useEffect(()=>{const h=()=>setStory(location.hash==='#story'); addEventListener('hashchange',h); return ()=>removeEventListener('hashchange',h)},[]);
  useEffect(()=>{if(story){setIntro(false); scrollTo({top:0,behavior:'instant'})}else{const el=location.hash&&document.querySelector(location.hash); el&&el.scrollIntoView()} ScrollTrigger.refresh()},[story]);
  const root=useRef();
  const count=bag.reduce((s,i)=>s+i.qty,0), total=bag.reduce((s,i)=>s+i.qty*i.price,0);
  useLayoutEffect(()=>{
    const mm=gsap.matchMedia(root);
    mm.add('(prefers-reduced-motion: no-preference)',()=>{
      gsap.fromTo('.road',{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',ease:'none',scrollTrigger:{trigger:'.path',start:'top 70%',end:'bottom 80%',scrub:.5}});
      gsap.utils.toArray('.stop').forEach((el,i)=>gsap.from(el,{x:i%2?80:-80,rotate:i%2?7:-7,opacity:0,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 92%',end:'top 55%',scrub:.5}}));
    });
    return ()=>mm.revert();
  },[story]);
  useEffect(()=>{const esc=e=>e.key==='Escape'&&setOpen(false); addEventListener('keydown',esc); return ()=>removeEventListener('keydown',esc)},[]);
  const change=(key,d)=>setBag(b=>b.map(i=>i.key===key?{...i,qty:Math.min(10,i.qty+d)}:i).filter(i=>i.qty>0));
  function add(p){
    const size=p.sizes.length?sizes[p.id]||'M':null,key=p.id+size;
    setBag(b=>b.some(i=>i.key===key)?b.map(i=>i.key===key?{...i,qty:Math.min(10,i.qty+1)}:i):[...b,{...p,key,size,qty:1}]);
    setDone(null); setOpen(true);
  }
  async function order(e){
    e.preventDefault(); setBusy(true); setMsg('');
    try{
      const body={...Object.fromEntries(new FormData(e.target)),items:bag.map(({id,size,qty})=>({id,size,qty}))};
      const r=await fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
      const data=await r.json(); if(!r.ok) throw new Error(data.error);
      setDone(data); setBag([]);
    }catch(err){setMsg(err.message||'Order not sent. Try again.')}
    setBusy(false);
  }

  const look=moments[m];
  const sizePick=p=>p.sizes.length>0&&<select aria-label={`Size for ${p.name}`} value={sizes[p.id]||'M'} onChange={e=>setSizes({...sizes,[p.id]:e.target.value})}>{p.sizes.map(s=><option key={s}>{s}</option>)}</select>;
  return <MotionConfig reducedMotion="user"><div ref={root}>
    <AnimatePresence>{intro&&<Intro onDone={()=>setIntro(false)}/>}</AnimatePresence>
    <header><a href="#top" className="home" aria-label="HERLANE home">HERLANE</a><a href="#story" aria-current={story?'page':undefined}>Story</a><a href="#day">Style a look</a><a href="#lane">Shop</a>
      <button aria-label="Open bag" onClick={()=>setOpen(true)}><ShoppingBag/><motion.b key={count} initial={{scale:1.8}} animate={{scale:1}}>{count}</motion.b></button></header>
    <main id="top">{story?<Story/>:<>
      <Hero go={!intro}/>
      <StoryHome/>
      <motion.section className="spin" initial={{opacity:0,y:80}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:1,ease:[.22,1,.36,1]}}><Ring/></motion.section>
      <section id="day" className="day">
        <motion.div initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}}><h2>Where are you headed?</h2><p>Pick a moment. We’ll pull the pieces together.</p></motion.div>
        <div className="tabs" role="group" aria-label="Occasion">{moments.map(({name,Icon},i)=><button key={name} aria-pressed={i===m} onClick={()=>setM(i)}>
          {i===m&&<motion.i layoutId="pill"/>}<Icon size={18}/><span>{name}</span></button>)}</div>
        <div className="board">
          <div className="daypic"><AnimatePresence initial={false}><motion.img key={look.pic} src={`/img/${look.pic}.jpg`} alt={look.name} initial={{clipPath:'inset(0 0 0 100%)',scale:1.15}} animate={{clipPath:'inset(0 0 0 0%)',scale:1}} exit={{opacity:.99}} transition={{duration:.9,ease:[.76,0,.24,1]}}/></AnimatePresence>
            <AnimatePresence mode="wait"><motion.p key={m} initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0}}>{look.text}</motion.p></AnimatePresence></div>
          <div className="kit"><h3>In this look</h3>
            <AnimatePresence mode="popLayout" initial={false}>{look.ids.map((id,i)=>{const p=find(id);return <motion.div className="item" key={m+id} initial={{opacity:0,x:50}} animate={{opacity:1,x:0}} exit={{opacity:0}} transition={{delay:i*.1}}>
              <img src={`/img/${id}.jpg`} alt={p.name}/><div><strong>{p.name}</strong><span>{money(p.price)}</span></div>{sizePick(p)}
              <button className="one" aria-label={`Add ${p.name}`} onClick={()=>add(p)}><Plus size={18}/></button></motion.div>})}</AnimatePresence>
            <motion.button className="btn" whileHover={{scale:1.03}} whileTap={{scale:.96}} onClick={()=>look.ids.forEach(id=>add(find(id)))}><Plus size={18}/>Add this look, {money(look.ids.reduce((t,id)=>t+find(id).price,0))}</motion.button></div>
        </div></section>
      <section id="lane"><h2>Walk the lane</h2><p>Pre-order only. Pictures show concepts.</p>
        <div className="path"><svg className="road" viewBox="0 0 100 600" preserveAspectRatio="none" aria-hidden="true">
          {[['#7a2e2c',54],['#f9f8f2',2]].map(([c,w])=><path key={c} d="M50 0C95 50 95 100 50 100S5 150 5 200S95 250 95 300S5 350 5 400S95 450 95 500S50 550 50 600" fill="none" stroke={c} strokeWidth={w} strokeDasharray={w<9?'10 10':undefined} vectorEffect="non-scaling-stroke"/>)}</svg>
          {products.map(p=><article className="stop" key={p.id}><img src={`/img/${p.id}.jpg`} alt={p.name}/><h3>{p.name}</h3>
            <div className="buy"><span>{money(p.price)}</span>{sizePick(p)}<button className="btn" onClick={()=>add(p)}><Plus size={16}/>Add</button></div></article>)}
        </div></section>
      <section className="gallery"><h2>Out in your lane</h2><div className="strip" tabIndex={0}>{scenes.map(([f,t],i)=><motion.figure key={f} initial={{opacity:0,y:60}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.02}} transition={{delay:i*.08}}><img src={`/img/${f}.jpg`} alt={t} loading="lazy"/><figcaption>{t}</figcaption></motion.figure>)}</div></section>
    </>}</main>
    <footer><p><Logo/></p><p><a href="#story">Our story</a></p><p>Accessories and everyday workwear.</p><p>Pre-order only. Product pictures are concepts.</p><p className="credit">Made and developed by human</p></footer>
    <AnimatePresence>{open&&<motion.div className="shade" onClick={()=>setOpen(false)} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
      <motion.aside role="dialog" aria-label="Your bag" onClick={e=>e.stopPropagation()} initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}} transition={{type:'spring',damping:28,stiffness:240}}>
        <div className="row"><h2>Your bag</h2><button aria-label="Close bag" onClick={()=>setOpen(false)}><X/></button></div>
        {done?<p><Check/> Pre-order {done.id} received. Total {money(done.total)}.</p>:!bag.length?<p>Your bag is empty. Add a piece from the collection.</p>:<>
          <AnimatePresence>{bag.map(i=><motion.div layout className="row" key={i.key} exit={{opacity:0,x:80}}>
            <img src={`/img/${i.id}.jpg`} alt=""/><div className="grow"><strong>{i.name}</strong><p>{i.size} {money(i.price)}</p></div>
            <button aria-label="Remove one" onClick={()=>change(i.key,-1)}><Minus size={16}/></button>{i.qty}<button aria-label="Add one" onClick={()=>change(i.key,1)}><Plus size={16}/></button></motion.div>)}</AnimatePresence>
          <h3>Total {money(total)}</h3>
          <form onSubmit={order}><input name="name" placeholder="Full name" required/><input name="email" type="email" placeholder="Email" required/><input name="phone" type="tel" placeholder="Phone" required/><textarea name="address" placeholder="Delivery address" required/>
            {msg&&<p role="alert">{msg}</p>}<button className="btn" disabled={busy}>{busy?'Sending':'Place pre-order'}</button></form></>}
      </motion.aside></motion.div>}</AnimatePresence>
  </div></MotionConfig>;
}
createRoot(document.getElementById('root')).render(<App/>);
