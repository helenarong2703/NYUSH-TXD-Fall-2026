import { useEffect, useRef, useState, useLayoutEffect } from 'react'
import './edition.css'
import course from './course.json'
import { embeddedFile } from './embedded.js'

const edition = 'Designing Trust for Autonomous Futures'
const prefix = '#projects/fall-2026'
const num = n => String(n).padStart(2,'0')
const src = path => window.__txdMedia?.[path] || import.meta.env.BASE_URL + path
const heroAlt = p => p.heroAlt || altText[p.id] || p.title
const altText = {
  'delivery-grid':'A delivery robot approaches pedestrians on a Shanghai crosswalk in the street simulation.',
  'fred':'Fred shows recent file changes with a separate Roll back action for each one.',
  'agent-court':'Three AI judges hear the two agents’ dispute over an escrow payment.',
  unlearn:'The UNLEARN dashboard showing the learner’s active courses.',
  nezha:'A Mandarin chat with a digital brand ambassador. The user asks for a phone recommendation.',
  aria:'Four screens show wearable readings, live confidence, follow-up questions and warning signs.',
  'see-you-in-shanghai':'Muse compares travel recommendations in Instagram messages and marks the evidence behind each one.',
  'glitch-before-the-protocol.png':'Two independent planners send robots down the same path. Both stop, try again and freeze while a pedestrian waits. Neither company can see the other robot’s plan.',
  'system-diagram.png':'Companies dispatch robots, which register their routes with the city grid. It sees robot data and anonymous crowd levels, sends movement instructions and forwards incidents to a human operator. Only a person can call a technician.',
  'escalation-path.png':'A fallen robot reports an incident. Nearby robots confirm it, the grid blocks the lane, and an operator requests help. A technician checks the robot and the company verifies its return to service.'
}
function Icon({name, size=19}) {
  const shape={
    down:'M12 3v18m-7-7 7 7 7-7', pause:'M7 4h2v16H7zM15 4h2v16h-2z', play:'M6 3v18l14-9z',
    next:'M3 12h17m-7-7 7 7-7 7', back:'M21 12H4m7-7-7 7 7 7', up:'M12 21V3m-7 7 7-7 7 7',
    more:'M4 12h16M12 4v16', less:'M4 12h16', close:'M5 5l14 14M19 5 5 19',
    grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    list:'M3 5h18M3 12h18M3 19h18',
    zoom:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6', link:'M5 19 19 5M5 5h14v14'
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d={shape[name]} /></svg>
}
function Brand({detail}) {
  return <header className="ed-head ed-frame">
    <a href={prefix} aria-label="NYU Shanghai, Design Thinking, Fall 2026 projects">
      <img src={src('edition/nyu.png')} alt="NYU Shanghai"/>
      <span>Design Thinking</span>
    </a>
    {detail ? <a className="ed-return" href={prefix}><Icon name="back"/>All projects</a> :
      <span className="ed-kicker">Fall 2026</span>}
  </header>
}
function Tags({tags}) {
  return <ul className="ed-tags">{tags.map(t=><li key={t}>{t}</li>)}</ul>
}
function Credits({p}) {
  return p.students?.length ? <p className="ed-credit">{p.students.map(n=><span key={n}>{n}</span>)}</p> : null
}
function Course() {
  const [questions,expand]=useState(false)
  return <section className="ed-intro ed-frame" aria-label="About the course">
    <div><h2>What is TXD?</h2><p>{course.TXD}</p>
      <p className="ed-autonomy">{course.autonomy}</p>
    </div>
    <div><h2>What is TXG?</h2><p>{course.TXG}</p>
      <p className="ed-gap">{course.TXG2}</p>
    </div>
    <div><h2>Final Project</h2><p>{course.BRIEF}</p>
      <button className="ed-questions" aria-expanded={questions} aria-controls="ed-prompts" onClick={()=>expand(!questions)}>{questions?'Close questions':'Four guiding questions'} <Icon name={questions?'less':'more'} size={16}/></button>
    </div>
    <ol id="ed-prompts" hidden={!questions}>{course.QUESTIONS.map(([key,t])=><li key={key}><h3>{key}</h3><p>{t}</p></li>)}</ol>
  </section>
}
function Card({p,open,toggle,playing}) {
  const url=prefix+'/'+p.id
  const featured={'aria':[3,5],'agent-court':[1,2],'nezha':[0,2],'unlearn':[0,2],'delivery-grid':[0,1],'see-you-in-shanghai':[1,5],'fred':[0,1]}
  return <article className={'ed-card'+(open?' is-expanded':'')} id={'card-'+p.id} data-project={p.id}>
    <a className="ed-art" href={url} tabIndex="-1" aria-label={p.title} aria-description={p.loopAlt}>
      <img loading={p.order<=3?'eager':'lazy'} width="640" height="360" alt={p.loopAlt} src={src(playing?p.loop:p.still)}/>
    </a>
    <div className="ed-info">
      <div className="ed-title"><h3><a href={url}>{p.title}</a></h3></div>
      <div className="ed-byline">
        <p className="ed-subtitle">{p.subtitle}</p>
        <Credits p={p}/>
      </div>
      <Tags tags={open?p.tags:featured[p.id].map(n=>p.tags[n]).filter(Boolean)}/>
      <p className="ed-excerpt" id={'text-'+p.id}>{open?p.summary:p.excerpt}</p>
      <div className="ed-actions">
        <a className="ed-go" href={url}>View project <Icon name="next"/></a>
        <button aria-expanded={open} aria-controls={'text-'+p.id} onClick={toggle}>{open?'Show less':'Full summary'}<Icon name={open?'less':'more'} size={16}/></button>
      </div>
    </div>
  </article>
}
function Index({projects,visible}) {
  const [view,setView]=useState('grid')
  const [open,setOpen]=useState({})
  const [playing,play]=useState(()=>!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(()=>{
    const pref=window.matchMedia('(prefers-reduced-motion: reduce)')
    const follow=e=>play(!e.matches)
    pref.addEventListener('change',follow)
    return ()=>pref.removeEventListener('change',follow)
  },[])
  return <>
    <section className="ed-cover">
      <div className="ed-frame">
        <img className="ed-signals" src={src('edition/signals.jpg')} alt=""/>
        <h1>Designing <br className="ed-small"/>trust<br className="ed-large"/> for<br className="ed-small"/> autonomous<br/>futures</h1>
        <div className="ed-by ed-kicker">Instructor <span>Helena Rong</span>
          <button onClick={()=>{const t=document.getElementById('ed-projects');t.focus({preventScroll:true});t.scrollIntoView()}}>Projects <Icon name="down" size={14}/></button>
        </div>
      </div>
    </section>
    <Course/>
    <section className="ed-index ed-frame" aria-labelledby="ed-projects">
      <div className="ed-bar">
        <h2 tabIndex="-1" id="ed-projects">Final projects</h2>
        <div role="group" aria-label="Project display">
          <button className="ed-motion" aria-label={playing?'Pause previews':'Play previews'} onClick={()=>play(!playing)}><Icon name={playing?'pause':'play'} size={17}/><span>{playing?'Pause':'Play'} previews</span></button>
          {['grid','list'].map(k=><button key={k} aria-pressed={view===k} aria-label={k==='grid'?'Grid view':'List view'} onClick={()=>setView(k)}><Icon name={k} size={17}/><span>{k}</span></button>)}
        </div>
      </div>
      <div className={'ed-cards ed-'+view}>
        {projects.map(p=><Card key={p.id} p={p} playing={playing&&visible} open={!!open[p.id]} toggle={()=>setOpen({...open,[p.id]:!open[p.id]})}/>)}
      </div>
    </section>
  </>
}
function Zoom({item:initial,close}) {
  const items=initial.items||[initial]
  const [position,select]=useState(()=>Math.max(0,items.findIndex(x=>x.src===initial.src)))
  const item=items[position]
  const step=delta=>{zoom(0);setFit(0);select((position+delta+items.length)%items.length)}
  const dialog=useRef(null)
  const stage=useRef(null)
  const [level,zoom]=useState(0)
  const [fit,setFit]=useState(0)
  useLayoutEffect(()=>{
    const el=dialog.current
    const prev=document.body.style.overflow
    el.showModal()
    document.body.style.overflow='hidden'
    const measure=()=>{
      const box=stage.current, pic=box.firstElementChild
      if(pic.naturalWidth) setFit(Math.min(box.clientWidth,box.clientHeight*pic.naturalWidth/pic.naturalHeight))
    }
    const observer=new ResizeObserver(measure)
    observer.observe(stage.current)
    return ()=>{observer.disconnect(); el.close();document.body.style.overflow=prev}
  },[])
  useLayoutEffect(()=>{
    const el=stage.current
    el.scrollLeft=(el.scrollWidth-el.clientWidth)/2
    el.scrollTop=(el.scrollHeight-el.clientHeight)/2
  },[fit,level])
  return <dialog className="ed-zoom" ref={dialog} onCancel={close} aria-label={item.caption} onKeyDown={e=>{
    if(!level && items.length>1 && ['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault()
      step(e.key==='ArrowLeft'?-1:1)
    }
  }}>
    <div className="ed-zoom-bar">
      <p aria-live="polite">{item.caption}</p>
      {items.length>1&&<div className="ed-browse">
        <button aria-label="Previous diagram" onClick={()=>step(-1)}><Icon name="back"/></button>
        <span>{position+1} / {items.length}</span>
        <button aria-label="Next diagram" onClick={()=>step(1)}><Icon name="next"/></button>
      </div>}
      <button disabled={!level} aria-label="Zoom out" onClick={()=>zoom(level-1)}><Icon name="less"/></button>
      <button className="ed-percent" onClick={()=>zoom(0)} aria-label="Fit to screen">{level?Math.round(100*2**level)+'%':'Fit'}</button>
      <button disabled={level>=3} aria-label="Zoom in" onClick={()=>zoom(level+1)}><Icon name="more"/></button>
      <button aria-label="Close image" onClick={close}><Icon name="close" size={24}/></button>
    </div>
    <div className="ed-zoom-stage" ref={stage} tabIndex="0" role="region" aria-label="Image. Use arrow keys to pan when zoomed.">
      <img key={item.src} src={src(item.src)} alt={item.alt||item.caption} draggable="false" style={{width:fit?fit*2**level:'100%',cursor:level?'zoom-out':'zoom-in'}}
        onClick={()=>zoom(level?0:1)} onLoad={e=>{const box=stage.current,im=e.currentTarget;setFit(Math.min(box.clientWidth,box.clientHeight*im.naturalWidth/im.naturalHeight))}}/>
    </div>
  </dialog>
}
function Figure({item,show}) {
  const alt=item.alt||altText[item.src.split('/').pop()]||item.caption
  return <figure className="ed-figure">
    <button aria-label={'Enlarge '+item.caption} aria-description={alt} onClick={()=>show({...item,alt})}>
      <img loading="lazy" src={src(item.src)} alt={alt}/>
      <span><Icon name="zoom" size={18}/></span>
    </button>
    <figcaption>{item.caption}</figcaption>
  </figure>
}
function Walkthrough({items,show}) {
  const [i,set]=useState(0)
  const n=items.length
  const step=delta=>set((i+n+delta)%n)
  return <div className="ed-walk" onKeyDown={e=>{
    if(['ArrowLeft','ArrowRight'].includes(e.key)) {
      e.preventDefault()
      const j=(i+n+(e.key==='ArrowLeft'?-1:1))%n
      set(j)
      if(e.target.closest('.ed-thumbs'))e.currentTarget.querySelectorAll('.ed-thumbs button')[j].focus()
    }
  }}>
    <div className="ed-stepper">
      <span aria-live="polite" className="ed-kicker">{num(i+1)} / {num(n)}</span>
      <button aria-label="Previous screen" onClick={()=>step(-1)}><Icon name="back"/></button>
      <button aria-label="Next screen" onClick={()=>step(1)}><Icon name="next"/></button>
    </div>
    <Figure item={items[i]} show={show}/>
    <div className="ed-thumbs" role="group" aria-label="Choose walkthrough screen">
      {items.map((m,j)=><button key={m.src} aria-label={m.caption} aria-pressed={i===j} onClick={()=>set(j)}>
        <img loading="lazy" src={src(m.src)} alt=""/>
      </button>)}
    </div>
  </div>
}
function Protocol({data,show}) {
  return <>
    {data.name && <h3>{data.name}</h3>}
    {data.premise && <p>{data.premise}</p>}
    {data.diagrams?.[0] && <Figure item={data.diagrams[0]} show={show}/>}
    {!!data.loop?.length && <ol className="ed-loop">{data.loop.map((s,i)=>{
      const match=s.match(/^([^:]{1,42}):\s*(.+)/)
      return <li key={i}><span aria-hidden="true">{num(i+1)}</span><div>{match&&<h4>{match[1]}</h4>}<p>{match?match[2]:s}</p></div></li>
    })}</ol>}
    {data.rule && <blockquote>{data.rule}</blockquote>}
    {data.enforcement && <p>{data.enforcement}</p>}
    {data.diagrams?.slice(1).map(m=><Figure key={m.src} item={m} show={show}/>)}
  </>
}
function Movie({path,poster,label}) {
  const player=useRef(null)
  useEffect(()=>{
    const el=player.current, bytes=embeddedFile(path)
    const url=bytes?URL.createObjectURL(new Blob([bytes],{type:'video/mp4'})):src(path)
    el.src=url
    return ()=>{el.pause();el.removeAttribute('src');el.load();if(bytes)URL.revokeObjectURL(url)}
  },[path])
  return <video controls playsInline preload="metadata" ref={player} poster={poster} aria-label={label}/>
}
function Snapshot({path}) {
  const [html]=useState(()=>{
    const bytes=embeddedFile(path)
    return bytes ? new TextDecoder().decode(bytes) : null
  })
  return <iframe title="Muse interactive prototype" sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox" referrerPolicy="no-referrer" srcDoc={html??undefined} src={html?undefined:src(path)}/>
}
function Prototype({p,diagrams,show}) {
  const [display,open]=useState(false)
  const frame=useRef(null)
  const vid=p.detail.video
  useEffect(()=>{
    if(!display)return
    const modal=frame.current
    const last=document.body.style.overflow
    document.body.style.overflow='hidden'
    modal.showModal()
    return ()=>{modal.close();document.body.style.overflow=last}
  },[display])
  function jump(){
    const video=document.querySelector('.ed-detail video')
    video.closest('section').scrollIntoView({block:'start'})
    video.focus({preventScroll:true})
  }
  return <div className="ed-resources">
    <div className="ed-links">
      {p.snapshot&&<button onClick={()=>open(true)}>Try Muse <Icon name="zoom" size={16}/></button>}
      {p.links.map(l=><a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer">{l.label}<Icon name="link" size={16}/></a>)}
      {!p.links.length&&p.detail.walkthrough.length>0&&<button onClick={()=>{
        const w=document.querySelector('.ed-walk').closest('section')
        w.scrollIntoView({block:'start'})
        w.focus({preventScroll:true})
      }}>Explore walkthrough <Icon name="down" size={16}/></button>}
      {diagrams.length>0&&<button onClick={()=>show(diagrams[0])}>View diagrams <Icon name="zoom" size={16}/></button>}
      <button onClick={jump}><Icon name="play" size={16}/>Watch demo · {vid.duration}</button>
    </div>
    {p.access&&<p className="ed-access">{p.access}</p>}
    {display&&<dialog className="ed-zoom ed-muse" aria-label="Muse prototype" ref={frame} onCancel={()=>open(false)}>
      <div className="ed-zoom-bar"><p>Muse · See You in Shanghai</p>
        <button aria-label="Close prototype" onClick={()=>open(false)}><Icon name="close" size={24}/></button>
      </div>
      <Snapshot path={p.snapshot}/>
    </dialog>}
  </div>
}
function Detail({p,show:display}) {
  const d=p.detail
  const allFigures=[...d.sections.flatMap(s=>s.figures),...d.protocol.diagrams,...d.more,...d.walkthrough,...d.gallery]
  const diagrams=d.diagrams.map(path=>allFigures.find(m=>m.src===path)).filter(Boolean)
  const show=item=>display(d.diagrams.includes(item.src)?{...item,items:diagrams}:item)
  const sections=d.sections.map(s=>({title:s.heading,short:s.heading.replace(/^The /i,'').split(':')[0],body:<>
    {s.paragraphs?.map((t,i)=><p key={i}>{t}</p>)}
    {s.figures.map(m=><Figure key={m.src} item={m} show={show}/>)}
  </>}))
  if(d.protocol?.name||d.protocol?.premise||d.protocol?.diagrams?.length||d.protocol?.loop?.length)sections.push({title:'The protocol',short:'Protocol',body:<Protocol data={d.protocol} show={show}/>})
  if(d.more?.length)sections.push({title:'More diagrams',short:'Diagrams',body:d.more.map(m=><Figure key={m.src} item={m} show={show}/>)})
  if(d.walkthrough?.length)sections.push({title:'Walkthrough',short:'Walkthrough',body:<Walkthrough items={d.walkthrough} show={show}/>})
  if(d.gallery?.length)sections.push({title:'Process and testing',short:'Process',body:<div className={d.gallery.length===1?"ed-single":"ed-gallery"}>
    {d.gallery.map(m=><Figure key={m.src} item={m} show={show}/>)}
  </div>})
  if(d.video)sections.push({title:'Demo',short:'Demo',body:<>
    <Movie path={d.video.src} poster={src(p.still)} label={p.title+' demo'}/>
    <p className="ed-caption">{p.title} · {d.video.duration} · {d.video.sound?'With sound':'Silent'}</p>
    {d.short&&<>
      <Movie path={d.short} label="Fred short demo"/>
      <p className="ed-caption">The team’s short demo · 0:17 · Silent</p>
    </>}
  </>})
  const [active,setActive]=useState(0)
  const rail=useRef(null)
  useEffect(()=>{
    const all=[...document.querySelectorAll('.ed-section')]
    const update=()=>{
      let j=0
      for(let i=0;i<all.length;i++)if(all[i].getBoundingClientRect().top<window.innerHeight*.32)j=i
      if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-3)j=all.length-1
      setActive(j)
    }
    update()
    window.addEventListener('scroll',update,{passive:true})
    window.addEventListener('resize',update)
    return ()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',update)}
  },[])
  useEffect(()=>{
    const row=rail.current, button=row.children[active]
    if(button && row.scrollWidth>row.clientWidth)row.scrollLeft=button.offsetLeft-row.clientWidth/2+button.offsetWidth/2
  },[active])
  return <article className="ed-frame ed-detail">
    <div className="ed-hero">
      <p className="ed-kicker">Fall 2026 {d.scenario&&<><span>/</span> {d.scenario}</>}</p>
      <h1 tabIndex="-1">{p.title}</h1>
      <p className="ed-tagline">{p.subtitle}</p>
      <Credits p={p}/>
      <Prototype p={p} diagrams={diagrams} show={show}/>
      {d.tagline&&<p className="ed-example">{d.tagline}</p>}
      {p.example&&<p className="ed-example">{p.example}</p>}
      <button className="ed-art" aria-label={'Enlarge '+p.title+' cover image'} aria-description={heroAlt(p)} onClick={()=>show({src:p.hero,caption:p.title,alt:heroAlt(p)})}>
        <img src={src(p.hero)} alt={heroAlt(p)}/>
        <span><Icon name="zoom"/></span>
      </button>
    </div>
    <div className="ed-story">
      <nav ref={rail} aria-label="Project sections">{sections.map((s,i)=>
        <button key={s.title} aria-current={active===i?'location':undefined} onClick={()=>{
          const target=document.getElementById('ed-part-'+i)
          target.focus({preventScroll:true})
          target.scrollIntoView({block:'start'})
        }}><span>{num(i+1)}</span>{s.short}</button>
      )}</nav>
      <div className="ed-copy">
        {sections.map((s,i)=><section key={s.title} className="ed-section" id={'ed-part-'+i} tabIndex="-1" aria-labelledby={'ed-title-'+i}>
          <h2 id={'ed-title-'+i}>{s.title}</h2>
          {s.body}
        </section>)}
        {!!d.grounding?.length && <details className="ed-refs"><summary>References <Icon name="more"/></summary><ul>{d.grounding.map(r=><li key={r}>{r}</li>)}</ul></details>}
        <a className="ed-return" href={prefix}><Icon name="back"/>All projects</a>
      </div>
    </div>
  </article>
}
function currentProject(projects) {
  return projects.find(p=>p.detail && window.location.hash===prefix+'/'+p.id)
}
export default function Edition({projects}) {
  const [project,select]=useState(()=>currentProject(projects))
  const [zoom,show]=useState(null)
  const previous=useRef(null)
  const scroll=useRef(0)
  useLayoutEffect(()=>{
    const oldRestore=window.history.scrollRestoration
    window.history.scrollRestoration='manual'
    const onHash=()=>{
      const next=currentProject(projects)
      if(next){
        const button=document.querySelector('.ed-card a:focus')
        previous.current=button||document.querySelector('#card-'+next.id+' .ed-go')
        scroll.current=window.scrollY
      }
      show(null)
      select(next)
      if(!next && !previous.current)window.scrollTo(0,0)
    }
    window.addEventListener('hashchange',onHash)
    return ()=>{window.removeEventListener('hashchange',onHash);window.history.scrollRestoration=oldRestore}
  },[projects])
  useLayoutEffect(()=>{
    document.title=(project?project.title+' · ':'')+edition+' · Fall 2026'
    if(project){
      window.scrollTo(0,0)
      document.querySelector('.ed-hero h1')?.focus({preventScroll:true})
    }else if(previous.current){
      previous.current.focus({preventScroll:true})
      window.scrollTo(0,scroll.current)
      if(previous.current.getBoundingClientRect().top>innerHeight-44 || previous.current.getBoundingClientRect().bottom<0)previous.current.scrollIntoView({block:'center'})
      previous.current=null
    }else window.scrollTo(0,0)
  },[project])
  return <div className="txd-edition">
    <Brand detail={!!project}/>
    <main>
      <div hidden={!!project}><Index projects={projects} visible={!project}/></div>
      {project&&<Detail key={project.id} p={project} show={show}/>}
    </main>
    <footer className="ed-frame ed-foot">
      <span>NYU Shanghai <span>/</span> Design Thinking <span>/</span> Fall 2026</span>
      <button onClick={()=>{window.scrollTo(0,0);document.querySelector('.ed-head a').focus()}}>Back to top <Icon name="up" size={16}/></button>
    </footer>
    {zoom && <Zoom item={zoom} close={()=>show(null)}/>}
  </div>
}
