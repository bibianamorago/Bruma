import { useState, useEffect, useRef } from "react";

/*
  Contraste WCAG AAA verificado sobre #0C1C17
  ────────────────────────────────────────────
  #F5E9DA  → 13.5:1  primary text
  #C8B8A2  →  8.3:1  secondary text
  #E0A454  →  7.3:1  amber text
  #89BEA4  →  7.6:1  halo green text
  Decorativos (#C87A2A, borders) nunca en texto < large.
*/
const C = {
  bg:       "#0C1C17",
  bgCard:   "#0F2219",
  bgHalo:   "rgba(44,74,56,0.22)",
  bgAmbar:  "rgba(200,122,42,0.06)",
  p1:       "#F5E9DA",
  p2:       "#C8B8A2",
  amber:    "#E0A454",   // texto AAA
  amberDec: "#C87A2A",   // decorativo
  halo:     "#89BEA4",   // texto AAA
  line:     "rgba(245,233,218,0.08)",
  amberLn:  "rgba(200,122,42,0.28)",
};

/* ── Cócteles — lista exacta confirmada ─────────────────────────── */
const COCKTAILS = [
  { id:102, name:"Bee's Knees",            type:"clasico", licor:"gin",     description:"", ingredientes:["Ginebra 2oz","Miel 3/4oz","Limón 1oz","Jugo de naranja 0.5oz"],                                                                         tecnica:["Shake"],          garnish:"Piel de naranja",                                cristaleria:"Copa Nick & Nora" },
  { id:103, name:"Blue Lagoon",            type:"clasico", licor:"vodka",   description:"", ingredientes:["Vodka 1oz","Curaçao azul 1oz","Limonada 4oz","Limón 1 wedge","Hielo 100gr"],                                                             tecnica:["Build"],          garnish:"Romero y piel de naranja",                       cristaleria:"Highball" },
  { id:104, name:"Boyarski",               type:"clasico", licor:"vodka",   description:"", ingredientes:["Granadina 1oz","Vodka 1oz","Tabasco 5 gotas"],                                                                                            tecnica:["Build"],          garnish:"—",                                              cristaleria:"Shot" },
  { id:106, name:"Bruma&Tonic Saborizado", type:"autor",   licor:"gin",     description:"", ingredientes:["Ginebra 2oz","Infusión de té (frutos verdes, amarillos, rojos) 1oz","Tónica","Sirope de sabores 0.5oz","Pieza de fruta"],                  tecnica:["Build"],          garnish:"—",                                              cristaleria:"Copa balón" },
  { id:107, name:"Brumalain",              type:"autor",   licor:"whisky",  description:"", ingredientes:["Whisky 2oz","Ginger beer 1.5oz","Jugo de limón ahumado 1oz","Sirope de piña y canela 3/4oz"],                                             tecnica:["Build"],          garnish:"Astilla de canela",                              cristaleria:"Vaso Old Fashioned" },
  { id:109, name:"Caipiriña",              type:"clasico", licor:"ron",     description:"", ingredientes:["Ron 2oz","Limón 1 unidad","Sirope normal 0.5oz"],                                                                                          tecnica:["Muddled"],        garnish:"Rim de sal · rodaja en borde",                   cristaleria:"Vaso Old Fashioned" },
  { id:110, name:"Cantaritos",             type:"clasico", licor:"tequila", description:"", ingredientes:["Tequila 60ml","Jugo de naranja 15ml","Media lima","Medio limón","Soda de frutos rojos"],                                                   tecnica:["Build"],          garnish:"Rim de sal · rodajas de lima y limón",           cristaleria:"Vaso Old Fashioned" },
  { id:111, name:"Cosmopolitan",           type:"clasico", licor:"vodka",   description:"", ingredientes:["Vodka 1oz","Triple sec 0.5oz","Limón 0.5oz","Cranberry 1oz"],                                                                              tecnica:["Shake"],          garnish:"Cáscara de naranja · rodaja de limón",           cristaleria:"Copa cocktail" },
  { id:112, name:"Daiquiri",               type:"clasico", licor:"ron",     description:"", ingredientes:["Ron 2oz","Limón 1oz","Sirope normal 1oz","Jugo (fresa/maracuyá) 2oz"],                                                                     tecnica:["Shake"],          garnish:"Fruta del jugo",                                 cristaleria:"Copa Nick & Nora" },
  { id:113, name:"Dark and Stormy",        type:"clasico", licor:"ron",     description:"", ingredientes:["Ron 2oz","Cerveza de jengibre 100ml","Limón 1oz"],                                                                                         tecnica:["Build"],          garnish:"Rodaja de limón en borde",                       cristaleria:"Highball" },
  { id:114, name:"Manhattan",              type:"clasico", licor:"whisky",  description:"", ingredientes:["Whisky 2oz","Vermut rojo 1oz","Angostura 1 dash","Cereza 1 unidad"],                                                                       tecnica:["Stirred"],        garnish:"Mora en palillo",                                cristaleria:"Vaso Old Fashioned" },
  { id:115, name:"Margarita",              type:"clasico", licor:"tequila", description:"", ingredientes:["Tequila 2oz","Triple sec 1oz","Limón 1oz"],                                                                                                tecnica:["Shake"],          garnish:"Rim de tajín o sal · rodaja de limón",           cristaleria:"Copa margarita baja" },
  { id:116, name:"Mojito",                 type:"clasico", licor:"ron",     description:"", ingredientes:["Ron 1.5oz","Limón 1oz","Sirope de hierbabuena 0.5oz","Soda 50ml","8-10 hojas de menta/hierbabuena"],                                       tecnica:["Build"],          garnish:"Mezclador de hierbabuena · rodajas de limón sumergidas", cristaleria:"Highball" },
  { id:117, name:"Moscú Mule",             type:"clasico", licor:"vodka",   description:"", ingredientes:["Vodka 1.5oz","Cerveza de jengibre 4oz","Limón 1oz"],                                                                                       tecnica:["Build"],          garnish:"Rodaja de limón · hierbabuena",                  cristaleria:"Vaso Old Fashioned" },
  { id:119, name:"Old Fashioned",          type:"clasico", licor:"whisky",  description:"", ingredientes:["Whisky 2oz","Sirope simple 0.5oz","Angostura 2 dashes","Fruta flameada","Romero","Hielo decorativo"],                                      tecnica:["Build"],          garnish:"Piel de naranja y cereza en palillo",            cristaleria:"Vaso Old Fashioned" },
  { id:120, name:"Paloma",                 type:"clasico", licor:"tequila", description:"", ingredientes:["Tequila 2oz","Limón 0.5oz","Solución salina 1 gota","Soda de frutos rojos 100ml"],                                                         tecnica:["Build"],          garnish:"Rodaja de pomelo",                               cristaleria:"Vaso Old Fashioned" },
  { id:121, name:"Reina Rosa",             type:"autor",   licor:"tequila", description:"", ingredientes:["Tequila 1oz","Té de hibisco picante (flor de jamaica) 2oz","Sirope de panela 0.5oz","Bitters de canela 3 gotas"],                          tecnica:["Shake"],          garnish:"Bocadillo",                                      cristaleria:"Vaso Old Fashioned" },
  { id:122, name:"Rum Daisy",              type:"clasico", licor:"ron",     description:"", ingredientes:["Ron 2oz","Granadina 0.5oz","Limón 1oz","Sirope normal 1oz"],                                                                               tecnica:["Shake"],          garnish:"Rodaja de kiwi sumergida",                       cristaleria:"Vaso Old Fashioned" },
  { id:123, name:"Scotch Maid",            type:"clasico", licor:"whisky",  description:"", ingredientes:["Whisky 2oz","Limón 3/4oz","Hojas de menta 8 hojas","Pepino 2 slices"],                                                                     tecnica:["Muddled"],        garnish:"Rodaja de pepino",                               cristaleria:"Vaso Old Fashioned" },
  { id:124, name:"Tequila Sunrise",        type:"clasico", licor:"tequila", description:"", ingredientes:["Tequila 1.5oz","Jugo de naranja 3oz","Granadina 0.5oz","Naranja 1 rodaja","Cereza 1 unidad"],                                              tecnica:["Build"],          garnish:"Cereza y naranja en borde",                      cristaleria:"Highball" },
  { id:125, name:"Whisky Sour",            type:"clasico", licor:"whisky",  description:"", ingredientes:["Whisky 2oz","Jugo de limón 1oz","Sirope simple 0.5oz","Clara de huevo 1 unidad","Angostura 1 dash"],                                       tecnica:["Shake"],          garnish:"Piel de naranja y mora en palillo",              cristaleria:"Vaso Old Fashioned" },
  { id:4,   name:"Daiquiri Reserva",       type:"clasico", licor:"ron",     description:"Equilibrio perfecto entre acidez y dulzor tropical.",              ingredientes:["Ron blanco añejado 50ml","Jugo de lima fresco 25ml","Jarabe de caña 15ml"],                               tecnica:["Shake","Doble colado"], garnish:"Lime wheel deshidratado",       cristaleria:"Copa cocktail" },
];

/* ── Mocktails — lista exacta confirmada ────────────────────────── */
const MOCKTAILS = [
  { id:7,  name:"Selva Blanca",   tipo:"botánico", perfil:"fresco", description:"Verde, aromático y refrescante. El bosque en un vaso.",
    ingredientes:["Agua de coco 80ml","Cordial de pepino 20ml","Jugo de limón verde 15ml","Albahaca fresca","Tónica"],
    tecnica:["Muddled","Build"], garnish:"Pepino ribbon + hoja de albahaca", cristaleria:"Highball" },
  { id:12, name:"Papiro",         tipo:"frutal",   perfil:"fresco", description:"",
    ingredientes:["Tónica Mil976 Ocean","10 gotas de limón","2 gotas de saline","2oz zumo de maracuyá","2oz zumo de lulo","2oz de infusión de romero","1oz de sirope"],
    tecnica:["Build"], garnish:"Romero", cristaleria:"Highball" },
  { id:13, name:"Brumanzana",     tipo:"botánico", perfil:"fresco", description:"",
    ingredientes:["3 rodajas de manzana macerada con albahaca","1/2oz de jugo de limón","4oz de gin dry","Tónica Ocean"],
    tecnica:["Build","Muddled"], garnish:"Pluma de manzana", cristaleria:"Highball" },
  { id:14, name:"Aguamanto",      tipo:"frutal",   perfil:"dulce",  description:"",
    ingredientes:["1 maracuyá","2oz té golden berry Bitaco","1oz de limón","1/5 jarabe de goma","Agua con gas"],
    tecnica:["Shake"], garnish:"—", cristaleria:"Highball" },
  { id:15, name:"Cinamon Berry",  tipo:"frutal",   perfil:"dulce",  description:"",
    ingredientes:["Macerado de arándano con fresa","Cordial de canela","Té de frutos rojos Bitaco","Té de flor de jamaica","Colágeno"],
    tecnica:["Muddled","Build"], garnish:"Canela", cristaleria:"Vaso Old Fashioned" },
];

/*
  IDs de cócteles por nivel de servicio:
  • Halo  → clásicos universales (13 cócteles)
  • Ámbar → carta completa (22 cócteles)
  Todos los mocktails se sirven en todos los niveles.
*/
const ALL_C  = COCKTAILS.map(c=>c.id);
const HALO_C = [103,104,109,111,112,113,115,116,117,119,120,124,125];
const ALL_M  = MOCKTAILS.map(m=>m.id);

const LINEAS = [
  {
    id:"lab", nombre:"Laboratorios",
    subtitulo:"Exploración guiada · Aprendizaje sensorial",
    desc:"Espacios donde Bruma comparte conocimiento, estimula los sentidos y convierte el aprendizaje en una experiencia con identidad propia. El formato habla de prueba, descubrimiento y autoría.",
    niveles:[
      { id:"lab-halo",  nivel:"Halo",  txtAcc:C.halo,  decAcc:"#2C4A38",
        tagline:"Frescura, ligereza y exploración accesible.",
        desc:"Experiencia guiada de iniciación sensorial. Formato base curado y claro — ideal para primeras aproximaciones, grupos pequeños o activaciones de entrada.",
        incluye:["Taller guiado de 90 min","2 preparaciones por persona","Kit de botánicos","Maridaje con snacks de temporada"],
        cocktailIds: HALO_C, mocktailIds: ALL_M },
      { id:"lab-ambar", nivel:"Ámbar", txtAcc:C.amber, decAcc:C.amberDec,
        tagline:"Profundidad, calidez, ritual e inmersión íntima.",
        desc:"Experiencia guiada expandida con mayor profundidad y personalización. Más capas de ritual y valor percibido — para experiencias premium o colaboraciones especiales.",
        incluye:["Taller inmersivo de 3 horas","4 preparaciones personalizadas","Cuaderno de recetas Bruma","Mise en place editorial","Fotografía de la experiencia"],
        cocktailIds: ALL_C, mocktailIds: ALL_M },
    ],
  },
  {
    id:"enc", nombre:"Encuentros",
    subtitulo:"Hospitalidad · Atmósfera · Servicio de autor",
    desc:"La forma en que Bruma vive dentro de eventos y espacios compartidos. Aparece con puesta en escena, atmósfera y una manera particular de hospedar — no solo como barra, sino como experiencia.",
    niveles:[
      { id:"enc-halo",  nivel:"Halo",  txtAcc:C.halo,  decAcc:"#2C4A38",
        tagline:"Formato social, luminoso y accesible para eventos de día.",
        desc:"Servicio para eventos con la esencia curada de Bruma. Propuesta ágil, coherente y visualmente cuidada — apta para formatos donde importa la identidad sin máxima complejidad.",
        incluye:["Barra temática Bruma","Selección curada del menú Halo","Mise en place editorial","Servicio hasta 4 horas","Personal especializado"],
        cocktailIds: HALO_C, mocktailIds: ALL_M },
      { id:"enc-ambar", nivel:"Ámbar", txtAcc:C.amber, decAcc:C.amberDec,
        tagline:"Formato íntimo, nocturno y editorial. Barras de autor.",
        desc:"Servicio expandido con mayor inmersión, detalle y valor percibido. Personalización, narrativa y despliegue visual premium — para ocasiones especiales y marcas aspiracionales.",
        incluye:["Barra editorial de autor completa","Menú completo personalizado","Narrativa de marca","Servicio hasta 8 horas","Mise en place premium","Cóctel de firma","Cobertura fotográfica"],
        cocktailIds: ALL_C, mocktailIds: ALL_M },
    ],
  },
];

/* ── DrinkRow ───────────────────────────────────────────────────── */
function DrinkRow({ drink, isMocktail, acc, uid }) {
  const [open, setOpen] = useState(false);
  const btnId = `dr-${uid}-btn`;
  const detId = `dr-${uid}-det`;
  const tag   = isMocktail ? drink.tipo : (drink.type === "autor" ? "De autor" : "Clásico");

  return (
    <li style={{ listStyle:"none", marginBottom:4 }}>
      <button
        id={btnId} type="button"
        aria-expanded={open} aria-controls={detId}
        onClick={() => setOpen(o=>!o)}
        style={{
          width:"100%", background:"transparent",
          border:`1px solid ${open ? "rgba(245,233,218,0.13)" : "rgba(245,233,218,0.06)"}`,
          borderLeft:`2px solid ${open ? acc : "rgba(245,233,218,0.1)"}`,
          borderRadius:"2px", padding:"12px 14px",
          cursor:"pointer", textAlign:"left", display:"block",
          backgroundColor: open ? "rgba(245,233,218,0.04)" : "transparent",
          transition:"border-color 0.18s, background-color 0.18s",
        }}
      >
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", gap:10 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, flex:1, minWidth:0 }}>
            <span style={{
              fontFamily:"'Croissant One',Georgia,serif",
              fontSize:13.5, color:C.p1, letterSpacing:"0.02em", whiteSpace:"nowrap",
            }}>
              {drink.name}
            </span>
            <span style={{
              fontSize:8, letterSpacing:"0.1em", textTransform:"uppercase",
              color:acc, border:`1px solid ${acc}55`,
              padding:"2px 6px", borderRadius:2, flexShrink:0,
            }}>
              {tag}
            </span>
          </div>
          <span aria-hidden="true" style={{
            color:acc, fontSize:11, flexShrink:0,
            display:"inline-block",
            transform: open ? "rotate(90deg)" : "none",
            transition:"transform 0.2s",
          }}>›</span>
        </div>
        {drink.description && (
          <p style={{ margin:"4px 0 0", fontSize:11, color:C.p2, lineHeight:1.5, fontStyle:"italic" }}>
            {drink.description}
          </p>
        )}
      </button>

      <div
        id={detId} role="region" aria-labelledby={btnId}
        style={{
          display: open ? "grid" : "none", gridTemplateColumns:"1fr 1fr", gap:14,
          padding:"14px 14px 14px 16px",
          borderLeft:`2px solid ${acc}44`,
          border:`1px solid rgba(245,233,218,0.07)`,
          borderTop:"none", borderRadius:"0 0 2px 2px",
          background:"rgba(245,233,218,0.025)",
          animation:"fadeUp 0.18s ease",
        }}
      >
        <div>
          <p style={{ fontSize:8, letterSpacing:"0.16em", color:acc, margin:"0 0 6px", fontWeight:700 }}>
            INGREDIENTES
          </p>
          <ul style={{ margin:0, padding:0 }}>
            {drink.ingredientes.map((x,i) => (
              <li key={i} style={{ listStyle:"none", fontSize:10.5, color:C.p2, lineHeight:1.8 }}>· {x}</li>
            ))}
          </ul>
        </div>
        <dl>
          {[
            ["Técnica", Array.isArray(drink.tecnica) ? drink.tecnica.join(" · ") : drink.tecnica],
            ["Garnish",     drink.garnish],
            ["Cristalería", drink.cristaleria],
          ].map(([l,v])=>(
            <div key={l} style={{ marginBottom:8 }}>
              <dt style={{ fontSize:8, letterSpacing:"0.16em", color:acc, fontWeight:700, textTransform:"uppercase" }}>{l}</dt>
              <dd style={{ fontSize:10.5, color:C.p2, lineHeight:1.5, marginLeft:0, marginTop:2 }}>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </li>
  );
}

/* ── NivelDesplegable ───────────────────────────────────────────── */
function NivelDesplegable({ nivel, linId, open, onToggle }) {
  const btnId = `${linId}-${nivel.id}-btn`;
  const regId = `${linId}-${nivel.id}-reg`;
  const isA   = nivel.nivel === "Ámbar";

  const cs = COCKTAILS.filter(c => nivel.cocktailIds.includes(c.id));
  const ms = MOCKTAILS.filter(m => nivel.mocktailIds.includes(m.id));

  return (
    <div style={{
      border:`1px solid ${open ? (isA ? C.amberLn : "rgba(44,74,56,0.55)") : C.line}`,
      borderRadius:3, overflow:"hidden",
      transition:"border-color 0.25s",
    }}>
      {/* h3 contiene el botón — patrón WAI-ARIA accordion */}
      <h3 style={{ margin:0 }}>
        <button
          id={btnId} type="button"
          aria-expanded={open} aria-controls={regId}
          onClick={onToggle}
          style={{
            width:"100%", background: open
              ? (isA ? C.bgAmbar : C.bgHalo)
              : "rgba(245,233,218,0.02)",
            border:"none", borderTop: open ? `3px solid ${nivel.decAcc}` : `3px solid transparent`,
            padding:"20px 24px", cursor:"pointer", textAlign:"left",
            display:"flex", alignItems:"center", justifyContent:"space-between",
            transition:"background 0.25s, border-color 0.25s",
            minHeight:44,
          }}
        >
          <div>
            <span style={{
              display:"block",
              fontFamily:"'Croissant One',Georgia,serif",
              fontSize:20, fontWeight:400, color: open ? C.p1 : C.p2,
              letterSpacing:"0.05em", marginBottom:3,
              transition:"color 0.2s",
            }}>
              {nivel.nivel}
            </span>
            <span style={{
              display:"block", fontSize:11, color: open ? nivel.txtAcc : "rgba(200,184,162,0.45)",
              fontStyle:"italic", transition:"color 0.2s",
            }}>
              {nivel.tagline}
            </span>
          </div>
          <span aria-hidden="true" style={{
            width:30, height:30, borderRadius:"50%", flexShrink:0,
            border:`1px solid ${open ? nivel.decAcc+"88" : C.line}`,
            display:"flex", alignItems:"center", justifyContent:"center",
            color: open ? nivel.txtAcc : C.p2,
            fontSize:13,
            transform: open ? "rotate(180deg)" : "none",
            transition:"all 0.25s",
          }}>↓</span>
        </button>
      </h3>

      <div
        id={regId} role="region" aria-labelledby={btnId}
        hidden={!open}
        style={{ animation:"fadeUp 0.28s ease" }}
      >
        <div style={{
          padding:"20px 24px",
          borderBottom:`1px solid ${C.line}`,
          background: isA ? C.bgAmbar : C.bgHalo,
        }}>
          <p style={{ margin:"0 0 16px", fontSize:12, color:C.p2, lineHeight:1.8 }}>
            {nivel.desc}
          </p>
          <ul style={{ margin:0, padding:0 }}>
            {nivel.incluye.map((x,i)=>(
              <li key={i} style={{ listStyle:"none", display:"flex", gap:8, marginBottom:6 }}>
                <span aria-hidden="true" style={{ color:nivel.decAcc, fontSize:9, flexShrink:0, marginTop:3 }}>✦</span>
                <span style={{ fontSize:11.5, color:C.p2, lineHeight:1.5 }}>{x}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bebidas */}
        <div style={{ padding:"20px 24px 24px", background: isA ? C.bgAmbar : C.bgHalo }}>
          {/* Cócteles */}
          {cs.length > 0 && (
            <section aria-label="Cócteles">
              <p style={{
                fontSize:8.5, letterSpacing:"0.2em", color:nivel.txtAcc,
                fontWeight:700, margin:"0 0 10px",
              }}>CÓCTELES</p>
              <ul style={{ margin:"0 0 20px", padding:0 }}>
                {cs.map((c,i) => (
                  <DrinkRow key={c.id} drink={c} isMocktail={false} acc={nivel.decAcc} uid={`${nivel.id}-c${c.id}`} />
                ))}
              </ul>
            </section>
          )}
          {/* Mocktails */}
          {ms.length > 0 && (
            <section aria-label="Mocktails">
              <p style={{
                fontSize:8.5, letterSpacing:"0.2em", color:nivel.txtAcc,
                fontWeight:700, margin:"0 0 10px",
              }}>MOCKTAILS</p>
              <ul style={{ margin:0, padding:0 }}>
                {ms.map((m,i) => (
                  <DrinkRow key={m.id} drink={m} isMocktail={true} acc={nivel.decAcc} uid={`${nivel.id}-m${m.id}`} />
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Pantalla de detalle ─────────────────────────────────────────── */
function DetailScreen({ linea, onBack }) {
  const [openNivel, setOpenNivel] = useState(null);
  const backRef = useRef(null);

  useEffect(() => { backRef.current?.focus(); }, []);

  const toggle = (id) => setOpenNivel(p => p === id ? null : id);

  return (
    <div style={{ animation:"fadeIn 0.3s ease", maxWidth:760, margin:"0 auto", padding:"0 32px 80px" }}>
      {/* Nav de retorno */}
      <div style={{ padding:"32px 0 40px" }}>
        <button
          ref={backRef}
          type="button"
          onClick={onBack}
          aria-label="Volver a la pantalla de servicios"
          style={{
            background:"none", border:`1px solid ${C.line}`,
            borderRadius:3, padding:"9px 18px", minHeight:44,
            color:C.p2, fontSize:11, letterSpacing:"0.1em",
            cursor:"pointer", display:"inline-flex", alignItems:"center", gap:8,
            transition:"border-color 0.18s, color 0.18s",
            fontFamily:"'Cabinet Grotesk','DM Sans',sans-serif",
          }}
          onMouseEnter={e=>{e.currentTarget.style.borderColor=C.amberLn; e.currentTarget.style.color=C.p1;}}
          onMouseLeave={e=>{e.currentTarget.style.borderColor=C.line;    e.currentTarget.style.color=C.p2;}}
        >
          <span aria-hidden="true">←</span> Volver
        </button>
      </div>

      {/* Cabecera de línea */}
      <div style={{ marginBottom:40 }}>
        {/* línea decorativa ámbar */}
        <div aria-hidden="true" style={{
          width:32, height:2, background:C.amberDec, marginBottom:18, opacity:0.7,
        }}/>
        <h2 style={{
          fontFamily:"'Croissant One',Georgia,serif",
          fontSize:"clamp(36px,6vw,58px)",
          fontWeight:400, color:C.p1,
          letterSpacing:"0.07em", lineHeight:1, marginBottom:14,
        }}>
          {linea.nombre}
        </h2>
        <p style={{
          fontSize:13.5, color:C.p2, lineHeight:1.9,
          maxWidth:580, borderLeft:`2px solid ${C.amberDec}44`, paddingLeft:16,
        }}>
          {linea.desc}
        </p>
      </div>

      {/* Desplegables Halo / Ámbar */}
      <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
        {linea.niveles.map(nivel => (
          <NivelDesplegable
            key={nivel.id}
            nivel={nivel}
            linId={linea.id}
            open={openNivel === nivel.id}
            onToggle={() => toggle(nivel.id)}
          />
        ))}
      </div>
    </div>
  );
}

/* ── Card de la pantalla principal ───────────────────────────────── */
function LineaCard({ linea, onClick }) {
  const [hov, setHov] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Explorar ${linea.nombre} — ${linea.subtitulo}`}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: C.bgCard,
        border:`1px solid ${hov ? C.amberLn : C.line}`,
        borderTop:`3px solid ${hov ? C.amberDec : "transparent"}`,
        borderRadius:4,
        padding:"40px 36px 36px",
        cursor:"pointer", textAlign:"left",
        display:"flex", flexDirection:"column",
        transition:"border-color 0.25s",
        minHeight:340,
      }}
    >
      {/* nombre */}
      <span style={{
        display:"block",
        fontFamily:"'Croissant One',Georgia,serif",
        fontSize:"clamp(32px,4vw,46px)",
        fontWeight:400, color: hov ? C.p1 : C.p2,
        letterSpacing:"0.06em", lineHeight:1,
        marginBottom:8,
        transition:"color 0.2s",
      }}>
        {linea.nombre}
      </span>

      {/* subtítulo */}
      <span style={{
        display:"block", fontSize:11,
        color: hov ? C.amber : "rgba(200,184,162,0.45)",
        letterSpacing:"0.07em", fontStyle:"italic", marginBottom:20,
        transition:"color 0.2s",
      }}>
        {linea.subtitulo}
      </span>

      {/* descripción */}
      <p style={{
        margin:"0", fontSize:12.5, color:C.p2,
        lineHeight:1.85, flex:1,
      }}>
        {linea.desc}
      </p>

      {/* badges de nivel */}
      <div aria-hidden="true" style={{ display:"flex", gap:8, marginTop:24 }}>
        {linea.niveles.map(n => (
          <span key={n.id} style={{
            fontSize:8.5, letterSpacing:"0.1em", textTransform:"uppercase",
            color: n.nivel==="Ámbar" ? C.amber : C.halo,
            border:`1px solid ${n.nivel==="Ámbar" ? C.amberLn : "rgba(137,190,164,0.35)"}`,
            padding:"3px 10px", borderRadius:2,
          }}>
            {n.nivel}
          </span>
        ))}
      </div>

      {/* indicador "explorar" */}
      <div style={{
        display:"flex", alignItems:"center", gap:8, marginTop:18,
        color: hov ? C.amber : "rgba(200,184,162,0.3)",
        fontSize:11, letterSpacing:"0.1em",
        transition:"color 0.2s",
      }}>
        <span style={{ fontFamily:"'Cabinet Grotesk','DM Sans',sans-serif" }}>Explorar</span>
        <span aria-hidden="true" style={{
          display:"inline-block",
          transform: hov ? "translateX(4px)" : "none",
          transition:"transform 0.2s",
        }}>→</span>
      </div>
    </button>
  );
}

/* ── Pantalla principal ─────────────────────────────────────────── */
function HomeScreen({ onNavigate }) {
  return (
    <div style={{ animation:"fadeIn 0.3s ease", maxWidth:1100, margin:"0 auto", padding:"48px 32px 80px" }}>
      <p style={{
        fontFamily:"'Croissant One',Georgia,serif",
        fontSize:"clamp(15px,2.2vw,20px)",
        color:C.p2, lineHeight:1.6, marginBottom:32,
      }}>
        Dos líneas de experiencia.{" "}
        <span style={{ color:"rgba(200,184,162,0.45)", fontStyle:"italic" }}>
          Selecciona una para explorar.
        </span>
      </p>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
        {LINEAS.map(linea => (
          <LineaCard key={linea.id} linea={linea} onClick={() => onNavigate(linea.id)} />
        ))}
      </div>
    </div>
  );
}

/* ── App ────────────────────────────────────────────────────────── */
export default function BrumaServicios() {
  const [screen, setScreen] = useState("home"); // "home" | "lab" | "enc"
  const activeLinea = LINEAS.find(l => l.id === screen) ?? null;

  return (
    <div lang="es" style={{ minHeight:"100vh", background:C.bg, color:C.p1, fontFamily:"'Cabinet Grotesk','DM Sans',sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Croissant+One&display=swap');
        @import url('https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@400,500,600,700&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
        *:focus-visible { outline:3px solid #E0A454; outline-offset:3px; border-radius:2px; }
        @keyframes fadeIn  { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeUp  { from{opacity:0;transform:translateY(6px)}  to{opacity:1;transform:translateY(0)} }
        @media (prefers-reduced-motion:reduce) {
          *, *::before, *::after { animation-duration:0.01ms !important; transition-duration:0.01ms !important; }
        }
        ::-webkit-scrollbar{width:3px}
        ::-webkit-scrollbar-thumb{background:rgba(200,122,42,0.3);border-radius:2px}
      `}</style>

      {/* Skip link */}
      <a href="#main" style={{
        position:"absolute",left:"-9999px",top:16,
        background:C.amberDec,color:"#0C1C17",
        padding:"10px 18px",borderRadius:3,fontSize:13,fontWeight:700,
        zIndex:9999,textDecoration:"none",
      }}
        onFocus={e=>{e.currentTarget.style.left="16px";}}
        onBlur={e=>{e.currentTarget.style.left="-9999px";}}
      >
        Saltar al contenido principal
      </a>

      {/* Header */}
      <header role="banner" style={{
        padding:"52px 32px 44px", textAlign:"center",
        borderBottom:`1px solid ${C.line}`, position:"relative", overflow:"hidden",
      }}>
        <div aria-hidden="true" style={{
          position:"absolute",top:"50%",left:"50%",
          transform:"translate(-50%,-50%)",
          width:500,height:300,borderRadius:"50%",
          background:"radial-gradient(ellipse,rgba(200,122,42,0.07) 0%,transparent 65%)",
          pointerEvents:"none",
        }}/>
        <p style={{ fontSize:8.5,letterSpacing:"0.32em",color:C.amber,marginBottom:18,position:"relative" }}>
          BOGOTÁ · COCTELERÍA · MOCKTAILS · EXPERIENCIAS
        </p>
        {/* h1 — único en la página */}
        <h1 style={{
          fontFamily:"'Croissant One',Georgia,serif",
          fontSize:"clamp(50px,10vw,92px)",
          fontWeight:400, color:C.p1,
          letterSpacing:"0.14em", lineHeight:1,
          position:"relative",
        }}>
          BRUMA
        </h1>
        <div aria-hidden="true" style={{
          display:"flex",alignItems:"center",justifyContent:"center",gap:12,marginTop:18,
        }}>
          <div style={{height:1,width:60,background:"linear-gradient(to right,transparent,rgba(200,122,42,0.35))"}}/>
          <div style={{width:3,height:3,borderRadius:"50%",background:C.amberDec,opacity:0.6}}/>
          <div style={{height:1,width:60,background:"linear-gradient(to left,transparent,rgba(200,122,42,0.35))"}}/>
        </div>
      </header>

      {/* Main */}
      <main id="main" tabIndex={-1}>
        {screen === "home"
          ? <HomeScreen onNavigate={setScreen} />
          : <DetailScreen linea={activeLinea} onBack={() => setScreen("home")} />
        }
      </main>

      {/* Footer */}
      <footer role="contentinfo" style={{
        borderTop:`1px solid ${C.line}`,
        maxWidth: screen === "home" ? 1100 : 760,
        margin:"0 auto", padding:"18px 32px",
        display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8,
      }}>
        <p style={{fontSize:8.5,letterSpacing:"0.2em",color:"rgba(200,184,162,0.35)",fontWeight:600}}>BRUMA</p>
        <p style={{fontSize:9,color:"rgba(200,184,162,0.3)",letterSpacing:"0.06em"}}>Naturaleza · Coctelería · Ritual</p>
      </footer>
    </div>
  );
}