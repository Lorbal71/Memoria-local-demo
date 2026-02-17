import { useState } from "react";
import Head from "next/head";

// ─── DATOS DEMO ──────────────────────────────────────────────────────────────
const MUNICIPIOS = [
  "Todos","Santa Cruz de Tenerife","San Cristóbal de La Laguna",
  "Arona","Adeje","La Orotava","Puerto de la Cruz",
  "Granadilla de Abona","Güímar","Los Realejos","Tacoronte",
];

const FALLECIMIENTOS = [
  { id:1, nombre:"María del Carmen", apellidos:"González Hernández", edad:83, municipio:"Santa Cruz de Tenerife", fecha:"16 de febrero de 2025", fecha_raw:"2025-02-16", tanatorio:"Tanatorio Nuestra Señora de Los Ángeles", direccion:"C/ Imeldo Serís, 12, Santa Cruz de Tenerife", horario:"17 feb · 09:00 — 18:00", mensaje:"Descanse en paz. Su recuerdo vivirá siempre en nuestros corazones.", funeraria:"Funeraria San Isidro", destacado:true, hora_pub:"08:00" },
  { id:2, nombre:"José Antonio", apellidos:"Pérez Martín", edad:71, municipio:"San Cristóbal de La Laguna", fecha:"16 de febrero de 2025", fecha_raw:"2025-02-16", tanatorio:"Tanatorio La Laguna", direccion:"Av. Trinidad, 45, La Laguna", horario:"17 feb · 10:00 — 20:00", mensaje:"Con profundo dolor comunicamos el fallecimiento de nuestro padre.", funeraria:"Funeraria Los Ángeles", destacado:false, hora_pub:"09:30" },
  { id:3, nombre:"Rosa Elvira", apellidos:"Domínguez Ramos", edad:78, municipio:"Arona", fecha:"15 de febrero de 2025", fecha_raw:"2025-02-15", tanatorio:"Tanatorio Sur", direccion:"C/ Las Galletas, 8, Arona", horario:"16 feb · 09:00 — 16:00", mensaje:null, funeraria:"Funeraria del Sur", destacado:false, hora_pub:"14:00" },
  { id:4, nombre:"Francisco", apellidos:"Alonso García", edad:66, municipio:"Adeje", fecha:"17 de febrero de 2025", fecha_raw:"2025-02-17", tanatorio:"Tanatorio Adeje", direccion:"Av. Bruselas, 22, Adeje", horario:"17 feb · 16:00 — 18 feb 12:00", mensaje:"Eterno en nuestro recuerdo.", funeraria:"Funeraria Costa Adeje", destacado:true, hora_pub:"11:00" },
  { id:5, nombre:"Dolores", apellidos:"Suárez Núñez", edad:91, municipio:"La Orotava", fecha:"14 de febrero de 2025", fecha_raw:"2025-02-14", tanatorio:"Tanatorio Valle Orotava", direccion:"C/ San Agustín, 3, La Orotava", horario:"15 feb · 08:00 — 18:00", mensaje:"Con amor eterno, su familia.", funeraria:"Funeraria Norte", destacado:false, hora_pub:"20:00" },
];

const PATROCINADORES = [
  { id:1, nombre:"Floristas El Jardín", cat:"Floristería", emoji:"🌿", tel:"922 111 222", desc:"Coronas y centros fúnebres. Entrega en el tanatorio en menos de 2 horas.", color:"#4a6741", bg:"#eef4ec" },
  { id:2, nombre:"Seguros Vida Plena", cat:"Seguros de decesos", emoji:"🛡", tel:"922 333 444", desc:"Especialistas en seguros de decesos y tramitación de herencias.", color:"#2c4a7c", bg:"#edf0f8" },
  { id:3, nombre:"Gestora Canarias", cat:"Gestoría", emoji:"📋", tel:"922 555 666", desc:"Tramitamos herencias, pensiones y todos los documentos post-fallecimiento.", color:"#7c4a2c", bg:"#f8f0ec" },
];

// ─── ESTILOS BASE ─────────────────────────────────────────────────────────────
const s = {
  serif:  { fontFamily:"'Cormorant Garamond',Georgia,serif" },
  card:   { background:"white", border:"1px solid #ddd5c4", borderRadius:8, boxShadow:"0 1px 10px rgba(0,0,0,0.05)" },
  input:  { width:"100%", padding:"10px 13px", border:"1.5px solid #ddd5c4", borderRadius:5, fontSize:14, fontFamily:"inherit", color:"#1a1612", background:"white" },
  label:  { display:"block", fontSize:11, fontWeight:600, color:"#7a6e65", marginBottom:5, textTransform:"uppercase", letterSpacing:"0.08em" },
  btnPrimary: { background:"#1a1612", color:"white", border:"none", borderRadius:5, padding:"11px 24px", fontSize:14, cursor:"pointer", fontFamily:"inherit", fontWeight:600 },
  btnOutline: { background:"none", border:"1.5px solid #ddd5c4", borderRadius:5, padding:"9px 18px", fontSize:13, cursor:"pointer", fontFamily:"inherit", color:"#3d3530" },
  btnGreen:   { background:"#4a6741", color:"white", border:"none", borderRadius:5, padding:"8px 18px", fontSize:13, cursor:"pointer", fontFamily:"inherit", fontWeight:600 },
  btnRed:     { background:"#fde8e8", color:"#8b2020", border:"none", borderRadius:5, padding:"8px 14px", fontSize:13, cursor:"pointer", fontFamily:"inherit" },
  badgeGold:  { background:"#fdf5e0", color:"#8b6914", border:"1px solid #d4b56a", borderRadius:20, padding:"2px 10px", fontSize:11, fontWeight:600, letterSpacing:"0.05em" },
  badgeGreen: { background:"#eef4ec", color:"#4a6741", borderRadius:20, padding:"3px 10px", fontSize:11, fontWeight:600 },
  badgePending:{ background:"#fdf5e0", color:"#8b6914", border:"1px solid #d4b56a", borderRadius:20, padding:"3px 10px", fontSize:11, fontWeight:600 },
};

function diasDesde(raw) {
  const hoy = new Date("2025-02-17"); const f = new Date(raw+"T12:00:00");
  const d = Math.floor((hoy-f)/86400000);
  if(d===0) return "Hoy"; if(d===1) return "Ayer"; return `Hace ${d} días`;
}

// ─── AVISO CARD ───────────────────────────────────────────────────────────────
function AvisoCard({ a, i }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ ...s.card, border:`1px solid ${a.destacado?"#c9a84c":"#ddd5c4"}`, overflow:"hidden", boxShadow: a.destacado?"0 4px 24px rgba(139,105,20,0.13)":"0 1px 10px rgba(0,0,0,0.05)", animation:`fadeUp 0.4s ${i*0.07}s both` }}>
      {a.destacado && <div style={{ height:3, background:"linear-gradient(90deg,#8b6914,#d4a843,#8b6914)" }}/>}
      <div style={{ padding:"20px 22px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:12, marginBottom:10 }}>
          <div style={{ flex:1 }}>
            {a.destacado && <div style={{ ...s.badgeGold, display:"inline-block", marginBottom:8, textTransform:"uppercase" }}>✦ Aviso destacado</div>}
            <div style={{ ...s.serif, fontSize:22, fontWeight:600, color:"#1a1612", lineHeight:1.2 }}>{a.nombre} {a.apellidos}</div>
            <div style={{ display:"flex", gap:14, marginTop:6, flexWrap:"wrap" }}>
              {a.edad && <span style={{ fontSize:13, color:"#7a6e65" }}>† {a.edad} años</span>}
              <span style={{ fontSize:13, color:"#7a6e65" }}>📍 {a.municipio}</span>
              <span style={{ fontSize:13, color:"#9a8e85" }}>{diasDesde(a.fecha_raw)}</span>
            </div>
          </div>
          <div style={{ fontSize:12, color:"#9a8e85", flexShrink:0 }}>{a.fecha}</div>
        </div>

        {a.mensaje && (
          <div style={{ borderLeft:"3px solid #e0d5c4", paddingLeft:14, margin:"12px 0", fontStyle:"italic", color:"#4a3f35", fontSize:16, lineHeight:1.65, ...s.serif }}>
            "{a.mensaje}"
          </div>
        )}

        <button onClick={()=>setOpen(!open)} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:6, color:"#8b6914", fontSize:13, padding:"6px 0", fontFamily:"inherit", fontWeight:500 }}>
          <span style={{ fontSize:10, display:"inline-block", transform:open?"rotate(180deg)":"none", transition:"transform 0.2s" }}>▼</span>
          {open ? "Ocultar horario del velatorio" : "Ver horario e información del velatorio"}
        </button>

        {open && (
          <div style={{ marginTop:12, padding:16, background:"#faf6ef", borderRadius:6, border:"1px solid #e8ddc8", animation:"fadeUp 0.25s both" }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:14 }}>
              <div>
                <div style={{ fontSize:10, fontWeight:600, textTransform:"uppercase", letterSpacing:"0.1em", color:"#9a8e85", marginBottom:5 }}>Tanatorio / Velatorio</div>
                <div style={{ fontSize:14, fontWeight:600, color:"#1a1612" }}>{a.tanatorio}</div>
                <div style={{ fontSize:13, color:"#7a6e65", marginTop:2 }}>{a.direccion}</div>
              </div>
              <div>
                <div style={{ fontSize:10, fontWeight:600, textTransform:"uppercase", letterSpacing:"0.1em", color:"#9a8e85", marginBottom:5 }}>Horario</div>
                <div style={{ fontSize:13, color:"#1a1612", lineHeight:1.6 }}>{a.horario}</div>
              </div>
            </div>
            <div style={{ display:"flex", gap:8, paddingTop:12, borderTop:"1px solid #e0d5c4" }}>
              <button style={s.btnGreen}>🌿 Enviar flores</button>
              <button style={s.btnOutline}>🗺 Ver en mapa</button>
            </div>
          </div>
        )}
      </div>
      <div style={{ padding:"8px 22px", background:"#faf8f4", borderTop:"1px solid #f0e8d8", display:"flex", justifyContent:"space-between" }}>
        <span style={{ fontSize:11, color:"#b0a090" }}>Publicado por {a.funeraria}</span>
        <span style={{ fontSize:11, color:"#b0a090" }}>{a.hora_pub}</span>
      </div>
    </div>
  );
}

// ─── VISTA PÚBLICA ────────────────────────────────────────────────────────────
function VistaPublica() {
  const [busq, setBusq] = useState("");
  const [mun, setMun] = useState("Todos");
  const filtrados = FALLECIMIENTOS.filter(f => {
    const b = busq===""||`${f.nombre} ${f.apellidos}`.toLowerCase().includes(busq.toLowerCase());
    const m = mun==="Todos"||f.municipio===mun;
    return b&&m;
  });

  return (
    <div style={{ maxWidth:1060, margin:"0 auto", padding:"36px 20px" }}>
      {/* Hero */}
      <div style={{ textAlign:"center", marginBottom:44, animation:"fadeUp 0.5s both" }}>
        <div style={{ fontSize:12, letterSpacing:"0.18em", textTransform:"uppercase", color:"#8b6914", marginBottom:14, fontWeight:600 }}>✦ Provincia de Santa Cruz de Tenerife ✦</div>
        <h1 style={{ ...s.serif, fontSize:"clamp(34px,6vw,54px)", fontWeight:600, color:"#1a1612", lineHeight:1.12, marginBottom:16 }}>Avisos de Fallecimiento</h1>
        <p style={{ fontSize:16, color:"#7a6e65", maxWidth:480, margin:"0 auto", lineHeight:1.75 }}>
          Información diaria y respetuosa de los fallecimientos recientes en nuestra provincia.
        </p>
      </div>

      {/* Buscador */}
      <div style={{ ...s.card, padding:"18px 20px", marginBottom:30, animation:"fadeUp 0.5s 0.1s both" }}>
        <div style={{ display:"flex", gap:12, flexWrap:"wrap", alignItems:"flex-end" }}>
          <div style={{ flex:2, minWidth:200 }}>
            <label style={s.label}>Buscar por nombre</label>
            <input style={s.input} placeholder="Nombre o apellidos..." value={busq} onChange={e=>setBusq(e.target.value)} />
          </div>
          <div style={{ flex:1, minWidth:180 }}>
            <label style={s.label}>Municipio</label>
            <select style={s.input} value={mun} onChange={e=>setMun(e.target.value)}>
              {MUNICIPIOS.map(m=><option key={m}>{m}</option>)}
            </select>
          </div>
          {(busq||mun!=="Todos") && (
            <button style={s.btnOutline} onClick={()=>{setBusq("");setMun("Todos");}}>✕ Limpiar</button>
          )}
        </div>
        {(busq||mun!=="Todos") && <div style={{ marginTop:10, fontSize:13, color:"#9a8e85" }}>{filtrados.length} resultado{filtrados.length!==1?"s":""}</div>}
      </div>

      {/* Grid */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 270px", gap:24, alignItems:"start" }}>
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          {filtrados.length===0
            ? <div style={{ ...s.card, padding:48, textAlign:"center", color:"#9a8e85" }}><div style={{ ...s.serif, fontSize:22, marginBottom:8 }}>Sin resultados</div><div style={{ fontSize:14 }}>Prueba con otro nombre o municipio.</div></div>
            : filtrados.map((a,i)=><AvisoCard key={a.id} a={a} i={i}/>)
          }
        </div>

        {/* Sidebar */}
        <aside style={{ display:"flex", flexDirection:"column", gap:14, position:"sticky", top:72 }}>
          <div style={{ fontSize:10, fontWeight:600, textTransform:"uppercase", letterSpacing:"0.14em", color:"#b0a090", textAlign:"center" }}>Servicios de apoyo</div>
          {PATROCINADORES.map((p,i)=>(
            <div key={p.id} style={{ ...s.card, padding:16, borderLeft:`4px solid ${p.color}`, animation:`fadeUp 0.4s ${0.2+i*0.08}s both`, cursor:"pointer", transition:"transform 0.18s,box-shadow 0.18s" }}
              onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 6px 20px rgba(0,0,0,0.1)";}}
              onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow=s.card.boxShadow;}}>
              <div style={{ fontSize:11, textTransform:"uppercase", letterSpacing:"0.08em", color:p.color, fontWeight:600, marginBottom:5 }}>{p.emoji} {p.cat}</div>
              <div style={{ fontSize:15, fontWeight:700, color:"#1a1612", marginBottom:5 }}>{p.nombre}</div>
              <div style={{ fontSize:12, color:"#7a6e65", lineHeight:1.55, marginBottom:10 }}>{p.desc}</div>
              <div style={{ fontSize:13, color:p.color, fontWeight:600 }}>📞 {p.tel}</div>
            </div>
          ))}
          <div style={{ background:"#faf6ef", border:"2px dashed #ddd5c4", borderRadius:7, padding:16, textAlign:"center" }}>
            <div style={{ fontSize:12, color:"#b0a090", marginBottom:6 }}>Espacio disponible</div>
            <div style={{ fontSize:13, color:"#8b6914", fontWeight:600 }}>Anunciar mi empresa →</div>
          </div>
        </aside>
      </div>
    </div>
  );
}

// ─── PANEL FUNERARIA ──────────────────────────────────────────────────────────
function PanelFuneraria() {
  const [tab, setTab] = useState("nuevo");
  const [form, setForm] = useState({ nombre:"", apellidos:"", edad:"", municipio:"", fecha:"", tanatorio:"", direccion:"", inicio:"", fin:"", mensaje:"" });
  const [enviado, setEnviado] = useState(false);
  const misAvisos = FALLECIMIENTOS.slice(0,3);

  function f(k){ return e=>setForm({...form,[k]:e.target.value}); }
  function enviar(){
    if(!form.nombre||!form.apellidos||!form.municipio||!form.fecha) return;
    setEnviado(true);
    setTimeout(()=>{ setEnviado(false); setTab("lista"); setForm({ nombre:"",apellidos:"",edad:"",municipio:"",fecha:"",tanatorio:"",direccion:"",inicio:"",fin:"",mensaje:"" }); },2500);
  }

  const Tab = ({id,label})=>(
    <button onClick={()=>setTab(id)} style={{ background:"none", border:"none", cursor:"pointer", padding:"10px 18px", fontSize:13, fontFamily:"inherit", fontWeight:tab===id?700:400, color:tab===id?"#1a1612":"#9a8e85", borderBottom:tab===id?"2px solid #8b6914":"2px solid transparent", marginBottom:-1, transition:"all 0.2s" }}>{label}</button>
  );

  return (
    <div style={{ maxWidth:860, margin:"0 auto", padding:"32px 20px" }}>
      <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:28 }}>
        <div style={{ width:44, height:44, background:"#1a1612", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
          <span style={{ color:"#c9a84c", fontSize:20 }}>✦</span>
        </div>
        <div>
          <div style={{ ...s.serif, fontSize:26, fontWeight:600, color:"#1a1612" }}>Panel de Funeraria</div>
          <div style={{ display:"flex", gap:8, alignItems:"center", marginTop:3 }}>
            <span style={s.badgeGreen}>✓ Cuenta verificada</span>
            <span style={{ fontSize:13, color:"#9a8e85" }}>Funeraria San Isidro · Santa Cruz de Tenerife</span>
          </div>
        </div>
      </div>

      <div style={{ display:"flex", gap:2, marginBottom:24, borderBottom:"1px solid #ddd5c4" }}>
        <Tab id="nuevo" label="➕ Nuevo aviso" />
        <Tab id="lista" label={`📋 Mis avisos (${misAvisos.length})`} />
        <Tab id="cuenta" label="⚙ Mi cuenta" />
      </div>

      {/* NUEVO AVISO */}
      {tab==="nuevo" && (enviado ? (
        <div style={{ textAlign:"center", padding:"64px 20px", animation:"fadeUp 0.3s both" }}>
          <div style={{ fontSize:52, marginBottom:16 }}>✅</div>
          <div style={{ ...s.serif, fontSize:30, color:"#1a1612", marginBottom:10 }}>Aviso enviado correctamente</div>
          <div style={{ color:"#7a6e65", fontSize:15 }}>El administrador lo revisará y publicará en breve.</div>
        </div>
      ) : (
        <div style={{ animation:"fadeUp 0.3s both" }}>
          <div style={{ background:"#fdf5e0", border:"1px solid #e0c870", borderRadius:6, padding:"13px 16px", marginBottom:22, fontSize:13, color:"#7a5c10" }}>
            ℹ️ Solo necesitas 30 segundos para completar el aviso. Será revisado antes de publicarse.
          </div>
          <div style={{ ...s.card, padding:26 }}>
            <div style={{ ...s.serif, fontSize:20, fontWeight:600, color:"#1a1612", marginBottom:18 }}>Datos del fallecido</div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:14 }}>
              <div><label style={s.label}>Nombre *</label><input style={s.input} placeholder="Nombre" value={form.nombre} onChange={f("nombre")} /></div>
              <div><label style={s.label}>Apellidos *</label><input style={s.input} placeholder="Apellidos" value={form.apellidos} onChange={f("apellidos")} /></div>
              <div><label style={s.label}>Edad (opcional)</label><input type="number" style={s.input} placeholder="Ej: 78" value={form.edad} onChange={f("edad")} /></div>
              <div><label style={s.label}>Municipio *</label>
                <select style={s.input} value={form.municipio} onChange={f("municipio")}>
                  <option value="">Seleccionar...</option>
                  {MUNICIPIOS.slice(1).map(m=><option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div><label style={s.label}>Fecha de fallecimiento *</label><input type="date" style={s.input} value={form.fecha} onChange={f("fecha")} /></div>
            </div>
            <div style={{ height:1, background:"#eee5d4", margin:"16px 0" }}/>
            <div style={{ ...s.serif, fontSize:18, fontWeight:600, color:"#1a1612", marginBottom:14 }}>Información del velatorio</div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:14 }}>
              <div><label style={s.label}>Nombre del tanatorio</label><input style={s.input} placeholder="Tanatorio..." value={form.tanatorio} onChange={f("tanatorio")} /></div>
              <div><label style={s.label}>Dirección</label><input style={s.input} placeholder="Calle, número, municipio" value={form.direccion} onChange={f("direccion")} /></div>
              <div><label style={s.label}>Inicio</label><input type="datetime-local" style={s.input} value={form.inicio} onChange={f("inicio")} /></div>
              <div><label style={s.label}>Fin</label><input type="datetime-local" style={s.input} value={form.fin} onChange={f("fin")} /></div>
            </div>
            <div style={{ height:1, background:"#eee5d4", margin:"16px 0" }}/>
            <label style={s.label}>Mensaje de la familia (opcional, máx. 300 caracteres)</label>
            <textarea style={{ ...s.input, height:76, resize:"vertical" }} placeholder="Texto breve que la familia quiera compartir..." value={form.mensaje} onChange={f("mensaje")} maxLength={300} />
            <div style={{ fontSize:11, color:"#b0a090", textAlign:"right", marginTop:3 }}>{form.mensaje.length}/300</div>
            <div style={{ marginTop:22, display:"flex", gap:12 }}>
              <button onClick={enviar} style={{ ...s.btnPrimary, opacity:(!form.nombre||!form.apellidos||!form.municipio||!form.fecha)?0.5:1 }}>
                Enviar para revisión →
              </button>
              <button style={s.btnOutline} onClick={()=>setForm({ nombre:"",apellidos:"",edad:"",municipio:"",fecha:"",tanatorio:"",direccion:"",inicio:"",fin:"",mensaje:"" })}>Limpiar</button>
            </div>
          </div>
        </div>
      ))}

      {/* LISTA */}
      {tab==="lista" && (
        <div style={{ animation:"fadeUp 0.3s both" }}>
          {misAvisos.map(a=>(
            <div key={a.id} style={{ ...s.card, padding:"16px 20px", marginBottom:12, display:"flex", justifyContent:"space-between", alignItems:"center", gap:14 }}>
              <div>
                <div style={{ ...s.serif, fontSize:19, color:"#1a1612" }}>{a.nombre} {a.apellidos}{a.edad?`, ${a.edad} años`:""}</div>
                <div style={{ fontSize:13, color:"#9a8e85", marginTop:3 }}>{a.municipio} · {a.fecha}</div>
              </div>
              <div style={{ display:"flex", gap:8, alignItems:"center", flexShrink:0 }}>
                <span style={s.badgeGreen}>✓ Publicado</span>
                <button style={s.btnOutline}>✏ Editar</button>
                <button style={s.btnRed}>🗑</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CUENTA */}
      {tab==="cuenta" && (
        <div style={{ ...s.card, padding:26, animation:"fadeUp 0.3s both" }}>
          <div style={{ ...s.serif, fontSize:20, fontWeight:600, color:"#1a1612", marginBottom:18 }}>Datos de la empresa</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:20 }}>
            {[["Nombre empresa","Funeraria San Isidro"],["CIF","B38123456"],["Teléfono","922 123 456"],["Email","info@funerariasanisidro.es"]].map(([l,v])=>(
              <div key={l}><label style={s.label}>{l}</label><input style={s.input} defaultValue={v} /></div>
            ))}
          </div>
          <button style={s.btnPrimary}>Guardar cambios</button>
        </div>
      )}
    </div>
  );
}

// ─── PANEL ADMIN ──────────────────────────────────────────────────────────────
function PanelAdmin() {
  const [tab, setTab] = useState("pendientes");
  const [avisos, setAvisos] = useState(FALLECIMIENTOS.map((f,i)=>({...f, estado:i<2?"pendiente":"publicado"})));

  const aprobar = id => setAvisos(p=>p.map(a=>a.id===id?{...a,estado:"publicado"}:a));
  const rechazar = id => setAvisos(p=>p.filter(a=>a.id!==id));

  const pendientes = avisos.filter(a=>a.estado==="pendiente");
  const publicados = avisos.filter(a=>a.estado==="publicado");

  const stats = [
    { label:"Publicados", val:publicados.length, icon:"📋", color:"#4a6741" },
    { label:"Pendientes", val:pendientes.length, icon:"⏳", color:"#8b6914" },
    { label:"Funerarias activas", val:7, icon:"🏢", color:"#2c4a7c" },
    { label:"Patrocinadores", val:3, icon:"💼", color:"#6a2c6a" },
  ];

  const Tab = ({id,label})=>(
    <button onClick={()=>setTab(id)} style={{ background:"none", border:"none", cursor:"pointer", padding:"10px 16px", fontSize:13, fontFamily:"inherit", fontWeight:tab===id?700:400, color:tab===id?"#1a1612":"#9a8e85", borderBottom:tab===id?"2px solid #8b6914":"2px solid transparent", marginBottom:-1, transition:"all 0.2s", whiteSpace:"nowrap" }}>{label}</button>
  );

  const FUNERARIAS_DEMO = [
    { nombre:"Funeraria El Retiro", email:"info@elretiro.es", municipio:"Puerto de la Cruz", estado:"pendiente" },
    { nombre:"Funeraria San Isidro", email:"info@sanisidro.es", municipio:"Santa Cruz de Tenerife", estado:"aprobada" },
    { nombre:"Servicios Fúnebres Canarias", email:"contacto@sfcanarias.com", municipio:"Güímar", estado:"pendiente" },
  ];

  return (
    <div style={{ maxWidth:920, margin:"0 auto", padding:"32px 20px" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:28 }}>
        <div>
          <div style={{ ...s.serif, fontSize:28, fontWeight:600, color:"#1a1612" }}>Panel de Administración</div>
          <div style={{ fontSize:13, color:"#9a8e85", marginTop:3 }}>Memoria Local · Santa Cruz de Tenerife</div>
        </div>
        {pendientes.length>0 && <span style={s.badgePending}>⏳ {pendientes.length} avisos por revisar</span>}
      </div>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:28 }}>
        {stats.map(st=>(
          <div key={st.label} style={{ ...s.card, padding:"18px", borderLeft:`4px solid ${st.color}` }}>
            <div style={{ fontSize:24, marginBottom:8 }}>{st.icon}</div>
            <div style={{ ...s.serif, fontSize:36, fontWeight:600, color:"#1a1612", lineHeight:1 }}>{st.val}</div>
            <div style={{ fontSize:12, color:"#9a8e85", marginTop:4 }}>{st.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display:"flex", gap:2, marginBottom:22, borderBottom:"1px solid #ddd5c4" }}>
        <Tab id="pendientes" label={`⏳ Pendientes (${pendientes.length})`} />
        <Tab id="publicados" label={`✓ Publicados (${publicados.length})`} />
        <Tab id="funerarias" label="🏢 Funerarias" />
      </div>

      {/* PENDIENTES */}
      {tab==="pendientes" && (
        <div style={{ animation:"fadeUp 0.3s both" }}>
          {pendientes.length===0 ? (
            <div style={{ ...s.card, padding:48, textAlign:"center", color:"#9a8e85" }}>
              <div style={{ fontSize:40, marginBottom:12 }}>✅</div>
              <div style={{ ...s.serif, fontSize:22, marginBottom:6 }}>Todo al día</div>
              <div style={{ fontSize:14 }}>No hay avisos pendientes de revisión.</div>
            </div>
          ) : pendientes.map(a=>(
            <div key={a.id} style={{ ...s.card, padding:"18px 22px", marginBottom:14 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:16 }}>
                <div style={{ flex:1 }}>
                  <div style={{ display:"flex", gap:8, marginBottom:8, flexWrap:"wrap" }}>
                    <span style={s.badgePending}>⏳ Pendiente</span>
                    <span style={{ fontSize:12, color:"#b0a090" }}>Por {a.funeraria}</span>
                  </div>
                  <div style={{ ...s.serif, fontSize:21, color:"#1a1612", marginBottom:4 }}>{a.nombre} {a.apellidos}{a.edad?`, ${a.edad} años`:""}</div>
                  <div style={{ fontSize:13, color:"#9a8e85" }}>{a.municipio} · {a.fecha}</div>
                  {a.tanatorio && <div style={{ fontSize:13, color:"#9a8e85", marginTop:2 }}>🏛 {a.tanatorio}</div>}
                  {a.mensaje && <div style={{ fontStyle:"italic", fontSize:13, color:"#4a3f35", marginTop:8, borderLeft:"3px solid #e0d5c4", paddingLeft:10 }}>"{a.mensaje}"</div>}
                </div>
                <div style={{ display:"flex", flexDirection:"column", gap:8, flexShrink:0 }}>
                  <button style={s.btnGreen} onClick={()=>aprobar(a.id)}>✓ Publicar ahora</button>
                  <button style={s.btnRed} onClick={()=>rechazar(a.id)}>✕ Rechazar</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* PUBLICADOS */}
      {tab==="publicados" && (
        <div style={{ animation:"fadeUp 0.3s both" }}>
          {publicados.map(a=>(
            <div key={a.id} style={{ ...s.card, padding:"14px 20px", marginBottom:10, display:"flex", justifyContent:"space-between", alignItems:"center", gap:14 }}>
              <div>
                <div style={{ ...s.serif, fontSize:18, color:"#1a1612" }}>{a.nombre} {a.apellidos}</div>
                <div style={{ fontSize:13, color:"#9a8e85", marginTop:2 }}>{a.municipio} · {a.fecha} · {a.funeraria}</div>
              </div>
              <div style={{ display:"flex", gap:8, alignItems:"center", flexShrink:0 }}>
                <span style={s.badgeGreen}>✓ Publicado</span>
                <button style={s.btnRed} onClick={()=>rechazar(a.id)}>Ocultar</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* FUNERARIAS */}
      {tab==="funerarias" && (
        <div style={{ animation:"fadeUp 0.3s both" }}>
          {FUNERARIAS_DEMO.map((f,i)=>(
            <div key={i} style={{ ...s.card, padding:"15px 20px", marginBottom:10, display:"flex", justifyContent:"space-between", alignItems:"center", gap:14 }}>
              <div>
                <div style={{ fontSize:15, fontWeight:700, color:"#1a1612" }}>{f.nombre}</div>
                <div style={{ fontSize:13, color:"#9a8e85", marginTop:2 }}>{f.email} · {f.municipio}</div>
              </div>
              <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                {f.estado==="pendiente"
                  ? <><span style={s.badgePending}>⏳ Pendiente</span><button style={s.btnGreen}>✓ Aprobar</button></>
                  : <span style={s.badgeGreen}>✓ Activa</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── APP PRINCIPAL ────────────────────────────────────────────────────────────
export default function Home() {
  const [view, setView] = useState("public");

  const navItems = [
    { id:"public",    label:"📋 Ver avisos" },
    { id:"funeraria", label:"🏢 Panel funeraria" },
    { id:"admin",     label:"⚙ Panel admin" },
  ];

  return (
    <>
      <Head>
        <title>Memoria Local — Demo | Santa Cruz de Tenerife</title>
        <meta name="description" content="Plataforma de avisos de fallecimiento por municipio. Demo para funerarias y patrocinadores." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>✦</text></svg>" />
      </Head>

      <div style={{ minHeight:"100vh", background:"#f5f0e8" }}>
        {/* Banner demo */}
        <div style={{ background:"#1a1612", color:"#c9a84c", textAlign:"center", padding:"8px 20px", fontSize:12, letterSpacing:"0.06em", fontWeight:500 }}>
          ✦ DEMO — Memoria Local · Prototipo para presentación a funerarias y patrocinadores ✦
        </div>

        {/* Navbar */}
        <header style={{ background:"white", borderBottom:"1px solid #ddd5c4", position:"sticky", top:0, zIndex:100, boxShadow:"0 1px 12px rgba(0,0,0,0.06)" }}>
          <div style={{ maxWidth:1060, margin:"0 auto", padding:"0 20px", display:"flex", alignItems:"center", justifyContent:"space-between", height:62 }}>
            <button onClick={()=>setView("public")} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:12 }}>
              <div style={{ width:36, height:36, background:"#1a1612", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <span style={{ color:"#c9a84c", fontSize:16 }}>✦</span>
              </div>
              <div style={{ textAlign:"left" }}>
                <div style={{ ...s.serif, fontSize:20, fontWeight:600, color:"#1a1612", lineHeight:1 }}>Memoria Local</div>
                <div style={{ fontSize:9, color:"#9a8e85", letterSpacing:"0.14em", textTransform:"uppercase" }}>Santa Cruz de Tenerife</div>
              </div>
            </button>
            <nav style={{ display:"flex", gap:6 }}>
              {navItems.map(n=>(
                <button key={n.id} onClick={()=>setView(n.id)}
                  style={{ background:view===n.id?"#1a1612":"transparent", color:view===n.id?"white":"#3d3530", border:`1.5px solid ${view===n.id?"#1a1612":"#ddd5c4"}`, borderRadius:5, padding:"7px 14px", fontSize:13, cursor:"pointer", fontFamily:"inherit", fontWeight:view===n.id?600:400, transition:"all 0.18s" }}>
                  {n.label}
                </button>
              ))}
            </nav>
          </div>
        </header>

        {/* Contenido */}
        {view==="public"    && <VistaPublica />}
        {view==="funeraria" && <PanelFuneraria />}
        {view==="admin"     && <PanelAdmin />}

        {/* Footer */}
        <footer style={{ borderTop:"1px solid #ddd5c4", background:"white", marginTop:60, padding:"24px 20px", textAlign:"center" }}>
          <div style={{ ...s.serif, fontSize:16, color:"#9a8e85", marginBottom:6 }}>Memoria Local · Santa Cruz de Tenerife</div>
          <div style={{ fontSize:11, color:"#b0a090" }}>© 2025 · RGPD · Aviso legal · Política de privacidad</div>
        </footer>
      </div>
    </>
  );
}
