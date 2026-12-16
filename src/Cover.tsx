import { useRef, useState } from 'react'
import gsap from 'gsap'
import { party, date } from './event'

export function Flourish(){
  return <svg aria-hidden="true" className="flourish" viewBox="0 0 180 30" fill="none" stroke="currentColor">
    <path d="M0 16Q44 15 61 16C84 17 79 4 72 9C65 14 84 26 90 4C96 26 115 14 108 9C101 4 96 17 119 16Q136 15 180 16M82 18Q90 18 90 27Q90 18 98 18"/>
    <path fill="currentColor" d="M90 4Q74 2 87 12Q83 6 90 4M90 4Q106 2 93 12Q97 6 90 4"/>
  </svg>
}

export function Music(){
  const audio=useRef<AudioContext|null>(null)
  const [playing,set]=useState(false)
  function toggle(){
    if(audio.current){
      void audio.current.close()
      audio.current=null
      set(false)
      return
    }
    const ctx=audio.current=new AudioContext()
    const buffer=ctx.createBuffer(1,ctx.sampleRate*24,ctx.sampleRate)
    const wave=buffer.getChannelData(0)
    // Original, softly struck music box loop. Wrap the decay across the seam.
    const melody=[62,69,78,76,74,69,59,66,74,78,81,78,55,62,71,74,78,76,57,64,73,76,81,85,
      62,69,78,81,86,81,59,66,74,78,83,81,55,62,71,78,76,74,57,64,73,76,69,73]
    melody.forEach((n,i)=>{
      const f=440*2**((n-69)/12)
      for(let j=0;j<ctx.sampleRate*3;j++){
        const t=j/ctx.sampleRate,phase=2*Math.PI*f*t
        wave[(Math.round(i*ctx.sampleRate/2)+j)%wave.length]+=.085*Math.min(1,t*65)*Math.exp(-2.6*t)*(Math.sin(phase)+.18*Math.sin(phase*2.003))
      }
    })
    const source=ctx.createBufferSource()
    source.buffer=buffer
    source.loop=true
    source.connect(ctx.destination)
    source.start()
    set(true)
  }
  return <button className="music" aria-label={playing?'Stop music':'Play music'} aria-pressed={playing} onClick={toggle}>
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M9 6L20 3V16H18.5V6.5L10 9V19H8.5V6Z"/><ellipse cx="6.7" cy="19" rx="3.3" ry="2.3"/><ellipse cx="16.7" cy="16" rx="3.3" ry="2.3"/>
      {!playing&&<path stroke="currentColor" strokeWidth="1.5" d="M3 3L21 21"/>}
    </svg>
  </button>
}

export function Cover({open}:{open:()=>void}){
  const busy=useRef(false)
  function unfold(){
    if(busy.current)return
    busy.current=true
    document.querySelector('.opener')?.classList.add('opening')
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return open()
    gsap.timeline({onComplete:open,defaults:{ease:'power2.inOut'}})
      .to('.heading,.prompt',{opacity:0,y:-15,duration:.42})
      .to('.seal',{scale:1.06,duration:.17,yoyo:true,repeat:1},0)
       .set('.seal',{transformOrigin:'50% 0'},.35)
      .to('.flap,.seal',{rotationX:178,duration:.85},.36)
      .set('.seal',{visibility:'hidden'},.78)
      .set('.flap',{zIndex:0,background:'url(/grain.svg),linear-gradient(#d39c98,#f7cfcc 25%,#f7d5cc)'},.78)
      .to('.letter',{yPercent:-84,duration:.87},.82)
      .to('.envelope',{yPercent:32,duration:.89},.82)
      .to('.cover',{opacity:0,duration:.62},1.55)
  }
  return <section className="cover garden" aria-label="Invitation cover">
    <div className="frame" aria-hidden="true"/>
    <div className="heading">
      <p className="caps">You’re invited to</p>
      <h1>{party.name}’s</h1>
      <p className="subtitle caps">{party.age}th Birthday</p>
    </div>
    <button className="opener" onClick={unfold} aria-label="Open invitation">
      <span className="envelope" aria-hidden="true">
        <span className="letter"><Flourish/>{date({month:'long',day:'numeric',year:'numeric'})}</span>
        <span className="pocket"/><span className="flap"/><span className="seal"/>
        <img className="wing" src="/wing.png" alt=""/>
        <img className="swallow" src="/swallow.png" alt=""/>
      </span>
      <span className="prompt">Tap the seal to open<Flourish/></span>
    </button>
  </section>
}
