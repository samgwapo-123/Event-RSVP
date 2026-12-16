import {useEffect,useLayoutEffect,useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '@fontsource/pinyon-script/latin-400.css'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-600.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import {Cover,Music,Flourish} from './Cover'
import {party as e, remaining,validReply,date} from './event'
import './style.css'

gsap.registerPlugin(ScrollTrigger)
function Countdown(){
  const [time,tick]=useState(Date.now)
  useEffect(()=>{
    const id=setInterval(()=>tick(Date.now()),1000)
    return ()=>clearInterval(id)
  },[])
  const values=remaining(time)
  return values.some(Boolean)?<div role="timer" className="clock">{values.map((v,i)=>
    <span key={i}>{String(v).padStart(2,'0')}<small>{['Days','Hours','Minutes','Seconds'][i]}</small></span>)}</div>:<p>The countdown has ended.</p>
}
function Details(){
  return <section className="details" id="details">
    <div><Flourish/><h2>Save the Date</h2>
    <p className="caps">{date({weekday:'long'})}</p>
    <p className="date">{date({dateStyle:'long'})}</p>
    <p>{date({timeStyle:'short'})} Philippine time</p>
    <Countdown/></div>
    <div><h3>{e.venue}</h3><p>{e.address}</p>
      <a className="link" href={'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(e.venue+', '+e.address)} target="_blank" rel="noreferrer">View on Google Maps ↗</a>
      <dl>{e.schedule.map(([time,label])=><div key={time}><dt>{time}</dt><dd>{label}</dd></div>)}</dl>
    </div>
  </section>
}

function Attire(){
  return <section className="attire">
    <div><h2>Attire Guide</h2><p>{e.attire}</p>
    <div className="colors">{Object.entries(e.colors).map(([name,color])=><span key={name}><i style={{background:color}}/>{name}</span>)}</div></div>
    <figure>
      <svg viewBox="0 0 380 280" width="380" aria-hidden="true" stroke="#72695b" strokeWidth="1.1" strokeLinejoin="round">
        <g fill="#c9d9c1"><path d="M63 15L52 20L51 64Q71 91 54 118L9 244Q54 267 105 254L149 241L104 111Q92 85 108 60L105 20L96 15Q80 55 63 15Z"/>
        <path fill="none" d="M53 51L99 86L61 91L101 61M63 97L43 248M76 98L74 259M90 99L117 249M61 87L99 87L99 95L61 95Z"/></g>
        <path fill="#e1d3ec" d="M164 20L148 29L133 63L148 69L154 54L163 94Q117 171 161 260Q193 271 230 257Q196 208 212 140Q218 121 200 94L209 53L216 69L230 62L215 29L197 20Q182 36 164 20Z"/>
        <path fill="none" d="M149 30Q180 70 214 30M158 70Q180 91 204 69M163 94Q195 100 210 122M167 96Q140 164 174 256M187 102Q181 177 208 258"/>
        <path fill="#aea99c" d="M269 115L266 263H292L304 142L317 263H344L339 115Z"/>
        <path fill="#fffdf2" d="M287 15L302 5L319 15L345 34L336 116H267L262 35Z"/>
        <path fill="#bfcee0" d="M290 14L251 31L235 133L253 136L267 66L262 138L292 142L303 122L316 142L346 138L340 66L354 136L372 133L356 31L318 14L303 97Z"/>
        <path fill="none" d="M290 14L275 39L285 42L278 52L303 97L329 52L322 42L332 39L318 14M303 97V122M321 71L336 69M277 146L276 258M330 145L332 258M287 16L303 32L319 16"/>
      </svg>
      <figcaption>A flowing dress, a draped midi or a light blazer</figcaption>
    </figure>
  </section>
}
function Gallery(){
  const dialog=useRef<HTMLDialogElement>(null)
  const [index,set]=useState(0)
  const step=(n:number)=>set(v=>(v+n+e.photos.length)%e.photos.length)
  return <section className="gallery">
    <h2>Portraits</h2>
    <div className="prints">{e.photos.map(([src,alt],i)=><button key={src} onClick={()=>{set(i);dialog.current?.showModal()}}>
      <img loading="lazy" src={'/'+src+'.jpg'} alt={alt}/></button>)}</div>
    <dialog ref={dialog} aria-label="Portrait viewer" onKeyDown={ev=>{
      if(ev.key==='ArrowLeft')step(-1)
      if(ev.key==='ArrowRight')step(1)
    }}>
      <img src={'/'+e.photos[index][0]+'.jpg'} alt={e.photos[index][1]}/>
      <div><button aria-label="Previous portrait" onClick={()=>step(-1)}>←</button>
      <small aria-live="polite">{index+1} / {e.photos.length}</small>
      <button aria-label="Next portrait" onClick={()=>step(1)}>→</button>
      <button aria-label="Close viewer" onClick={()=>dialog.current?.close()}>×</button></div>
    </dialog>
  </section>
}
function Reply(){
  const [name,setName]=useState(''),[answer,choose]=useState('')
  const [error,warn]=useState(false),[done,finish]=useState(false)
  return <section className="reply">
    <h2>Kindly Reply</h2>
    {done?<div role="status"><h3>Thank you, {name.trim()}.</h3>
      <p>{answer==='yes'?'Attending':'Unable to attend'} · Demo only. Nothing was sent.</p>
      <button className="link" onClick={()=>finish(false)}>Edit reply</button></div>:
    <form onSubmit={ev=>{
      ev.preventDefault()
      if(!validReply(name,answer)){warn(true);return}
      warn(false);finish(true)
    }}>
      <label>Your name<input required maxLength={80} autoComplete="name" value={name} onChange={ev=>setName(ev.target.value)}/></label>
      {error&&<p role="alert">Please include a letter in your name.</p>}
      <fieldset><legend>Will you be joining me?</legend>
      {['I’ll be there','I can’t make it'].map((text,i)=>{
        const value=i?'no':'yes'
        return <label key={value}><input required type="radio" name="attendance" checked={answer===value} onChange={()=>choose(value)}/>{text}</label>
      })}</fieldset>
      <button className="submit">Confirm RSVP</button>
      <small>Demo only. Your reply stays on this page.</small>
    </form>}
  </section>
}
function App(){
  const [opened,set]=useState(false)
  useLayoutEffect(()=>{
    window.scrollTo({top:0,behavior:'instant'})
    if(!opened)return
    document.querySelector('main')?.focus({preventScroll:true})
    const media=gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)',()=>{
      gsap.from('.intro img',{scale:1.08,duration:1.8,ease:'power2.out'})
      gsap.from('.intro h1',{opacity:0,y:22,duration:1})
      gsap.from('.prints button',{y:32,rotate:0,stagger:.08,duration:.85,scrollTrigger:{trigger:'.prints',start:'top 94%'}})
    })
    return ()=>media.revert()
  },[opened])
  return <><Music/>{!opened&&<Cover open={()=>set(true)}/>}
    <main aria-label={e.name+'’s debut'} tabIndex={-1} inert={!opened}>
      <section className="intro">
        <div className="portrait"><img src="/portrait.jpg" alt="Shanen Cardines in blush lace among white roses"/></div>
        <div><Flourish/><p className="caps">A tale of eighteen</p>
        <h1>{e.name} <span>{e.surname}</span></h1>
        <p>I’d love to celebrate my {e.age}th birthday with you.</p>
        <a className="link" href="#details">The finer details ↓</a></div>
      </section>
      {opened&&<><Details/><Reply/><Attire/><Gallery/>
      <footer className="garden"><p>Thank you for being part of my story.</p><h2>With love, {e.name}</h2>
      <button className="link" onClick={()=>{history.replaceState(null,'',location.pathname);set(false);requestAnimationFrame(()=>document.querySelector<HTMLButtonElement>('.opener')?.focus())}}>Return to the envelope</button></footer></>}
    </main></>
}
createRoot(document.getElementById('root')!).render(<App/>)
