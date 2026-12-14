"use client";
import {cloneElement,isValidElement,useEffect,useState} from "react";
import type {ReactElement,ReactNode} from "react";
import {Radar,Sun,Moon,UserRound,Search,Eye,EyeOff,CalendarDays,FileText,CheckCircle2,Activity,Lock,Clock,RefreshCw,Inbox,BriefcaseBusiness,MapPin,X,SlidersHorizontal,Check,Info} from "lucide-react";
import {messages,type Locale} from "../lib/messages";
type J={id:string;run:string;title:string;company:string;url:string;type:string;score:number;salary:string;location:string;description:string;matches:string;gaps:string;seen?:boolean;date?:string;confidence?:string;status?:string};
type R={id:string;date:string;summary:string};
type P=Record<string,string>;
type Q={id:string;jobId:string;status:"pending"|"ready"|"needs_profile";message?:string};
const dateLabel=(s:string,locale:Locale)=>{const d=new Date(s.slice(0,10)+"T12:00:00");return isNaN(d.getTime())?s:d.toLocaleDateString(locale==="en"?"en-US":"es-UY",{day:"numeric",month:"long",year:"numeric"})};
const modes=[["unseen","Sin ver"],["seen","Vistas"],["all","Todas"]] as const;
function translateNode(node:ReactNode,translations:Record<string,string>):ReactNode{
 if(typeof node==="string")return translations[node]??node;
 if(!isValidElement(node))return node;
 const element=node as ReactElement<{children?:ReactNode;"aria-label"?:string;title?:string;placeholder?:string}>;
 const props={...element.props};
 for(const key of ["aria-label","title","placeholder"] as const){const value=props[key];if(value)props[key]=translations[value]??value}
 return cloneElement(element,props,translateNode(element.props.children,translations));
}
export default function Page(){
 const [requests,setRequests]=useState<Q[]>([]),[jobs,setJobs]=useState<J[]>([]),[runs,setRuns]=useState<R[]>([]),[profile,setProfile]=useState<P>({}),[mode,setMode]=useState("unseen"),[type,setType]=useState("all"),[search,setSearch]=useState(""),[view,setView]=useState<"radar"|"history"|"cvs">("radar"),[edit,setEdit]=useState(false),[error,setError]=useState(""),[loading,setLoading]=useState(true),[cv,setCv]=useState<J|null>(null),[resumeLanguage,setResumeLanguage]=useState<"es"|"en">("en"),[theme,setTheme]=useState<"light"|"dark">("light"),[locale,setLocale]=useState<Locale>("en"),[selected,setSelected]=useState<string|null>(null),[time,setTime]=useState(""),[busy,setBusy]=useState(false);
 const t=messages[locale];
 useEffect(()=>{const saved=localStorage.getItem("radar-theme");const next=saved==="dark"||saved==="light"?saved:window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";setTheme(next);document.documentElement.dataset.theme=next;const savedLocale=localStorage.getItem("radar-locale");if(savedLocale==="en"||savedLocale==="es")setLocale(savedLocale);const tick=()=>setTime(new Intl.DateTimeFormat(locale==="en"?"en-US":"es-UY",{hour:"2-digit",minute:"2-digit",timeZone:"America/Montevideo",hourCycle:"h23"}).format(new Date()));tick();const interval=setInterval(tick,30000);return()=>clearInterval(interval)},[locale]);
 useEffect(()=>{document.documentElement.lang=locale},[locale]);
 function setThemeMode(next:"light"|"dark"){setTheme(next);document.documentElement.dataset.theme=next;localStorage.setItem("radar-theme",next)}
 function setInterfaceLanguage(next:Locale){setLocale(next);localStorage.setItem("radar-locale",next)}
 async function load(){setError("");try{const r=await fetch("/api/data");if(!r.ok)throw Error(t.loadError);const d=await r.json();setJobs(d.jobs);setRequests(d.cvRequests||[]);setRuns(d.runs);setProfile(d.profile)}catch(e){setError(String(e))}finally{setLoading(false)}}
 useEffect(()=>{load()},[]);
 async function post(a:unknown){const r=await fetch("/api/data",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(a)});if(!r.ok)throw Error("No se pudo guardar");return r.json()}
 async function request(j:J){setBusy(true);try{const q:Q=await post({action:"request_cv",id:j.id,language:resumeLanguage});setRequests(old=>[...old.filter(x=>x.jobId!==j.id),q]);setCv(null)}catch(e){setError(String(e))}finally{setBusy(false)}}
 async function seen(j:J){setBusy(true);try{await post({action:"seen",id:j.id,seen:!j.seen});setJobs(old=>old.map(x=>x.id===j.id?{...x,seen:!j.seen}:x));if(mode!=="all"&&view!=="cvs")setSelected(null)}catch(e){setError(String(e))}finally{setBusy(false)}}
 const sortedRuns=[...runs].sort((a,b)=>b.date.localeCompare(a.date)||b.id.localeCompare(a.id));
 const unread=jobs.filter(j=>!j.seen).length, reviewed=jobs.length-unread, pending=requests.filter(q=>q.status==="pending").length,ready=requests.filter(q=>q.status==="ready").length;
 const filtered=jobs.filter(j=>(view==="cvs"?requests.some(q=>q.jobId===j.id):mode==="all"||(mode==="seen"?j.seen:!j.seen))&&(type==="all"||j.type===type)&&[j.title,j.company,j.description,j.matches].join(" ").toLowerCase().includes(search.toLowerCase()));
 const ordered=sortedRuns.flatMap(r=>filtered.filter(j=>j.run===r.id).sort((a,b)=>b.score-a.score));
 const active=ordered.find(j=>j.id===selected)||ordered[0];
 const q=active?requests.find(x=>x.jobId===active.id):undefined;
 const top=jobs.length?Math.max(...jobs.map(j=>j.score)):0;
 const translations:Record<string,string>={};
 for(const key of Object.keys(messages.en) as (keyof typeof messages.en)[]){translations[messages.en[key]]=t[key];translations[messages.es[key]]=t[key]}
 translations["No informada"]=t.notSpecified;
 translations["Ubicación no informada"]=t.locationNotSpecified;
 translations["No se pudo guardar"]=t.saveError;
 translations["Radar de compatibilidad"]=t.matchRadar;
 const dots=jobs.filter(j=>!j.seen).sort((a,b)=>b.score-a.score).slice(0,24);
 function changeView(v:"radar"|"history"|"cvs"){setView(v);setMode(v==="history"?"all":"unseen");setType("all");setSearch("");setSelected(null)}
 return translateNode((
  <main className="app-shell">
   <header className="app-header">
    <div className="app-brand"><span className="app-symbol"><Radar size={19} strokeWidth={1.8}/></span><span>Job Radar</span></div>
    <div className="privacy-indicator"><span className="status-dot"/> Radar laboral <span className="header-divider"/><Lock size={13}/> Privado</div>
    <div className="header-actions"><span className="clock-readout">{time||"–:–"} <small>UY</small></span><button className="icon-button" aria-label="Actualizar datos" title="Actualizar datos" onClick={load}><RefreshCw size={17}/></button></div>
   </header>
   {error&&<div role="alert" className="inline-alert"><Info size={17}/><span>{error}</span><button className="icon-button" onClick={()=>setError("")} aria-label="Cerrar error"><X size={16}/></button></div>}
   <div className="app-main">
    <section className="overview" aria-labelledby="page-title">
     <div className="overview-heading">
      <div className="overview-title"><span className="eyebrow">Radar personal</span><h1 id="page-title">{view==="history"?"Historial":view==="cvs"?"Mis CVs":"Oportunidades"}</h1><p>{view==="radar"?`${unread} ${t.unreviewedJobs}`:view==="history"?`${runs.length} ${t.recordedRuns}`:`${ready} ${t.readyResumes}`}</p></div>
      <div className="schedule-note"><span className="schedule-symbol"><Activity size={18}/></span><div><span>Próxima búsqueda</span><strong>Lun–vie · 06:00 UY</strong></div><span className="activity-status"><i/>Activa</span></div>
     </div>
     <div className="overview-strip">
      <div className="overview-tile count-tile"><span className="tile-label">Sin revisar</span><strong className="tile-number">{unread}</strong><span className="tile-foot">oportunidades nuevas</span></div>
      <div className="overview-tile match-tile">
       <div className="match-copy"><span className="tile-label">Mejor compatibilidad</span><strong className="tile-number">{top||"—"}<small>{top?"%":""}</small></strong><span className="tile-foot">entre tus oportunidades</span></div>
       <div className="radar-mini" aria-label="Radar de compatibilidad">
        <svg viewBox="0 0 360 300" role="img" aria-label="Las oportunidades más compatibles están cerca del centro">
         <defs><radialGradient id="radar-wash"><stop stopColor="var(--accent)" stopOpacity=".11"/><stop offset="1" stopColor="var(--accent)" stopOpacity="0"/></radialGradient></defs>
         <ellipse cx="180" cy="155" rx="166" ry="110" fill="url(#radar-wash)"/>
         {[38,72,106,140].map(r=><ellipse key={r} cx="180" cy="155" rx={r} ry={r*.54} fill="none" stroke="var(--radar-line)" strokeWidth="1" opacity=".72"/>)}
         <path d="M180 77V233M36 155H324M73 97L287 213M73 213L287 97" fill="none" stroke="var(--radar-line)" strokeWidth=".8" strokeDasharray="2 7" opacity=".48"/>
         <circle cx="180" cy="155" r="5" fill="var(--accent)"/>
         {dots.map((j,i)=>{const radius=52+(100-Math.max(0,Math.min(100,j.score)))*.98;const angle=i*2.399963+.4;const x=180+Math.cos(angle)*radius,y=155+Math.sin(angle)*radius*.54;const picked=active?.id===j.id;return <g key={j.id} role="button" tabIndex={0} aria-label={j.title+", "+j.score+"%"} onClick={()=>{changeView("radar");setMode("unseen");setSelected(j.id)}} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();changeView("radar");setSelected(j.id)}}} className="radar-target"><circle cx={x} cy={y-21} r="12" fill="transparent"/><circle cx={x} cy={y-21} r={picked?5.5:4} fill={picked?"var(--accent)":"var(--radar-node)"} stroke="var(--surface)" strokeWidth="1.5"/><title>{j.title} · {j.score}%</title></g>})}
        </svg>
       </div>
      </div>
      <button className="overview-tile stat-tile" onClick={()=>{changeView("radar");setMode("seen")}}><span className="tile-label">Vistas</span><strong>{reviewed}</strong><span className="tile-foot">Oportunidades revisadas</span></button>
      <button className="overview-tile stat-tile" onClick={()=>changeView("history")}><span className="tile-label">Ejecuciones</span><strong>{runs.length}</strong><span className="tile-foot">Búsquedas realizadas</span></button>
      <button className="overview-tile stat-tile" onClick={()=>changeView("cvs")}><span className="tile-label">CV listos</span><strong>{ready}</strong><span className="tile-foot">Personalizados</span></button>
     </div>
     <div className="last-run"><Clock size={14}/><span>Última ejecución</span><strong>{sortedRuns[0]?dateLabel(sortedRuns[0].date,locale):"Sin ejecuciones"}</strong></div>
    </section>
    <section className="opportunity-section" aria-label="Explorador de oportunidades">
     <div className="section-head"><div><h2>{view==="history"?"Ejecuciones":view==="cvs"?"Currículums personalizados":"Todas las oportunidades"}</h2><span className="count-badge">{filtered.length}</span></div><div className="section-mode"><SlidersHorizontal size={16}/><select aria-label="Modalidad" value={type} onChange={e=>setType(e.target.value)}><option value="all">Todas las modalidades</option>{["Full-time","Part-time","Freelance","Talent pool"].map(t=><option key={t}>{t}</option>)}</select></div></div>
     <div className="filterbar"><label className="searchbox"><Search size={18}/><input aria-label="Buscar ofertas" placeholder="Cargo, empresa o tecnología" value={search} onChange={e=>setSearch(e.target.value)}/>{search&&<button className="clear-search" onClick={()=>setSearch("")} aria-label="Limpiar búsqueda"><X size={15}/></button>}</label>{view!=="cvs"&&<div className="segmented">{modes.map(([v,l])=><button key={v} className={mode===v?"chosen":""} onClick={()=>{setMode(v);setSelected(null)}}>{l}</button>)}</div>}</div>
     <div className="opportunity-columns">
      <div className="inbox" aria-label="Lista de oportunidades">
       {loading?<div className="empty"><RefreshCw size={23}/><p>Cargando radar…</p></div>:!ordered.length?<div className="empty"><Inbox size={30}/><h3>{view==="cvs"?"Sin solicitudes":"Sin resultados"}</h3><p>{view==="cvs"?"Solicitá un CV desde una oportunidad.":"No hay ofertas para estos filtros."}</p></div>:sortedRuns.map(r=>{const list=ordered.filter(j=>j.run===r.id);if(!list.length)return null;return <section className="run" key={r.id}><div className="run-label"><CalendarDays size={14}/><span>{dateLabel(r.date,locale)}</span><b>{list.length}</b></div>{list.map(j=><button type="button" key={j.id} className={"job-row "+(active?.id===j.id?"selected":"")} onClick={()=>setSelected(j.id)}><div className="job-main"><span className="job-company">{j.company}{j.seen&&<Eye size={13}/>}</span><strong>{j.title}</strong><span className="job-type">{j.type} · {j.status||"Nueva"}</span></div><div className="job-right"><b>{j.score}<small>%</small></b><span className="match-track"><i style={{width:Math.min(100,Math.max(0,j.score))+"%"}}/></span></div></button>)}</section>})}
       {view==="history"&&sortedRuns.filter(r=>!jobs.some(j=>j.run===r.id)).map(r=><div className="empty-run" key={r.id}><CalendarDays size={15}/><b>{dateLabel(r.date,locale)}</b><span>{r.summary||"Sin novedades"}</span></div>)}
      </div>
      <article className="details" aria-label="Detalle de oportunidad">
       {active?<><div className="detail-top"><div className="detail-company"><span className="company-symbol">{active.company.slice(0,1).toUpperCase()}</span><div><b>{active.company}</b><span>{active.type}</span></div></div><div className="detail-score"><b>{active.score}<small>%</small></b><span>Compatibilidad</span></div></div><h2>{active.title}</h2><div className="detail-location"><MapPin size={16}/>{active.location||"Ubicación no informada"}</div><div className="detail-meta"><div><span>Remuneración</span><b>{active.salary||"No informada"}</b></div><div><span>Confianza</span><b>{active.confidence||"No informada"}</b></div><div><span>Publicación</span><b>{active.date||"No informada"}</b></div></div><section className="description"><h3>La oportunidad</h3><p>{active.description}</p></section><section className="assessment"><div><h3><CheckCircle2 size={16}/> Coincidencias</h3><p>{active.matches||"Sin información adicional."}</p></div><div><h3><Info size={16}/> Brechas</h3><p>{active.gaps||"Sin información adicional."}</p></div></section><div className="detail-actions"><a className="primary" href={active.url} target="_blank" rel="noreferrer">Ver oferta</a><button className="secondary" disabled={busy} onClick={()=>seen(active)}>{active.seen?<EyeOff size={16}/>:<Eye size={16}/>} {active.seen?"Marcar sin ver":"Marcar vista"}</button>{q?.status==="ready"?<a className="secondary" href={"/api/cv?id="+encodeURIComponent(q.id)}><FileText size={16}/> Descargar CV</a>:q?.status==="pending"?<button className="secondary" disabled><Clock size={16}/> CV pendiente</button>:<button className="secondary" onClick={()=>setCv(active)}><FileText size={16}/> {q?.status==="needs_profile"?"Reintentar CV":"Solicitar CV"}</button>}</div>{q?.status==="needs_profile"&&<p className="notice">{q.message}</p>}</>:<div className="detail-empty"><BriefcaseBusiness size={32}/><h3>Explorá tus oportunidades</h3><p>Elegí una oferta para ver su evaluación y acciones.</p></div>}
      </article>
     </div>
    </section>
   </div>
   <nav className="dock" aria-label="Navegación principal"><div className="dock-items"><button type="button" className={view==="radar"?"dock-active":""} aria-current={view==="radar"?"page":undefined} onClick={()=>changeView("radar")}><Radar size={21}/><span>Radar</span></button><button type="button" className={view==="history"?"dock-active":""} aria-current={view==="history"?"page":undefined} onClick={()=>changeView("history")}><CalendarDays size={21}/><span>Historial</span></button><button type="button" className={view==="cvs"?"dock-active":""} aria-current={view==="cvs"?"page":undefined} onClick={()=>changeView("cvs")}><span className="dock-icon"><FileText size={21}/>{pending>0&&<i>{pending}</i>}</span><span>CVs</span></button><button type="button" aria-label="Abrir perfil" onClick={()=>setEdit(true)}><UserRound size={21}/><span>Perfil</span></button></div><div className="dock-settings"><div className="dock-language" role="group" aria-label={t.interfaceLanguage}><button type="button" className={locale==="en"?"language-selected":""} aria-label={t.english} aria-pressed={locale==="en"} title={t.english} onClick={()=>setInterfaceLanguage("en")}>EN</button><button type="button" className={locale==="es"?"language-selected":""} aria-label={t.spanish} aria-pressed={locale==="es"} title={t.spanish} onClick={()=>setInterfaceLanguage("es")}>ES</button></div><div className="dock-theme" role="group" aria-label="Tema de apariencia"><button type="button" className={theme==="light"?"theme-selected":""} aria-label="Tema claro" aria-pressed={theme==="light"} title="Tema claro" onClick={()=>setThemeMode("light")}><Sun size={18}/><span>Claro</span></button><button type="button" className={theme==="dark"?"theme-selected":""} aria-label="Tema oscuro" aria-pressed={theme==="dark"} title="Tema oscuro" onClick={()=>setThemeMode("dark")}><Moon size={18}/><span>Oscuro</span></button></div></div></nav>
  {edit&&<div className="overlay" onClick={()=>setEdit(false)}><section className="modal profile-modal" onClick={e=>e.stopPropagation()}><div className="modal-head"><div><span className="kicker">CONFIGURACIÓN</span><h2>Perfil profesional</h2></div><button className="icon-button" aria-label="Cerrar" onClick={()=>setEdit(false)}><X size={23}/></button></div><p>ChatGPT usa estos datos para adaptar tus CVs sin inventar experiencia ni credenciales.</p>{Object.entries({name:t.profileName,contact:t.profileContact,summary:t.profileSummary,skills:t.profileSkills,experience:t.profileExperience,education:t.profileEducation,languages:t.profileLanguages}).map(([k,v])=><label key={k}>{v}<textarea rows={k==="experience"?5:2} value={profile[k]||""} onChange={e=>setProfile({...profile,[k]:e.target.value})}/></label>)}<button className="primary" disabled={busy} onClick={async()=>{setBusy(true);try{await post({action:"profile",profile});setEdit(false)}catch(e){setError(String(e))}finally{setBusy(false)}}}><Check size={19}/> Guardar perfil</button></section></div>}
  {cv&&<div className="overlay" onClick={()=>setCv(null)}><section className="modal" onClick={e=>e.stopPropagation()}><div className="modal-head"><div><span className="kicker">CURRÍCULUM PERSONALIZADO</span><h2>Solicitar CV</h2></div><button className="icon-button" aria-label="Cerrar" onClick={()=>setCv(null)}><X size={23}/></button></div><p><b>{cv.title}</b> · {cv.company}</p><p>ChatGPT adaptará tu CV a esta vacante y lo dejará disponible para descargar. No se enviará a la empresa.</p><label>Idioma<div className="segmented"><button className={resumeLanguage==="en"?"chosen":""} onClick={()=>setResumeLanguage("en")}>Inglés</button><button className={resumeLanguage==="es"?"chosen":""} onClick={()=>setResumeLanguage("es")}>Español</button></div></label><button className="primary" disabled={busy} onClick={()=>request(cv)}><FileText size={19}/> Confirmar solicitud</button></section></div>}
 </main>
 ),translations);
}
