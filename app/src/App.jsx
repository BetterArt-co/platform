import { useState, useMemo } from "react";

const T = {
  bg:"#faede4", surface:"#fff8f3", surfaceOff:"#f5dece",
  border:"#e8c9b0", ink:"#270202", inkMid:"#542d00",
  inkLight:"#9a6040", gold:"#e1a135", goldSoft:"#e1a13520",
  orange:"#db6923", orangeSoft:"#db692312", cream:"#faede4",
};

const Icon = ({ n, s=15, c=T.inkLight }) => {
  const paths = {
    home:"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10",
    users:"M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M23 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75",
    folder:"M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z",
    shield:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
    dollar:"M12 1v22 M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
    music:"M9 18V5l12-2v13 M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M18 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    building:"M3 21h18 M5 21V7l8-4v18 M19 21V11l-6-4",
    settings:"M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z",
    eye:"M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
    search:"M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0",
    chevronDown:"M6 9l6 6 6-6",
    chevronUp:"M18 15l-6-6-6 6",
    arrowRight:"M5 12h14 M12 5l7 7-7 7",
    arrowLeft:"M19 12H5 M12 19l-7-7 7-7",
    bell:"M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9 M13.73 21a2 2 0 0 1-3.46 0",
    star:"M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1-1L12 2z",
    download:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4 M7 10l5 5 5-5 M12 15V3",
    x:"M18 6L6 18 M6 6l12 12",
    check:"M20 6L9 17l-5-5",
    play:"M5 3l14 9-14 9V3z",
    plus:"M12 5v14 M5 12h14",
    alert:"M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z M12 9v4 M12 17h.01",
    camera:"M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
    film:"M2 2h20v20H2z M7 2v20 M17 2v20 M2 12h20 M2 7h5 M2 17h5 M17 7h5 M17 17h5",
    mic:"M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z M19 10v2a7 7 0 0 1-14 0v-2 M12 19v4 M8 23h8",
  };
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      {paths[n]?.split(" M").map((d,i)=><path key={i} d={i===0?d:"M"+d}/>)}
    </svg>
  );
};

const Tag = ({ children, variant="default" }) => {
  const v = {
    default:{bg:T.surfaceOff,c:T.inkMid,border:T.border},
    gold:{bg:T.goldSoft,c:"#542d00",border:T.gold+"60"},
    orange:{bg:T.orangeSoft,c:"#270202",border:T.orange+"50"},
    brown:{bg:"#542d0018",c:"#542d00",border:"#542d0040"},
    ink:{bg:T.ink,c:T.cream,border:T.ink},
    red:{bg:"#c0392b12",c:"#c0392b",border:"#c0392b40"},
  }[variant]||{};
  return <span style={{display:"inline-flex",alignItems:"center",padding:"2px 8px",borderRadius:3,fontSize:10,fontWeight:700,letterSpacing:"0.8px",textTransform:"uppercase",background:v.bg,color:v.c,border:`1px solid ${v.border}`}}>{children}</span>;
};

const HR = ({my=0}) => <div style={{height:1,background:T.border,margin:`${my}px 0`}}/>;

const Btn = ({ children, onClick, variant="default", small=false }) => {
  const styles = {
    default:{bg:T.surfaceOff,c:T.inkMid,border:`1px solid ${T.border}`},
    primary:{bg:T.ink,c:T.cream,border:`1px solid ${T.ink}`},
    orange:{bg:T.orange,c:"#fff",border:`1px solid ${T.orange}`},
    gold:{bg:T.gold,c:T.ink,border:`1px solid ${T.gold}`},
    ghost:{bg:"transparent",c:T.orange,border:`1px solid ${T.orange}`},
    danger:{bg:"transparent",c:"#c0392b",border:"1px solid #c0392b40"},
  }[variant]||{};
  return (
    <button onClick={onClick} style={{display:"inline-flex",alignItems:"center",gap:6,padding:small?"4px 10px":"7px 14px",borderRadius:4,fontSize:small?10:12,fontWeight:700,letterSpacing:"0.5px",cursor:"pointer",fontFamily:"'Georgia',serif",background:styles.bg,color:styles.c,border:styles.border,transition:"opacity 0.15s"}}
      onMouseEnter={e=>e.currentTarget.style.opacity="0.8"}
      onMouseLeave={e=>e.currentTarget.style.opacity="1"}>
      {children}
    </button>
  );
};

// ── Modal ──
const Modal = ({ open, onClose, title, children, footer }) => {
  if (!open) return null;
  return (
    <div onClick={e=>{if(e.target===e.currentTarget)onClose();}} style={{position:"fixed",inset:0,background:"rgba(39,2,2,0.6)",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
      <div style={{background:T.surface,border:`1px solid ${T.border}`,borderRadius:8,width:"100%",maxWidth:560,maxHeight:"85vh",overflowY:"auto",boxShadow:"0 24px 60px rgba(39,2,2,0.3)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"20px 24px 16px",borderBottom:`1px solid ${T.border}`}}>
          <div style={{fontSize:20,fontFamily:"'Georgia',serif",color:T.ink}}>{title}</div>
          <button onClick={onClose} style={{background:"none",border:"none",cursor:"pointer",color:T.inkLight,display:"flex"}}><Icon n="x" s={16} c={T.inkLight}/></button>
        </div>
        <div style={{padding:"20px 24px"}}>{children}</div>
        {footer&&<div style={{padding:"14px 24px",borderTop:`1px solid ${T.border}`,display:"flex",justifyContent:"flex-end",gap:8}}>{footer}</div>}
      </div>
    </div>
  );
};

// ── Toast ──
const Toast = ({ msg, onClose }) => {
  if (!msg) return null;
  return (
    <div style={{position:"fixed",bottom:24,right:24,background:T.ink,color:T.cream,padding:"12px 18px",borderRadius:6,fontSize:12,fontFamily:"'Georgia',serif",display:"flex",alignItems:"center",gap:10,zIndex:2000,boxShadow:"0 8px 24px rgba(0,0,0,0.3)",border:`1px solid ${T.gold}`}}>
      <span style={{color:T.gold}}>✓</span>{msg}
      <button onClick={onClose} style={{background:"none",border:"none",cursor:"pointer",color:T.cream,marginLeft:6}}><Icon n="x" s={11} c={T.cream}/></button>
    </div>
  );
};

// ── 20 Members ──
const members = [
  {id:1,name:"Soso",number:"001",type:"Content Creator",platform:"Instagram",platform2:"TikTok",works:38,reuses:14,earningsRaw:3200,status:"Active",manager:"Annastashia",joined:"Jan 2025",initial:"SO",tags:["Lifestyle","Social"]},
  {id:2,name:"Emmanuel Afriyie",number:"002",type:"Drummer & Content Creator",platform:"YouTube",platform2:"Instagram",works:27,reuses:9,earningsRaw:2450,status:"Active",manager:"Annastashia",joined:"Feb 2025",initial:"EA",tags:["Music","Drums","Content"]},
  {id:3,name:"Kevin Schenker",number:"003",type:"Film Maker",platform:"Vimeo",platform2:"YouTube",works:19,reuses:6,earningsRaw:4800,status:"Active",manager:"Remi B.",joined:"Jan 2025",initial:"KS",tags:["Film","Cinema","Narrative"]},
  {id:4,name:"Angel Ammar",number:"004",type:"Film Producer",platform:"Vimeo",platform2:"LinkedIn",works:12,reuses:4,earningsRaw:6200,status:"Active",manager:"Annastashia",joined:"Mar 2025",initial:"AA",tags:["Production","Film","Executive"]},
  {id:5,name:"Jeremy Kisuama",number:"005",type:"Photographer",platform:"Instagram",platform2:"Behance",works:54,reuses:21,earningsRaw:2800,status:"Active",manager:"Sofie K.",joined:"Feb 2025",initial:"JK",tags:["Photography","Portrait","Street"]},
  {id:6,name:"Cold Captures",number:"006",type:"Photographer",platform:"Instagram",platform2:"Vsco",works:61,reuses:28,earningsRaw:3100,status:"Active",manager:"Sofie K.",joined:"Jan 2025",initial:"CC",tags:["Photography","Cold","Moody"]},
  {id:7,name:"Layla Hassan",number:"007",type:"Visual Artist",platform:"Instagram",platform2:"Behance",works:33,reuses:11,earningsRaw:2200,status:"Active",manager:"Remi B.",joined:"Apr 2025",initial:"LH",tags:["Visual Art","Digital","Illustration"]},
  {id:8,name:"Daan Vermeer",number:"008",type:"Videographer",platform:"YouTube",platform2:"Vimeo",works:24,reuses:8,earningsRaw:3600,status:"Onboarding",manager:"David L.",joined:"Jun 2025",initial:"DV",tags:["Video","Events","Corporate"]},
  {id:9,name:"Priya Nair",number:"009",type:"Animator",platform:"YouTube",platform2:"Instagram",works:17,reuses:5,earningsRaw:2900,status:"Active",manager:"Remi B.",joined:"Mar 2025",initial:"PN",tags:["Animation","Motion","2D"]},
  {id:10,name:"Omar Khalil",number:"010",type:"DJ & Music Producer",platform:"Spotify",platform2:"SoundCloud",works:42,reuses:18,earningsRaw:3800,status:"Active",manager:"Annastashia",joined:"Feb 2025",initial:"OK",tags:["Music","DJ","Production"]},
  {id:11,name:"Sofia Reyes",number:"011",type:"Content Creator",platform:"TikTok",platform2:"Instagram",works:71,reuses:30,earningsRaw:2600,status:"Active",manager:"Sofie K.",joined:"Jan 2025",initial:"SR",tags:["Lifestyle","Fashion","Social"]},
  {id:12,name:"Bram de Vries",number:"012",type:"Photographer",platform:"Behance",platform2:"Instagram",works:29,reuses:7,earningsRaw:1900,status:"Monitoring",manager:"David L.",joined:"May 2025",initial:"BV",tags:["Photography","Architecture","Urban"]},
  {id:13,name:"Nadia El-Amin",number:"013",type:"Podcaster & Creator",platform:"Spotify",platform2:"YouTube",works:22,reuses:3,earningsRaw:1600,status:"Active",manager:"Remi B.",joined:"Apr 2025",initial:"NE",tags:["Podcast","Talk","Culture"]},
  {id:14,name:"Felix Boateng",number:"014",type:"Clipmaker",platform:"YouTube",platform2:"TikTok",works:48,reuses:22,earningsRaw:2100,status:"Active",manager:"David L.",joined:"Feb 2025",initial:"FB",tags:["Clips","Edit","Short Form"]},
  {id:15,name:"Yasmin Osei",number:"015",type:"Content Creator",platform:"Instagram",platform2:"TikTok",works:55,reuses:19,earningsRaw:2700,status:"Active",manager:"Annastashia",joined:"Mar 2025",initial:"YO",tags:["Fashion","Beauty","Lifestyle"]},
  {id:16,name:"Lars Bakker",number:"016",type:"Videographer",platform:"Vimeo",platform2:"YouTube",works:21,reuses:6,earningsRaw:3300,status:"Onboarding",manager:"Sofie K.",joined:"Jun 2025",initial:"LB",tags:["Video","Documentary","Travel"]},
  {id:17,name:"Amara Diallo",number:"017",type:"Visual Artist",platform:"Behance",platform2:"Instagram",works:15,reuses:4,earningsRaw:1800,status:"Active",manager:"Remi B.",joined:"May 2025",initial:"AD",tags:["Art","Illustration","Cultural"]},
  {id:18,name:"Kenji Nakamura",number:"018",type:"Photographer",platform:"Instagram",platform2:"Flickr",works:44,reuses:16,earningsRaw:2400,status:"Active",manager:"David L.",joined:"Jan 2025",initial:"KN",tags:["Photography","Street","Urban"]},
  {id:19,name:"Fatima Zahra",number:"019",type:"Film Director",platform:"Vimeo",platform2:"YouTube",works:11,reuses:3,earningsRaw:5100,status:"Monitoring",manager:"Annastashia",joined:"Apr 2025",initial:"FZ",tags:["Film","Direction","Short Film"]},
  {id:20,name:"Robin Smit",number:"020",type:"Illustrator",platform:"Dribbble",platform2:"Behance",works:36,reuses:10,earningsRaw:2000,status:"Active",manager:"Sofie K.",joined:"Feb 2025",initial:"RS",tags:["Illustration","Design","Brand"]},
];

const managers = ["Annastashia","Remi B.","Sofie K.","David L."];
const onboardingSteps = [
  {label:"Contract signed & gift package",done:true,day:"Day 1"},
  {label:"Welcome package sent",done:true,day:"Day 2"},
  {label:"Onboarding call completed",done:true,day:"Day 4"},
  {label:"Catalogue intake received",done:true,day:"Week 2"},
  {label:"Legal quick scan",done:false,day:"Week 3"},
  {label:"Monitoring activated",done:false,day:"Week 4"},
  {label:"First report sent",done:false,day:"Month 2"},
];

const works_data = [
  {title:"Late Night Sessions Vol.1",member:"Emmanuel Afriyie",platform:"YouTube",reuse:4,rights:"Full"},
  {title:"Amsterdam Rooftops",member:"Jeremy Kisuama",platform:"Instagram",reuse:7,rights:"Full"},
  {title:"Frost — Winter Series",member:"Cold Captures",platform:"Instagram",reuse:9,rights:"Full"},
  {title:"The Last Train",member:"Kevin Schenker",platform:"Vimeo",reuse:3,rights:"Full"},
  {title:"Neon & Concrete",member:"Cold Captures",platform:"Instagram",reuse:6,rights:"Partial"},
  {title:"Untitled 04",member:"Soso",platform:"TikTok",reuse:5,rights:"Full"},
  {title:"Portraits of the City",member:"Jeremy Kisuama",platform:"Behance",reuse:8,rights:"Full"},
  {title:"Momentum — Brand Film",member:"Angel Ammar",platform:"Vimeo",reuse:2,rights:"Full"},
  {title:"Everyday People",member:"Soso",platform:"Instagram",reuse:3,rights:"Partial"},
  {title:"Pulse",member:"Omar Khalil",platform:"Spotify",reuse:11,rights:"Full"},
];

const collectionCases = [
  {member:"Cold Captures",work:"Frost — Winter Series",party:"MediaBrand NL",amount:"€340",status:"Collected"},
  {member:"Jeremy Kisuama",work:"Amsterdam Rooftops",party:"FashionWeek Promo",amount:"€280",status:"In Progress"},
  {member:"Emmanuel Afriyie",work:"Late Night Sessions Vol.1",party:"Spotify NL",amount:"€420",status:"Claimed"},
  {member:"Kevin Schenker",work:"The Last Train",party:"NPO Film",amount:"€1.200",status:"In Progress"},
  {member:"Soso",work:"Untitled 04",party:"Brand NL",amount:"€180",status:"Collected"},
];

const navItems = [
  {id:"dashboard",label:"Dashboard",icon:"home"},
  {id:"members",label:"Members",icon:"users"},
  {id:"catalogue",label:"Catalogue",icon:"folder"},
  {id:"legal",label:"Legal",icon:"shield"},
  {id:"collection",label:"Collections",icon:"dollar"},
  {id:"tour",label:"Tour",icon:"music"},
  {id:"firm",label:"Firm",icon:"building"},
];

// ── Right Panel ──
function RightPanel({setNav,toast}) {
  const total=members.reduce((s,m)=>s+m.earningsRaw,0);
  const active=members.filter(m=>m.status==="Active").length;
  const reuses=members.reduce((s,m)=>s+m.reuses,0);
  const works=members.reduce((s,m)=>s+m.works,0);
  return (
    <div style={{width:230,flexShrink:0,background:T.ink,height:"100%",overflowY:"auto",display:"flex",flexDirection:"column"}}>
      <div style={{padding:"20px 16px",borderBottom:"1px solid rgba(255,255,255,0.07)"}}>
        <div style={{fontSize:9,fontWeight:700,letterSpacing:"2.5px",textTransform:"uppercase",color:"rgba(255,255,255,0.3)",marginBottom:14}}>Platform · 2025</div>
        {[
          {label:"Active Members",value:active,color:"#faede4"},
          {label:"Total Works",value:works,color:"#faede4"},
          {label:"Reuses Detected",value:reuses,color:T.orange},
          {label:"Total Collected",value:`€${(total/1000).toFixed(1)}k`,color:T.gold},
        ].map((s,i)=>(
          <div key={i} style={{marginBottom:14}}>
            <div style={{fontSize:9,fontWeight:700,letterSpacing:"2px",textTransform:"uppercase",color:"rgba(255,255,255,0.28)",marginBottom:3}}>{s.label}</div>
            <div style={{fontSize:28,fontFamily:"'Georgia',serif",color:s.color,lineHeight:1}}>{s.value}</div>
          </div>
        ))}
      </div>
      <div style={{padding:"16px",borderBottom:"1px solid rgba(255,255,255,0.07)"}}>
        <div style={{fontSize:9,fontWeight:700,letterSpacing:"2.5px",textTransform:"uppercase",color:"rgba(255,255,255,0.3)",marginBottom:12}}>Action Feed</div>
        {[
          {text:"Cold Captures — 9 reuses detected this week",tag:"Reuse",v:"orange"},
          {text:"Jeremy Kisuama — Monitoring report ready",tag:"Report",v:"gold"},
          {text:"Daan Vermeer onboarding — contract pending",tag:"Legal",v:"brown"},
          {text:"Collection NPO Film — €1.2k in progress",tag:"Collection",v:"brown"},
          {text:"Angel Ammar — Brand Film Q2 review",tag:"Review",v:"default"},
        ].map((a,i)=>(
          <div key={i} style={{marginBottom:10,paddingBottom:10,borderBottom:i<4?"1px solid rgba(255,255,255,0.05)":"none"}}>
            <div style={{fontSize:11,color:"rgba(255,255,255,0.65)",lineHeight:1.5,marginBottom:5}}>{a.text}</div>
            <Tag variant={a.v}>{a.tag}</Tag>
          </div>
        ))}
      </div>
      <div style={{padding:"16px"}}>
        <div style={{fontSize:9,fontWeight:700,letterSpacing:"2.5px",textTransform:"uppercase",color:"rgba(255,255,255,0.3)",marginBottom:12}}>Quick Actions</div>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {[
            {label:"Add Member",nav:"members"},
            {label:"New Collection Case",nav:"collection"},
            {label:"Export Reports",nav:"firm"},
          ].map((a,i)=>(
            <button key={i} onClick={()=>{setNav(a.nav);toast(`Navigating to ${a.label}…`);}} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 12px",background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:4,cursor:"pointer",fontSize:11,color:"rgba(255,255,255,0.7)",fontFamily:"'Georgia',serif"}}
              onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,0.09)"}
              onMouseLeave={e=>e.currentTarget.style.background="rgba(255,255,255,0.05)"}>
              {a.label} <Icon n="arrowRight" s={10} c={T.gold}/>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Dashboard ──
function Dashboard({setNav,toast}) {
  const topEarners=[...members].sort((a,b)=>b.earningsRaw-a.earningsRaw).slice(0,5);
  return (
    <div>
      <div style={{borderBottom:`3px solid ${T.ink}`,paddingBottom:16,marginBottom:24}}>
        <div style={{fontSize:9,fontWeight:700,letterSpacing:"3px",textTransform:"uppercase",color:T.inkLight,marginBottom:8}}>Internal · 2025</div>
        <div style={{fontSize:46,fontFamily:"'Georgia',serif",fontWeight:400,color:T.ink,lineHeight:1,letterSpacing:"-1px"}}>Overview</div>
        <div style={{fontSize:13,color:T.inkMid,marginTop:8,fontStyle:"italic"}}>
          {members.length} members · {members.reduce((s,m)=>s+m.works,0)} registered works · €{(members.reduce((s,m)=>s+m.earningsRaw,0)/1000).toFixed(1)}k collected
        </div>
      </div>

      {/* Status breakdown */}
      <div style={{display:"flex",gap:0,marginBottom:28,borderLeft:`3px solid ${T.orange}`,paddingLeft:16}}>
        {["Active","Onboarding","Monitoring","Inactive"].map(s=>{
          const cnt=members.filter(m=>m.status===s).length;
          return (
            <div key={s} style={{marginRight:28}}>
              <div style={{fontSize:30,fontFamily:"'Georgia',serif",color:s==="Active"?T.ink:s==="Onboarding"?T.orange:s==="Monitoring"?T.gold:T.inkLight}}>{cnt}</div>
              <div style={{fontSize:9,fontWeight:700,letterSpacing:"1.5px",textTransform:"uppercase",color:T.inkLight}}>{s}</div>
            </div>
          );
        })}
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1px 1fr",gap:0,marginBottom:28}}>
        {/* Top earners */}
        <div style={{paddingRight:24}}>
          <div style={{fontSize:9,fontWeight:700,letterSpacing:"2px",textTransform:"uppercase",color:T.inkLight,marginBottom:8}}>Top Earners</div>
          <HR/>
          {topEarners.map((m,i,arr)=>(
            <div key={m.id}>
              <div onClick={()=>setNav("members")} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 0",cursor:"pointer"}}
                onMouseEnter={e=>e.currentTarget.style.background=T.surfaceOff}
                onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                <div style={{fontSize:14,fontFamily:"'Georgia',serif",color:T.border,minWidth:16}}>{i+1}</div>
                <div style={{width:30,height:30,background:i===0?T.ink:T.surfaceOff,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontFamily:"'Georgia',serif",color:i===0?T.cream:T.inkMid,flexShrink:0}}>{m.initial}</div>
                <div style={{flex:1}}>
                  <div style={{fontSize:12,color:T.ink}}>{m.name}</div>
                  <div style={{fontSize:10,color:T.inkLight}}>{m.type}</div>
                </div>
                <div style={{fontSize:14,fontFamily:"'Georgia',serif",color:T.gold}}>€{m.earningsRaw.toLocaleString()}</div>
              </div>
              {i<arr.length-1&&<HR/>}
            </div>
          ))}
          <button onClick={()=>setNav("members")} style={{marginTop:12,fontSize:10,fontWeight:700,letterSpacing:"1px",textTransform:"uppercase",color:T.orange,cursor:"pointer",background:"none",border:"none",display:"flex",alignItems:"center",gap:6,fontFamily:"'Georgia',serif",padding:0}}>
            All {members.length} Members <Icon n="arrowRight" s={10} c={T.orange}/>
          </button>
        </div>
        <div style={{background:T.border}}/>
        {/* Recent works */}
        <div style={{paddingLeft:24}}>
          <div style={{fontSize:9,fontWeight:700,letterSpacing:"2px",textTransform:"uppercase",color:T.inkLight,marginBottom:8}}>Recent Works</div>
          <HR/>
          {works_data.slice(0,6).map((w,i,arr)=>(
            <div key={i}>
              <div style={{display:"flex",alignItems:"center",gap:12,padding:"9px 0"}}>
                <div style={{fontSize:14,fontFamily:"'Georgia',serif",color:T.border,minWidth:16}}>{i+1}</div>
                <div style={{flex:1}}>
                  <div style={{fontSize:12,color:T.ink}}>{w.title}</div>
                  <div style={{fontSize:10,color:T.inkLight}}>{w.member} · {w.platform}</div>
                </div>
                {w.reuse>0?<Tag variant="gold">{w.reuse}×</Tag>:<Tag variant="default">Active</Tag>}
              </div>
              {i<arr.length-1&&<HR/>}
            </div>
          ))}
          <button onClick={()=>setNav("catalogue")} style={{marginTop:12,fontSize:10,fontWeight:700,letterSpacing:"1px",textTransform:"uppercase",color:T.orange,cursor:"pointer",background:"none",border:"none",display:"flex",alignItems:"center",gap:6,fontFamily:"'Georgia',serif",padding:0}}>
            Full Catalogue <Icon n="arrowRight" s={10} c={T.orange}/>
          </button>
        </div>
      </div>

      {/* Index */}
      <div style={{borderTop:`2px solid ${T.ink}`,paddingTop:18}}>
        <div style={{fontSize:9,fontWeight:700,letterSpacing:"3px",textTransform:"uppercase",color:T.inkLight,marginBottom:14}}>Platform Index</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:0}}>
          {[{label:"Members",icon:"users",nav:"members"},{label:"Catalogue",icon:"folder",nav:"catalogue"},{label:"Legal",icon:"shield",nav:"legal"},{label:"Collections",icon:"dollar",nav:"collection"},{label:"Tour",icon:"music",nav:"tour"},{label:"Firm",icon:"building",nav:"firm"}].map((m,i)=>(
            <button key={i} onClick={()=>setNav(m.nav)} style={{padding:"12px 0",borderLeft:i===0?"none":`1px solid ${T.border}`,paddingLeft:i===0?0:14,cursor:"pointer",background:"none",border:"none",borderLeft:i===0?"none":`1px solid ${T.border}`,textAlign:"left",display:"flex",flexDirection:"column",gap:6}}
              onMouseEnter={e=>e.currentTarget.querySelector("span").style.color=T.orange}
              onMouseLeave={e=>e.currentTarget.querySelector("span").style.color=T.ink}>
              <Icon n={m.icon} s={15} c={T.inkLight}/>
              <span style={{fontSize:12,fontFamily:"'Georgia',serif",color:T.ink,transition:"color 0.2s"}}>{m.label}</span>
              <Icon n="arrowRight" s={10} c={T.inkLight}/>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Members ──
function MembersView({toast}) {
  const [search,setSearch]=useState("");
  const [typeFilter,setTypeFilter]=useState("All");
  const [statusFilter,setStatusFilter]=useState("All");
  const [sortKey,setSortKey]=useState("number");
  const [sortDir,setSortDir]=useState("asc");
  const [selected,setSelected]=useState(null);
  const [detailTab,setDetailTab]=useState("file");
  const [addModal,setAddModal]=useState(false);
  const [editModal,setEditModal]=useState(false);
  const [deleteModal,setDeleteModal]=useState(false);
  const [newMember,setNewMember]=useState({name:"",type:"",platform:"",manager:"Annastashia"});

  const types=[...new Set(members.map(m=>m.type))];

  const filtered=useMemo(()=>{
    let d=members;
    if(search) d=d.filter(m=>m.name.toLowerCase().includes(search.toLowerCase())||m.type.toLowerCase().includes(search.toLowerCase()));
    if(typeFilter!=="All") d=d.filter(m=>m.type===typeFilter);
    if(statusFilter!=="All") d=d.filter(m=>m.status===statusFilter);
    return [...d].sort((a,b)=>{
      let av=a[sortKey],bv=b[sortKey];
      if(typeof av==="string"){av=av.toLowerCase();bv=bv.toLowerCase();}
      return sortDir==="asc"?(av>bv?1:-1):(av<bv?1:-1);
    });
  },[search,typeFilter,statusFilter,sortKey,sortDir]);

  const SortTh=({col,label,w=null})=>{
    const active=sortKey===col;
    return <div onClick={()=>{if(active)setSortDir(d=>d==="asc"?"desc":"asc");else{setSortKey(col);setSortDir("asc");}}} style={{fontSize:9,fontWeight:700,letterSpacing:"2px",textTransform:"uppercase",color:active?T.ink:T.inkLight,cursor:"pointer",display:"flex",alignItems:"center",gap:4,width:w||"auto"}}>{label}{active&&<Icon n={sortDir==="asc"?"chevronUp":"chevronDown"} s={10} c={T.ink}/>}</div>;
  };

  const steps = selected ? onboardingSteps.map((s,i)=>({...s,done:i<(selected.status==="Active"?4:selected.status==="Onboarding"?2:3)})) : onboardingSteps;

  return (
    <div>
      <div style={{borderBottom:`3px solid ${T.ink}`,paddingBottom:14,marginBottom:20}}>
        <div style={{fontSize:9,fontWeight:700,letterSpacing:"3px",textTransform:"uppercase",color:T.inkLight,marginBottom:6}}>Roster</div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end"}}>
          <div style={{fontSize:40,fontFamily:"'Georgia',serif",color:T.ink,lineHeight:1}}>Members <span style={{fontSize:20,color:T.inkLight}}>({filtered.length})</span></div>
          <div style={{display:"flex",gap:8}}>
            <Btn onClick={()=>{toast("Exporting CSV…");}} variant="ghost"><Icon n="download" s={11} c={T.orange}/> Export</Btn>
            <Btn onClick={()=>setAddModal(true)} variant="primary"><Icon n="plus" s={11} c={T.cream}/> Add Member</Btn>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div style={{display:"flex",gap:10,marginBottom:16,flexWrap:"wrap"}}>
        <div style={{display:"flex",alignItems:"center",gap:8,flex:1,minWidth:160,background:T.surface,border:`1px solid ${T.border}`,padding:"7px 12px"}}>
          <Icon n="search" s={13} c={T.inkLight}/>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search members…" style={{border:"none",background:"transparent",fontSize:12,color:T.ink,outline:"none",width:"100%",fontFamily:"'Georgia',serif"}}/>
          {search&&<button onClick={()=>setSearch("")} style={{background:"none",border:"none",cursor:"pointer"}}><Icon n="x" s={12} c={T.inkLight}/></button>}
        </div>
        <select value={typeFilter} onChange={e=>setTypeFilter(e.target.value)} style={{background:T.surface,border:`1px solid ${T.border}`,padding:"7px 10px",fontSize:11,color:T.ink,fontFamily:"'Georgia',serif",cursor:"pointer",outline:"none"}}>
          <option>All</option>{types.map(t=><option key={t}>{t}</option>)}
        </select>
        <select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)} style={{background:T.surface,border:`1px solid ${T.border}`,padding:"7px 10px",fontSize:11,color:T.ink,fontFamily:"'Georgia',serif",cursor:"pointer",outline:"none"}}>
          {["All","Active","Onboarding","Monitoring","Inactive"].map(s=><option key={s}>{s}</option>)}
        </select>
      </div>

      {selected ? (
        <div>
          <button onClick={()=>setSelected(null)} style={{display:"inline-flex",alignItems:"center",gap:6,fontSize:10,fontWeight:700,letterSpacing:"1px",textTransform:"uppercase",color:T.inkLight,cursor:"pointer",background:"none",border:"none",marginBottom:18,fontFamily:"'Georgia',serif",padding:0}}>
            <Icon n="arrowLeft" s={11} c={T.inkLight}/> Back to Members
          </button>
          <div style={{display:"flex",alignItems:"flex-start",gap:16,marginBottom:20}}>
            <div style={{width:56,height:56,background:T.ink,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,fontFamily:"'Georgia',serif",color:T.cream,flexShrink:0}}>{selected.initial}</div>
            <div style={{flex:1}}>
              <div style={{fontSize:26,fontFamily:"'Georgia',serif",color:T.ink}}>{selected.name}</div>
              <div style={{fontSize:11,color:T.inkMid,marginTop:2}}>{selected.type} · {selected.platform} / {selected.platform2}</div>
              <div style={{marginTop:6,display:"flex",gap:6,flexWrap:"wrap"}}>
                <Tag variant="ink">#{selected.number}</Tag>
                <Tag variant={selected.status==="Active"?"brown":selected.status==="Onboarding"?"orange":selected.status==="Monitoring"?"gold":"default"}>{selected.status}</Tag>
                <Tag variant="default">{selected.manager}</Tag>
                {selected.tags.map(t=><Tag key={t} variant="default">{t}</Tag>)}
              </div>
            </div>
            <div style={{display:"flex",gap:8}}>
              <Btn onClick={()=>setEditModal(true)} variant="default" small>Edit</Btn>
              <Btn onClick={()=>setDeleteModal(true)} variant="danger" small>Remove</Btn>
            </div>
          </div>
          <div style={{display:"flex",gap:0,borderBottom:`1px solid ${T.border}`,marginBottom:20}}>
            {["file","onboarding","catalogue","financial"].map(t=>(
              <button key={t} onClick={()=>setDetailTab(t)} style={{padding:"8px 16px 10px",cursor:"pointer",fontSize:10,fontWeight:700,letterSpacing:"1px",textTransform:"uppercase",color:detailTab===t?T.ink:T.inkLight,borderBottom:`2px solid ${detailTab===t?T.orange:"transparent"}`,marginBottom:-1,background:"none",border:"none",borderBottom:`2px solid ${detailTab===t?T.orange:"transparent"}`,fontFamily:"'Georgia',serif"}}>{t}</button>
            ))}
          </div>
          {detailTab==="file"&&(
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
              {[["Registered Works",selected.works],["Reuses Detected",selected.reuses],["Total Earned",`€${selected.earningsRaw.toLocaleString()}`],["Manager",selected.manager],["Platform",`${selected.platform} / ${selected.platform2}`],["Member Since",selected.joined]].map(([l,v],i)=>(
                <div key={i} style={{borderTop:`2px solid ${T.border}`,paddingTop:12}}>
                  <div style={{fontSize:9,fontWeight:700,letterSpacing:"2px",textTransform:"uppercase",color:T.inkLight,marginBottom:6}}>{l}</div>
                  <div style={{fontSize:i<3?26:14,fontFamily:"'Georgia',serif",color:i===2?T.gold:T.ink}}>{v}</div>
                </div>
              ))}
            </div>
          )}
          {detailTab==="onboarding"&&(
            <div>
              {steps.map((s,i,arr)=>(
                <div key={i}>
                  <div style={{display:"flex",alignItems:"center",gap:12,padding:"10px 0"}}>
                    <div style={{width:22,height:22,borderRadius:"50%",border:`1.5px solid ${s.done?T.orange:T.border}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:700,color:s.done?T.orange:T.inkLight,flexShrink:0}}>{s.done?"✓":i+1}</div>
                    <div style={{flex:1,fontSize:12,color:s.done?T.ink:T.inkMid}}>{s.label}</div>
                    <div style={{fontSize:10,color:T.inkLight,fontStyle:"italic"}}>{s.day}</div>
                    {!s.done&&<Btn onClick={()=>toast(`Marked "${s.label}" as complete`)} variant="ghost" small>Mark done</Btn>}
                  </div>
                  {i<arr.length-1&&<HR/>}
                </div>
              ))}
            </div>
          )}
          {detailTab==="catalogue"&&(
            <div>
              {works_data.filter(w=>w.member===selected.name).length===0?(
                <div style={{padding:"20px 0",color:T.inkMid,fontStyle:"italic",fontSize:13}}>No works registered yet. <button onClick={()=>toast("Opening work upload form…")} style={{background:"none",border:"none",cursor:"pointer",color:T.orange,fontFamily:"'Georgia',serif",fontSize:13,textDecoration:"underline"}}>Add first work →</button></div>
              ):works_data.filter(w=>w.member===selected.name).map((w,i,arr)=>(
                <div key={i}>
                  <div style={{display:"flex",alignItems:"center",gap:12,padding:"11px 0"}}>
                    <div style={{width:32,height:32,background:T.surfaceOff,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Icon n="play" s={13} c={T.inkLight}/></div>
                    <div style={{flex:1}}>
                      <div style={{fontSize:12,color:T.ink}}>{w.title}</div>
                      <div style={{fontSize:10,color:T.inkLight}}>{w.platform} · Rights: {w.rights}</div>
                    </div>
                    {w.reuse>0?<Tag variant="gold">{w.reuse}× reuse</Tag>:<Tag variant="default">Active</Tag>}
                    <Btn onClick={()=>toast(`Opening "${w.title}" details`)} variant="default" small>View</Btn>
                  </div>
                  {i<arr.length-1&&<HR/>}
                </div>
              ))}
              <div style={{marginTop:14}}>
                <Btn onClick={()=>toast("Opening work upload form…")} variant="ghost"><Icon n="plus" s={11} c={T.orange}/> Add Work</Btn>
              </div>
            </div>
          )}
          {detailTab==="financial"&&(
            <div>
              {[{q:"Q1 2025",gross:Math.round(selected.earningsRaw*0.55),fee:Math.round(selected.earningsRaw*0.55*0.28),net:Math.round(selected.earningsRaw*0.55*0.72),status:"Paid Out"},{q:"Q2 2025",gross:Math.round(selected.earningsRaw*0.45),fee:Math.round(selected.earningsRaw*0.45*0.28),net:Math.round(selected.earningsRaw*0.45*0.72),status:"In Progress"}].map((q,i)=>(
                <div key={i} style={{borderTop:`2px solid ${T.border}`,paddingTop:14,marginBottom:18}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                    <div style={{fontSize:16,fontFamily:"'Georgia',serif",color:T.ink}}>{q.q}</div>
                    <div style={{display:"flex",gap:8,alignItems:"center"}}>
                      <Tag variant={q.status==="Paid Out"?"brown":"gold"}>{q.status}</Tag>
                      <Btn onClick={()=>toast(`Downloading ${q.q} report for ${selected.name}…`)} variant="default" small><Icon n="download" s={10} c={T.inkLight}/> PDF</Btn>
                    </div>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12}}>
                    {[["Gross",`€${q.gross.toLocaleString()}`,T.ink],["Mgmt Fee",`€${q.fee.toLocaleString()}`,T.orange],["Net Payout",`€${q.net.toLocaleString()}`,T.gold]].map(([l,v,c],j)=>(
                      <div key={j}><div style={{fontSize:9,fontWeight:700,letterSpacing:"2px",textTransform:"uppercase",color:T.inkLight,marginBottom:4}}>{l}</div><div style={{fontSize:22,fontFamily:"'Georgia',serif",color:c}}>{v}</div></div>
                    ))}
                  </div>
                </div>
              ))}
              <Btn onClick={()=>toast(`Generating full financial report for ${selected.name}…`)} variant="ghost"><Icon n="download" s={11} c={T.orange}/> Export Full Report</Btn>
            </div>
          )}
        </div>
      ):(
        <div>
          <div style={{display:"grid",gridTemplateColumns:"36px 1fr 140px 90px 60px 60px 80px 70px",gap:0,padding:"0 0 8px",borderBottom:`1px solid ${T.ink}`,alignItems:"center"}}>
            <div style={{fontSize:9,fontWeight:700,letterSpacing:"2px",textTransform:"uppercase",color:T.inkLight}}>#</div>
            <SortTh col="name" label="Member"/>
            <SortTh col="type" label="Type"/>
            <SortTh col="status" label="Status"/>
            <SortTh col="works" label="Works"/>
            <SortTh col="reuses" label="Reuses"/>
            <SortTh col="earningsRaw" label="Earned"/>
            <div style={{fontSize:9,fontWeight:700,letterSpacing:"2px",textTransform:"uppercase",color:T.inkLight}}>Action</div>
          </div>
          {filtered.map(m=>(
            <div key={m.id} style={{display:"grid",gridTemplateColumns:"36px 1fr 140px 90px 60px 60px 80px 70px",gap:0,padding:"10px 0",borderBottom:`1px solid ${T.border}`,alignItems:"center"}}
              onMouseEnter={e=>e.currentTarget.style.background=T.surfaceOff}
              onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
              <div style={{fontSize:10,color:T.inkLight}}>#{m.number}</div>
              <div style={{display:"flex",alignItems:"center",gap:10,cursor:"pointer"}} onClick={()=>setSelected(m)}>
                <div style={{width:28,height:28,background:T.ink,display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontFamily:"'Georgia',serif",color:T.cream,flexShrink:0}}>{m.initial}</div>
                <div>
                  <div style={{fontSize:12,color:T.ink}}>{m.name}</div>
                  <div style={{fontSize:10,color:T.inkLight}}>{m.platform}</div>
                </div>
              </div>
              <div style={{fontSize:11,color:T.inkMid}}>{m.type}</div>
              <div><Tag variant={m.status==="Active"?"brown":m.status==="Onboarding"?"orange":m.status==="Monitoring"?"gold":"default"}>{m.status}</Tag></div>
              <div style={{fontSize:12,fontFamily:"'Georgia',serif",color:T.ink}}>{m.works}</div>
              <div style={{fontSize:12,fontFamily:"'Georgia',serif",color:m.reuses>15?T.orange:T.ink}}>{m.reuses}</div>
              <div style={{fontSize:12,fontFamily:"'Georgia',serif",color:T.gold}}>€{m.earningsRaw.toLocaleString()}</div>
              <button onClick={()=>setSelected(m)} style={{fontSize:10,color:T.orange,background:"none",border:`1px solid ${T.orange}`,borderRadius:3,padding:"3px 8px",cursor:"pointer",fontFamily:"'Georgia',serif",fontWeight:700}}>Open</button>
            </div>
          ))}
          {filtered.length===0&&<div style={{padding:"28px 0",color:T.inkMid,fontStyle:"italic",fontSize:13}}>No members match your search.</div>}
        </div>
      )}

      {/* Add Member Modal */}
      <Modal open={addModal} onClose={()=>setAddModal(false)} title="Add New Member"
        footer={<>
          <Btn onClick={()=>setAddModal(false)} variant="default">Cancel</Btn>
          <Btn onClick={()=>{setAddModal(false);toast(`Member "${newMember.name||"New Member"}" added successfully`);}} variant="primary">Add Member</Btn>
        </>}>
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          {[["Full Name","name","e.g. Jordan V."],["Type / Discipline","type","e.g. Photographer"],["Primary Platform","platform","e.g. Instagram"]].map(([label,key,ph])=>(
            <div key={key}>
              <div style={{fontSize:9,fontWeight:700,letterSpacing:"2px",textTransform:"uppercase",color:T.inkLight,marginBottom:6}}>{label}</div>
              <input value={newMember[key]} onChange={e=>setNewMember(p=>({...p,[key]:e.target.value}))} placeholder={ph} style={{width:"100%",padding:"9px 12px",border:`1px solid ${T.border}`,background:T.surface,fontSize:13,color:T.ink,fontFamily:"'Georgia',serif",outline:"none",borderRadius:4}}/>
            </div>
          ))}
          <div>
            <div style={{fontSize:9,fontWeight:700,letterSpacing:"2px",textTransform:"uppercase",color:T.inkLight,marginBottom:6}}>Assign Manager</div>
            <select value={newMember.manager} onChange={e=>setNewMember(p=>({...p,manager:e.target.value}))} style={{width:"100%",padding:"9px 12px",border:`1px solid ${T.border}`,background:T.surface,fontSize:13,color:T.ink,fontFamily:"'Georgia',serif",outline:"none",borderRadius:4}}>
              {managers.map(m=><option key={m}>{m}</option>)}
            </select>
          </div>
        </div>
      </Modal>

      {/* Edit Modal */}
      <Modal open={editModal} onClose={()=>setEditModal(false)} title={`Edit — ${selected?.name}`}
        footer={<>
          <Btn onClick={()=>setEditModal(false)} variant="default">Cancel</Btn>
          <Btn onClick={()=>{setEditModal(false);toast(`${selected?.name} updated successfully`);}} variant="primary">Save Changes</Btn>
        </>}>
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          <div style={{fontSize:13,color:T.inkMid,fontStyle:"italic",marginBottom:4}}>Editing member profile. Changes are saved immediately.</div>
          {[["Status"],["Manager"]].map(([label],i)=>(
            <div key={i}>
              <div style={{fontSize:9,fontWeight:700,letterSpacing:"2px",textTransform:"uppercase",color:T.inkLight,marginBottom:6}}>{label}</div>
              <select style={{width:"100%",padding:"9px 12px",border:`1px solid ${T.border}`,background:T.surface,fontSize:13,color:T.ink,fontFamily:"'Georgia',serif",outline:"none",borderRadius:4}}>
                {(i===0?["Active","Onboarding","Monitoring","Inactive"]:managers).map(o=><option key={o}>{o}</option>)}
              </select>
            </div>
          ))}
          <div>
            <div style={{fontSize:9,fontWeight:700,letterSpacing:"2px",textTransform:"uppercase",color:T.inkLight,marginBottom:6}}>Notes</div>
            <textarea placeholder="Internal notes…" style={{width:"100%",padding:"9px 12px",border:`1px solid ${T.border}`,background:T.surface,fontSize:13,color:T.ink,fontFamily:"'Georgia',serif",outline:"none",borderRadius:4,height:80,resize:"none"}}/>
          </div>
        </div>
      </Modal>

      {/* Delete Modal */}
      <Modal open={deleteModal} onClose={()=>setDeleteModal(false)} title="Remove Member"
        footer={<>
          <Btn onClick={()=>setDeleteModal(false)} variant="default">Cancel</Btn>
          <Btn onClick={()=>{setDeleteModal(false);setSelected(null);toast(`${selected?.name} removed from roster`);}} variant="danger">Confirm Remove</Btn>
        </>}>
        <div style={{fontSize:13,color:T.inkMid,lineHeight:1.7}}>
          Are you sure you want to remove <strong style={{color:T.ink}}>{selected?.name}</strong> from the platform? Their works and collection cases will be archived. This action can be undone by an admin.
        </div>
      </Modal>
    </div>
  );
}

// ── Catalogue ──
function CatalogueView({toast}) {
  const [filter,setFilter]=useState("All");
  const [memberFilter,setMemberFilter]=useState("All");
  const filtered=works_data.filter(w=>(filter==="All"||(filter==="Reuse"?w.reuse>0:w.reuse===0))&&(memberFilter==="All"||w.member===memberFilter));
  return (
    <div>
      <div style={{borderBottom:`3px solid ${T.ink}`,paddingBottom:14,marginBottom:24}}>
        <div style={{fontSize:9,fontWeight:700,letterSpacing:"3px",textTransform:"uppercase",color:T.inkLight,marginBottom:6}}>IP Registry</div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end"}}>
          <div style={{fontSize:40,fontFamily:"'Georgia',serif",color:T.ink,lineHeight:1}}>Catalogue & Rights</div>
          <Btn onClick={()=>toast("Opening work upload form…")} variant="primary"><Icon n="plus" s={11} c={T.cream}/> Register Work</Btn>
        </div>
      </div>
      <div style={{display:"flex",gap:8,marginBottom:20,flexWrap:"wrap"}}>
        {["All","Reuse","Monitoring"].map((t,i)=>(
          <button key={i} onClick={()=>setFilter(t)} style={{padding:"6px 14px",borderRadius:3,cursor:"pointer",fontSize:10,fontWeight:700,letterSpacing:"1px",textTransform:"uppercase",color:filter===t?T.ink:T.inkLight,borderBottom:`2px solid ${filter===t?T.orange:"transparent"}`,background:"none",border:"none",borderBottom:`2px solid ${filter===t?T.orange:"transparent"}`,fontFamily:"'Georgia',serif"}}>{t}</button>
        ))}
        <select value={memberFilter} onChange={e=>setMemberFilter(e.target.value)} style={{marginLeft:"auto",background:T.surface,border:`1px solid ${T.border}`,padding:"5px 10px",fontSize:11,color:T.ink,fontFamily:"'Georgia',serif",cursor:"pointer",outline:"none",borderRadius:3}}>
          <option value="All">All Members</option>
          {members.map(m=><option key={m.id}>{m.name}</option>)}
        </select>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 120px 100px 80px 80px",padding:"0 0 8px",borderBottom:`1px solid ${T.ink}`}}>
        {["Work","Member","Platform","Status","Action"].map(h=><div key={h} style={{fontSize:9,fontWeight:700,letterSpacing:"2px",textTransform:"uppercase",color:T.inkLight}}>{h}</div>)}
      </div>
      {filtered.map((w,i,arr)=>(
        <div key={i} style={{display:"grid",gridTemplateColumns:"1fr 120px 100px 80px 80px",padding:"13px 0",borderBottom:`1px solid ${T.border}`,alignItems:"center"}}>
          <div>
            <div style={{fontSize:13,color:T.ink}}>{w.title}</div>
            <div style={{fontSize:10,color:T.inkLight}}>Rights: {w.rights}</div>
          </div>
          <div style={{fontSize:11,color:T.inkMid}}>{w.member}</div>
          <div style={{fontSize:11,color:T.inkMid}}>{w.platform}</div>
          <div>{w.reuse>0?<Tag variant="gold">{w.reuse}× reuse</Tag>:<Tag variant="default">Active</Tag>}</div>
          <div style={{display:"flex",gap:4}}>
            <Btn onClick={()=>toast(`Viewing "${w.title}"`)} variant="default" small>View</Btn>
          </div>
        </div>
      ))}
      {filtered.length===0&&<div style={{padding:"28px 0",color:T.inkMid,fontStyle:"italic"}}>No works match your filter.</div>}
    </div>
  );
}

// ── Legal ──
function LegalView({toast}) {
  const [docModal,setDocModal]=useState(null);
  const docs=[
    {title:"Quick scan — Soso",status:"Complete",type:"Content Creator",notes:"All IP rights confirmed. TikTok/IG monetisation clear."},
    {title:"Quick scan — Emmanuel Afriyie",status:"Complete",type:"Drummer & Creator",notes:"YouTube & drum session rights confirmed. Sync licensing cleared."},
    {title:"Quick scan — Kevin Schenker",status:"In Progress",type:"Film Maker",notes:"Pending review of co-production agreements."},
    {title:"Quick scan — Angel Ammar",status:"Complete",type:"Film Producer",notes:"Executive producer rights confirmed. Festival distribution cleared."},
    {title:"Quick scan — Jeremy Kisuama",status:"Complete",type:"Photographer",notes:"Portrait rights and editorial licensing confirmed."},
    {title:"Quick scan — Cold Captures",status:"In Progress",type:"Photographer",notes:"Commercial licensing review pending for Instagram content."},
    {title:"Standard Creator Contract",status:"Active",type:"Template",notes:"Used for all new members. Updated Jun 2025."},
    {title:"Founding Member Agreement",status:"Active",type:"Template",notes:"72% net payout rate. Applies to members #001–#006."},
  ];
  return (
    <div>
      <div style={{borderBottom:`3px solid ${T.ink}`,paddingBottom:14,marginBottom:24}}>
        <div style={{fontSize:9,fontWeight:700,letterSpacing:"3px",textTransform:"uppercase",color:T.inkLight,marginBottom:6}}>CN Law Finance</div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end"}}>
          <div style={{fontSize:40,fontFamily:"'Georgia',serif",color:T.ink,lineHeight:1}}>Legal Files</div>
          <Btn onClick={()=>toast("Opening new legal file form…")} variant="primary"><Icon n="plus" s={11} c={T.cream}/> New File</Btn>
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
        {docs.map((d,i)=>(
          <div key={i} style={{borderTop:`2px solid ${d.status==="Active"||d.status==="Complete"?T.orange:T.gold}`,paddingTop:16,background:T.surface,padding:16,border:`1px solid ${T.border}`,borderRadius:4}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
              <div style={{fontSize:14,fontFamily:"'Georgia',serif",color:T.ink,lineHeight:1.3}}>{d.title}</div>
              <Tag variant={d.status==="Complete"||d.status==="Active"?"brown":"gold"}>{d.status}</Tag>
            </div>
            <Tag variant="default">{d.type}</Tag>
            <div style={{fontSize:12,color:T.inkMid,marginTop:10,fontStyle:"italic",lineHeight:1.6,marginBottom:12}}>{d.notes}</div>
            <div style={{display:"flex",gap:8}}>
              <Btn onClick={()=>setDocModal(d)} variant="default" small>View</Btn>
              <Btn onClick={()=>toast(`Downloading "${d.title}"…`)} variant="ghost" small><Icon n="download" s={10} c={T.orange}/> PDF</Btn>
            </div>
          </div>
        ))}
      </div>
      <Modal open={!!docModal} onClose={()=>setDocModal(null)} title={docModal?.title}
        footer={<>
          <Btn onClick={()=>{toast(`Downloading "${docModal?.title}"…`);setDocModal(null);}} variant="ghost"><Icon n="download" s={11} c={T.orange}/> Download PDF</Btn>
          <Btn onClick={()=>setDocModal(null)} variant="primary">Close</Btn>
        </>}>
        <div>
          <div style={{display:"flex",gap:8,marginBottom:14}}><Tag variant={docModal?.status==="Complete"||docModal?.status==="Active"?"brown":"gold"}>{docModal?.status}</Tag><Tag variant="default">{docModal?.type}</Tag></div>
          <div style={{fontSize:13,color:T.inkMid,lineHeight:1.7,fontStyle:"italic",marginBottom:16}}>{docModal?.notes}</div>
          <div style={{padding:14,background:T.surfaceOff,border:`1px solid ${T.border}`,borderRadius:4}}>
            <div style={{fontSize:10,fontWeight:700,letterSpacing:"2px",textTransform:"uppercase",color:T.inkLight,marginBottom:8}}>Document Contents</div>
            <div style={{fontSize:12,color:T.inkMid,lineHeight:1.8}}>
              This document was prepared by CN Law Finance and reviewed by Better Art management. It covers intellectual property rights, licensing terms, platform agreements, and payout structures applicable to the member type and status indicated above.
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}

// ── Collections ──
function CollectionView({toast}) {
  const [newCase,setNewCase]=useState(false);
  const statuses=["Detected","Claimed","In Progress","Collected"];
  return (
    <div>
      <div style={{borderBottom:`3px solid ${T.ink}`,paddingBottom:14,marginBottom:24}}>
        <div style={{fontSize:9,fontWeight:700,letterSpacing:"3px",textTransform:"uppercase",color:T.inkLight,marginBottom:6}}>Financial</div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end"}}>
          <div style={{fontSize:40,fontFamily:"'Georgia',serif",color:T.ink,lineHeight:1}}>Collections</div>
          <Btn onClick={()=>setNewCase(true)} variant="primary"><Icon n="plus" s={11} c={T.cream}/> New Case</Btn>
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:20,marginBottom:28}}>
        {[["Total Claimed",`€${collectionCases.reduce((s,c)=>s+parseInt(c.amount.replace(/[€,.]/g,"")),0).toLocaleString()}`,"3 cases"],["Collected","€520","2 closed"],["In Progress","€1.480","2 open"]].map(([l,v,s],i)=>(
          <div key={i} style={{borderTop:`2px solid ${i===0?T.ink:T.border}`,paddingTop:14}}>
            <div style={{fontSize:9,fontWeight:700,letterSpacing:"2px",textTransform:"uppercase",color:T.inkLight,marginBottom:8}}>{l}</div>
            <div style={{fontSize:34,fontFamily:"'Georgia',serif",color:T.ink}}>{v}</div>
            <div style={{fontSize:11,color:T.inkMid,marginTop:4}}>{s}</div>
          </div>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 110px 80px 90px 100px",padding:"0 0 8px",borderBottom:`1px solid ${T.ink}`}}>
        {["Work / Party","Member","Amount","Status","Actions"].map(h=><div key={h} style={{fontSize:9,fontWeight:700,letterSpacing:"2px",textTransform:"uppercase",color:T.inkLight}}>{h}</div>)}
      </div>
      {collectionCases.map((c,i)=>(
        <div key={i} style={{display:"grid",gridTemplateColumns:"1fr 110px 80px 90px 100px",padding:"13px 0",borderBottom:`1px solid ${T.border}`,alignItems:"center"}}>
          <div>
            <div style={{fontSize:13,color:T.ink}}>{c.work}</div>
            <div style={{fontSize:10,color:T.inkLight}}>{c.party}</div>
          </div>
          <div style={{fontSize:11,color:T.inkMid}}>{c.member}</div>
          <div style={{fontSize:16,fontFamily:"'Georgia',serif",color:T.gold}}>{c.amount}</div>
          <Tag variant={c.status==="Collected"?"brown":c.status==="Claimed"?"gold":"orange"}>{c.status}</Tag>
          <div style={{display:"flex",gap:4}}>
            <Btn onClick={()=>toast(`Opening case: ${c.work}`)} variant="default" small>View</Btn>
            {c.status!=="Collected"&&<Btn onClick={()=>toast(`Status updated for ${c.work}`)} variant="ghost" small>Update</Btn>}
          </div>
        </div>
      ))}

      <Modal open={newCase} onClose={()=>setNewCase(false)} title="New Collection Case"
        footer={<>
          <Btn onClick={()=>setNewCase(false)} variant="default">Cancel</Btn>
          <Btn onClick={()=>{setNewCase(false);toast("New collection case created");}} variant="primary">Create Case</Btn>
        </>}>
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          {[["Work Title","e.g. Amsterdam Rooftops"],["Third Party","e.g. Spotify NL"],["Claimed Amount","e.g. €350"]].map(([label,ph])=>(
            <div key={label}>
              <div style={{fontSize:9,fontWeight:700,letterSpacing:"2px",textTransform:"uppercase",color:T.inkLight,marginBottom:6}}>{label}</div>
              <input placeholder={ph} style={{width:"100%",padding:"9px 12px",border:`1px solid ${T.border}`,background:T.surface,fontSize:13,color:T.ink,fontFamily:"'Georgia',serif",outline:"none",borderRadius:4}}/>
            </div>
          ))}
          <div>
            <div style={{fontSize:9,fontWeight:700,letterSpacing:"2px",textTransform:"uppercase",color:T.inkLight,marginBottom:6}}>Member</div>
            <select style={{width:"100%",padding:"9px 12px",border:`1px solid ${T.border}`,background:T.surface,fontSize:13,color:T.ink,fontFamily:"'Georgia',serif",outline:"none",borderRadius:4}}>
              {members.map(m=><option key={m.id}>{m.name}</option>)}
            </select>
          </div>
        </div>
      </Modal>
    </div>
  );
}

// ── Tour ──
function TourView({toast}) {
  const [addShow,setAddShow]=useState(false);
  const shows=[
    {date:"Jul 8",venue:"Paradiso Amsterdam",creator:"Emmanuel Afriyie",fee:"€800",manager:"Annastashia",status:"Confirmed"},
    {date:"Jul 15",venue:"OCCII Amsterdam",creator:"Soso",fee:"€600",manager:"Remi B.",status:"Rider pending"},
    {date:"Jul 22",venue:"Melkweg Amsterdam",creator:"Omar Khalil",fee:"€1.200",manager:"Annastashia",status:"Negotiating"},
    {date:"Aug 3",venue:"Shelter Amsterdam",creator:"Felix Boateng",fee:"TBD",manager:"Sofie K.",status:"Prospecting"},
    {date:"Aug 10",venue:"Bitterzoet",creator:"Emmanuel Afriyie",fee:"€500",manager:"David L.",status:"Confirmed"},
  ];
  return (
    <div>
      <div style={{borderBottom:`3px solid ${T.ink}`,paddingBottom:14,marginBottom:24}}>
        <div style={{fontSize:9,fontWeight:700,letterSpacing:"3px",textTransform:"uppercase",color:T.inkLight,marginBottom:6}}>Live & Events</div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end"}}>
          <div style={{fontSize:40,fontFamily:"'Georgia',serif",color:T.ink,lineHeight:1}}>Tour Management</div>
          <Btn onClick={()=>setAddShow(true)} variant="primary"><Icon n="plus" s={11} c={T.cream}/> Add Show</Btn>
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:20,marginBottom:24}}>
        {[["Active Tours","2"],["Upcoming Shows","5"],["Pending Riders","2"]].map(([l,v],i)=>(
          <div key={i} style={{borderTop:`2px solid ${T.border}`,paddingTop:14}}>
            <div style={{fontSize:9,fontWeight:700,letterSpacing:"2px",textTransform:"uppercase",color:T.inkLight,marginBottom:8}}>{l}</div>
            <div style={{fontSize:34,fontFamily:"'Georgia',serif",color:T.ink}}>{v}</div>
          </div>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"56px 1fr 80px 120px 110px 80px",padding:"0 0 8px",borderBottom:`1px solid ${T.ink}`}}>
        {["Date","Venue / Artist","Fee","Manager","Status","Action"].map(h=><div key={h} style={{fontSize:9,fontWeight:700,letterSpacing:"2px",textTransform:"uppercase",color:T.inkLight}}>{h}</div>)}
      </div>
      {shows.map((s,i,arr)=>(
        <div key={i} style={{display:"grid",gridTemplateColumns:"56px 1fr 80px 120px 110px 80px",padding:"12px 0",borderBottom:`1px solid ${T.border}`,alignItems:"center"}}>
          <div style={{fontSize:11,color:T.inkLight,fontStyle:"italic"}}>{s.date}</div>
          <div>
            <div style={{fontSize:12,color:T.ink}}>{s.venue}</div>
            <div style={{fontSize:10,color:T.inkLight}}>{s.creator}</div>
          </div>
          <div style={{fontSize:15,fontFamily:"'Georgia',serif",color:T.gold}}>{s.fee}</div>
          <div style={{fontSize:11,color:T.inkMid}}>{s.manager}</div>
          <Tag variant={s.status==="Confirmed"?"brown":s.status==="Rider pending"?"gold":s.status==="Negotiating"?"orange":"default"}>{s.status}</Tag>
          <Btn onClick={()=>toast(`Opening show: ${s.venue} — ${s.date}`)} variant="default" small>View</Btn>
        </div>
      ))}

      <Modal open={addShow} onClose={()=>setAddShow(false)} title="Add New Show"
        footer={<>
          <Btn onClick={()=>setAddShow(false)} variant="default">Cancel</Btn>
          <Btn onClick={()=>{setAddShow(false);toast("Show added to tour schedule");}} variant="primary">Add Show</Btn>
        </>}>
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          {[["Venue","e.g. Paradiso Amsterdam"],["Date","e.g. Aug 20, 2025"],["Fee","e.g. €800"]].map(([label,ph])=>(
            <div key={label}>
              <div style={{fontSize:9,fontWeight:700,letterSpacing:"2px",textTransform:"uppercase",color:T.inkLight,marginBottom:6}}>{label}</div>
              <input placeholder={ph} style={{width:"100%",padding:"9px 12px",border:`1px solid ${T.border}`,background:T.surface,fontSize:13,color:T.ink,fontFamily:"'Georgia',serif",outline:"none",borderRadius:4}}/>
            </div>
          ))}
          <div>
            <div style={{fontSize:9,fontWeight:700,letterSpacing:"2px",textTransform:"uppercase",color:T.inkLight,marginBottom:6}}>Artist</div>
            <select style={{width:"100%",padding:"9px 12px",border:`1px solid ${T.border}`,background:T.surface,fontSize:13,color:T.ink,fontFamily:"'Georgia',serif",outline:"none",borderRadius:4}}>
              {members.map(m=><option key={m.id}>{m.name}</option>)}
            </select>
          </div>
        </div>
      </Modal>
    </div>
  );
}

// ── Firm ──
function FirmView({toast}) {
  return (
    <div>
      <div style={{borderBottom:`3px solid ${T.ink}`,paddingBottom:14,marginBottom:24}}>
        <div style={{fontSize:9,fontWeight:700,letterSpacing:"3px",textTransform:"uppercase",color:T.inkLight,marginBottom:6}}>Corporate</div>
        <div style={{fontSize:40,fontFamily:"'Georgia',serif",color:T.ink,lineHeight:1}}>Firm Overview</div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
        {[
          {name:"CN Law Finance",desc:"Legal & financial services",note:"Primary counsel. All 20 member contracts processed and archived."},
          {name:"Collections & Lending",desc:"Debt collection & annuity lending",note:"5 active collection cases totalling €2.2k under management."},
          {name:"Novitasz",desc:"Real estate management",note:"Portfolio & asset brokerage for firm principals."},
          {name:"Better Art",desc:"IP rights & licence management",note:`Core entity. 20 members, €${(members.reduce((s,m)=>s+m.earningsRaw,0)/1000).toFixed(1)}k managed. ${members.reduce((s,m)=>s+m.works,0)} works registered.`},
        ].map((d,i)=>(
          <div key={i} style={{borderTop:`2px solid ${T.border}`,paddingTop:16,background:T.surface,padding:16,border:`1px solid ${T.border}`,borderRadius:4}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:6,alignItems:"flex-start"}}>
              <div style={{fontSize:18,fontFamily:"'Georgia',serif",color:T.ink}}>{d.name}</div>
              <Tag variant="brown">Active</Tag>
            </div>
            <div style={{fontSize:10,fontWeight:700,letterSpacing:"1px",textTransform:"uppercase",color:T.inkLight,marginBottom:8}}>{d.desc}</div>
            <div style={{fontSize:12,color:T.inkMid,fontStyle:"italic",lineHeight:1.6,marginBottom:12}}>{d.note}</div>
            <div style={{display:"flex",gap:8}}>
              <Btn onClick={()=>toast(`Opening ${d.name} dashboard…`)} variant="default" small>View</Btn>
              <Btn onClick={()=>toast(`Generating ${d.name} report…`)} variant="ghost" small><Icon n="download" s={10} c={T.orange}/> Report</Btn>
            </div>
          </div>
        ))}
      </div>
      <div style={{marginTop:24,borderTop:`2px solid ${T.ink}`,paddingTop:20}}>
        <div style={{fontSize:9,fontWeight:700,letterSpacing:"2px",textTransform:"uppercase",color:T.inkLight,marginBottom:14}}>Platform Actions</div>
        <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
          <Btn onClick={()=>toast("Generating Q2 reports for all 20 members…")} variant="primary"><Icon n="download" s={11} c={T.cream}/> Generate All Q2 Reports</Btn>
          <Btn onClick={()=>toast("Exporting full member database…")} variant="ghost"><Icon n="download" s={11} c={T.orange}/> Export Member Database</Btn>
          <Btn onClick={()=>toast("Opening platform settings…")} variant="default"><Icon n="settings" s={11} c={T.inkMid}/> Platform Settings</Btn>
        </div>
      </div>
    </div>
  );
}

// ── App Shell ──
export default function App() {
  const [view,setView]=useState("internal");
  const [nav,setNav]=useState("dashboard");
  const [toastMsg,setToastMsg]=useState("");
  const [notifOpen,setNotifOpen]=useState(false);
  const [settingsOpen,setSettingsOpen]=useState(false);

  const toast=(msg)=>{setToastMsg(msg);setTimeout(()=>setToastMsg(""),3000);};

  return (
    <div style={{minHeight:"100vh",background:T.bg,fontFamily:"'Georgia',serif",color:T.ink}}>
      {/* Top bar */}
      <div style={{background:"#270202",padding:"0 22px",height:52,display:"flex",alignItems:"center",justifyContent:"space-between",position:"relative",zIndex:100}}>
        <div style={{display:"flex",alignItems:"baseline",gap:12}}>
          <div style={{fontSize:19,fontFamily:"'Georgia',serif",color:"#faede4",letterSpacing:"0.5px"}}>Better Art</div>
          <div style={{fontSize:9,fontWeight:700,letterSpacing:"3px",textTransform:"uppercase",color:"rgba(255,255,255,0.28)"}}>Management Platform</div>
        </div>
        <div style={{display:"flex"}}>
          {["internal","portal"].map(v=>(
            <button key={v} onClick={()=>{setView(v);toast(`Switched to ${v==="internal"?"Internal":"Member Portal"} view`);}} style={{padding:"0 16px",cursor:"pointer",fontSize:10,fontWeight:700,letterSpacing:"2px",textTransform:"uppercase",color:view===v?T.gold:"rgba(255,255,255,0.32)",borderBottom:`2px solid ${view===v?T.gold:"transparent"}`,lineHeight:"50px",background:"none",border:"none",borderBottom:`2px solid ${view===v?T.gold:"transparent"}`,fontFamily:"'Georgia',serif"}}>
              {v==="internal"?"Internal":"Member Portal"}
            </button>
          ))}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:14}}>
          <button onClick={()=>setNotifOpen(true)} style={{position:"relative",cursor:"pointer",background:"none",border:"none",display:"flex"}}>
            <Icon n="bell" s={15} c="rgba(255,255,255,0.38)"/>
            <div style={{position:"absolute",top:-2,right:-2,width:6,height:6,background:T.gold,borderRadius:"50%"}}/>
          </button>
          <button onClick={()=>setSettingsOpen(true)} style={{display:"flex",alignItems:"center",gap:8,background:"none",border:"none",cursor:"pointer"}}>
            <div style={{width:24,height:24,background:T.orange,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontFamily:"'Georgia',serif",color:"#fff"}}>A</div>
            <div>
              <div style={{fontSize:11,color:"#faede4",textAlign:"left"}}>Annastashia</div>
              <div style={{fontSize:9,color:"rgba(255,255,255,0.32)",letterSpacing:"1px"}}>SUPER ADMIN</div>
            </div>
          </button>
        </div>
      </div>

      {view==="internal"?(
        <div style={{display:"flex",height:"calc(100vh - 52px)"}}>
          {/* Sidebar */}
          <div style={{width:172,background:T.surface,borderRight:`1px solid ${T.border}`,padding:"18px 14px",display:"flex",flexDirection:"column",gap:0,flexShrink:0}}>
            <div style={{fontSize:9,fontWeight:700,letterSpacing:"2px",textTransform:"uppercase",color:T.inkLight,padding:"4px 0 8px"}}>Navigation</div>
            {navItems.slice(0,6).map(item=>(
              <button key={item.id} onClick={()=>setNav(item.id)} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"9px 0",cursor:"pointer",fontSize:12,color:nav===item.id?T.ink:T.inkLight,fontWeight:nav===item.id?700:400,borderBottom:`1px solid ${T.border}`,borderLeft:`3px solid ${nav===item.id?T.orange:"transparent"}`,paddingLeft:nav===item.id?8:0,transition:"all 0.15s",background:"none",border:"none",borderBottom:`1px solid ${T.border}`,borderLeft:`3px solid ${nav===item.id?T.orange:"transparent"}`,width:"100%",textAlign:"left",fontFamily:"'Georgia',serif"}}>
                {item.label}
                {item.id==="collection"&&<span style={{fontSize:9,background:T.orange,color:"#fff",borderRadius:2,padding:"1px 5px",fontFamily:"sans-serif",fontWeight:700}}>!</span>}
              </button>
            ))}
            <div style={{fontSize:9,fontWeight:700,letterSpacing:"2px",textTransform:"uppercase",color:T.inkLight,padding:"14px 0 6px"}}>Company</div>
            <button onClick={()=>setNav("firm")} style={{padding:"9px 0",cursor:"pointer",fontSize:12,color:nav==="firm"?T.ink:T.inkLight,fontWeight:nav==="firm"?700:400,borderBottom:`1px solid ${T.border}`,borderLeft:`3px solid ${nav==="firm"?T.orange:"transparent"}`,paddingLeft:nav==="firm"?8:0,background:"none",border:"none",borderBottom:`1px solid ${T.border}`,borderLeft:`3px solid ${nav==="firm"?T.orange:"transparent"}`,width:"100%",textAlign:"left",fontFamily:"'Georgia',serif"}}>Firm Overview</button>
            <div style={{marginTop:"auto",paddingTop:12,borderTop:`1px solid ${T.border}`}}>
              <button onClick={()=>setSettingsOpen(true)} style={{fontSize:10,color:T.inkLight,cursor:"pointer",display:"flex",alignItems:"center",gap:6,background:"none",border:"none",fontFamily:"sans-serif",padding:0}}>
                <Icon n="settings" s={11} c={T.inkLight}/> Settings
              </button>
            </div>
          </div>

          {/* Main */}
          <div style={{flex:1,overflowY:"auto",padding:"28px 30px"}}>
            {nav==="dashboard"&&<Dashboard setNav={setNav} toast={toast}/>}
            {nav==="members"&&<MembersView toast={toast}/>}
            {nav==="catalogue"&&<CatalogueView toast={toast}/>}
            {nav==="legal"&&<LegalView toast={toast}/>}
            {nav==="collection"&&<CollectionView toast={toast}/>}
            {nav==="tour"&&<TourView toast={toast}/>}
            {nav==="firm"&&<FirmView toast={toast}/>}
          </div>

          <RightPanel setNav={setNav} toast={toast}/>
        </div>
      ):(
        <div style={{display:"flex",height:"calc(100vh - 52px)"}}>
          {/* Portal sidebar */}
          <div style={{width:200,background:T.surface,borderRight:`1px solid ${T.border}`,padding:20,display:"flex",flexDirection:"column",gap:0}}>
            <div style={{marginBottom:20,paddingBottom:16,borderBottom:`1px solid ${T.border}`}}>
              <div style={{fontSize:9,fontWeight:700,letterSpacing:"2px",textTransform:"uppercase",color:T.inkLight,marginBottom:4}}>Member Portal</div>
              <div style={{fontSize:13,color:T.inkMid,marginTop:2}}>Select a member</div>
            </div>
            {members.slice(0,10).map((m,i)=>(
              <button key={m.id} onClick={()=>toast(`Opening portal for ${m.name}…`)} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 0",cursor:"pointer",fontSize:12,color:T.inkMid,borderBottom:`1px solid ${T.border}`,background:"none",border:"none",borderBottom:`1px solid ${T.border}`,width:"100%",textAlign:"left",fontFamily:"'Georgia',serif"}}
                onMouseEnter={e=>e.currentTarget.style.color=T.ink}
                onMouseLeave={e=>e.currentTarget.style.color=T.inkMid}>
                <div style={{width:22,height:22,background:T.surfaceOff,display:"flex",alignItems:"center",justifyContent:"center",fontSize:8,fontFamily:"'Georgia',serif",color:T.inkMid,flexShrink:0}}>{m.initial}</div>
                {m.name}
              </button>
            ))}
          </div>
          <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center"}}>
            <div style={{textAlign:"center"}}>
              <div style={{fontSize:36,fontFamily:"'Georgia',serif",color:T.ink,marginBottom:12}}>Member Portal</div>
              <div style={{fontSize:13,color:T.inkMid,fontStyle:"italic",marginBottom:20}}>Select a member from the sidebar to open their portal.</div>
              <Btn onClick={()=>setView("internal")} variant="primary">Back to Internal View</Btn>
            </div>
          </div>
        </div>
      )}

      {/* Notifications Modal */}
      <Modal open={notifOpen} onClose={()=>setNotifOpen(false)} title="Notifications"
        footer={<><Btn onClick={()=>{setNotifOpen(false);toast("All notifications marked as read");}} variant="primary">Mark All Read</Btn></>}>
        <div style={{display:"flex",flexDirection:"column",gap:0}}>
          {[
            {text:"Cold Captures — 9 reuses detected this week",time:"2h ago",dot:T.orange},
            {text:"Jeremy Kisuama — Monitoring report ready",time:"4h ago",dot:T.gold},
            {text:"Daan Vermeer onboarding — contract pending signature",time:"Yesterday",dot:T.orange},
            {text:"Collection case NPO Film updated — In Progress",time:"Yesterday",dot:T.inkLight},
            {text:"Angel Ammar — Brand Film Q2 review due",time:"2 days ago",dot:T.inkLight},
          ].map((n,i,arr)=>(
            <div key={i}>
              <div style={{display:"flex",alignItems:"flex-start",gap:12,padding:"12px 0"}}>
                <div style={{width:7,height:7,borderRadius:"50%",background:n.dot,marginTop:5,flexShrink:0}}/>
                <div style={{flex:1}}>
                  <div style={{fontSize:13,color:T.ink}}>{n.text}</div>
                  <div style={{fontSize:10,color:T.inkLight,marginTop:2,fontStyle:"italic"}}>{n.time}</div>
                </div>
                <Btn onClick={()=>toast("Notification dismissed")} variant="default" small>Dismiss</Btn>
              </div>
              {i<arr.length-1&&<HR/>}
            </div>
          ))}
        </div>
      </Modal>

      {/* Settings Modal */}
      <Modal open={settingsOpen} onClose={()=>setSettingsOpen(false)} title="Platform Settings"
        footer={<><Btn onClick={()=>setSettingsOpen(false)} variant="default">Cancel</Btn><Btn onClick={()=>{setSettingsOpen(false);toast("Settings saved");}} variant="primary">Save Settings</Btn></>}>
        <div style={{display:"flex",flexDirection:"column",gap:16}}>
          {[["Platform Name","Better Art"],["Admin Email","admin@betterart.nl"],["Default Manager","Annastashia"],["Payout Rate (%)","72"]].map(([label,val])=>(
            <div key={label}>
              <div style={{fontSize:9,fontWeight:700,letterSpacing:"2px",textTransform:"uppercase",color:T.inkLight,marginBottom:6}}>{label}</div>
              <input defaultValue={val} style={{width:"100%",padding:"9px 12px",border:`1px solid ${T.border}`,background:T.surface,fontSize:13,color:T.ink,fontFamily:"'Georgia',serif",outline:"none",borderRadius:4}}/>
            </div>
          ))}
        </div>
      </Modal>

      <Toast msg={toastMsg} onClose={()=>setToastMsg("")}/>
    </div>
  );
}
