import logoOso   from "./assets/logo-oso.svg"
import logoBruma from "./assets/logo-bruma.svg"
import { useState, useEffect, useRef } from "react";

/*
  WCAG AAA — contraste verificado sobre #0C1C17
  #F5E9DA → 13.5:1  #C8B8A2 → 8.3:1  #E0A454 → 7.3:1  #89BEA4 → 7.6:1
*/
const C = {
  bg:      "#0C1C17", bgCard: "#0F2219",
  bgHalo:  "rgba(44,74,56,0.22)", bgAmbar: "rgba(200,122,42,0.06)",
  p1:      "#F5E9DA", p2: "#C8B8A2",
  amber:   "#E0A454", amberDec: "#C87A2A",
  halo:    "#89BEA4",
  line:    "rgba(245,233,218,0.08)", amberLn: "rgba(200,122,42,0.28)",
};
const font  = "'Cabinet Grotesk','DM Sans',sans-serif";
const fontT = "'Croissant One',Georgia,serif";

/* ── VIEWPORT HOOK ────────────────────────────────────────────── */
function useVP() {
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 1440);
  useEffect(() => {
    const fn = () => setW(window.innerWidth);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return {
    w,
    isMobile:  w < 834,
    isTablet:  w >= 834 && w < 1200,
    isDesktop: w >= 1200,
  };
}

/* ── DATOS ────────────────────────────────────────────────────── */
const COCKTAILS = [
  { id:102, name:"Bee's Knees",            type:"clasico", licor:"gin",     description:"", ingredientes:["Ginebra 2oz","Miel 3/4oz","Limón 1oz","Jugo de naranja 0.5oz"],                                                                       tecnica:["Shake"],          garnish:"Piel de naranja",                                cristaleria:"Copa Nick & Nora" },
  { id:103, name:"Blue Lagoon",            type:"clasico", licor:"vodka",   description:"", ingredientes:["Vodka 1oz","Curaçao azul 1oz","Limonada 4oz","Limón 1 wedge","Hielo 100gr"],                                                           tecnica:["Build"],          garnish:"Romero y piel de naranja",                       cristaleria:"Highball" },
  { id:104, name:"Boyarski",               type:"clasico", licor:"vodka",   description:"", ingredientes:["Granadina 1oz","Vodka 1oz","Tabasco 5 gotas"],                                                                                          tecnica:["Build"],          garnish:"—",                                              cristaleria:"Shot" },
  { id:106, name:"Bruma&Tonic Saborizado", type:"autor",   licor:"gin",     description:"", ingredientes:["Ginebra 2oz","Infusión de té (frutos verdes, amarillos, rojos) 1oz","Tónica","Sirope de sabores 0.5oz","Pieza de fruta"],                tecnica:["Build"],          garnish:"—",                                              cristaleria:"Copa balón" },
  { id:107, name:"Brumalain",              type:"autor",   licor:"whisky",  description:"", ingredientes:["Whisky 2oz","Ginger beer 1.5oz","Jugo de limón ahumado 1oz","Sirope de piña y canela 3/4oz"],                                           tecnica:["Build"],          garnish:"Astilla de canela",                              cristaleria:"Vaso Old Fashioned" },
  { id:109, name:"Caipiriña",              type:"clasico", licor:"ron",     description:"", ingredientes:["Ron 2oz","Limón 1 unidad","Sirope normal 0.5oz"],                                                                                        tecnica:["Muddled"],        garnish:"Rim de sal · rodaja en borde",                   cristaleria:"Vaso Old Fashioned" },
  { id:110, name:"Cantaritos",             type:"clasico", licor:"tequila", description:"", ingredientes:["Tequila 60ml","Jugo de naranja 15ml","Media lima","Medio limón","Soda de frutos rojos"],                                                 tecnica:["Build"],          garnish:"Rim de sal · rodajas de lima y limón",           cristaleria:"Vaso Old Fashioned" },
  { id:111, name:"Cosmopolitan",           type:"clasico", licor:"vodka",   description:"", ingredientes:["Vodka 1oz","Triple sec 0.5oz","Limón 0.5oz","Cranberry 1oz"],                                                                            tecnica:["Shake"],          garnish:"Cáscara de naranja · rodaja de limón",           cristaleria:"Copa cocktail" },
  { id:112, name:"Daiquiri",               type:"clasico", licor:"ron",     description:"", ingredientes:["Ron 2oz","Limón 1oz","Sirope normal 1oz","Jugo (fresa/maracuyá) 2oz"],                                                                   tecnica:["Shake"],          garnish:"Fruta del jugo",                                 cristaleria:"Copa Nick & Nora" },
  { id:113, name:"Dark and Stormy",        type:"clasico", licor:"ron",     description:"", ingredientes:["Ron 2oz","Cerveza de jengibre 100ml","Limón 1oz"],                                                                                       tecnica:["Build"],          garnish:"Rodaja de limón en borde",                       cristaleria:"Highball" },
  { id:114, name:"Manhattan",              type:"clasico", licor:"whisky",  description:"", ingredientes:["Whisky 2oz","Vermut rojo 1oz","Angostura 1 dash","Cereza 1 unidad"],                                                                     tecnica:["Stirred"],        garnish:"Mora en palillo",                                cristaleria:"Vaso Old Fashioned" },
  { id:115, name:"Margarita",              type:"clasico", licor:"tequila", description:"", ingredientes:["Tequila 2oz","Triple sec 1oz","Limón 1oz"],                                                                                              tecnica:["Shake"],          garnish:"Rim de tajín o sal · rodaja de limón",           cristaleria:"Copa margarita baja" },
  { id:116, name:"Mojito",                 type:"clasico", licor:"ron",     description:"", ingredientes:["Ron 1.5oz","Limón 1oz","Sirope de hierbabuena 0.5oz","Soda 50ml","8-10 hojas de menta/hierbabuena"],                                     tecnica:["Build"],          garnish:"Mezclador de hierbabuena · rodajas de limón sumergidas", cristaleria:"Highball" },
  { id:117, name:"Moscú Mule",             type:"clasico", licor:"vodka",   description:"", ingredientes:["Vodka 1.5oz","Cerveza de jengibre 4oz","Limón 1oz"],                                                                                     tecnica:["Build"],          garnish:"Rodaja de limón · hierbabuena",                  cristaleria:"Vaso Old Fashioned" },
  { id:119, name:"Old Fashioned",          type:"clasico", licor:"whisky",  description:"", ingredientes:["Whisky 2oz","Sirope simple 0.5oz","Angostura 2 dashes","Fruta flameada","Romero","Hielo decorativo"],                                    tecnica:["Build"],          garnish:"Piel de naranja y cereza en palillo",            cristaleria:"Vaso Old Fashioned" },
  { id:120, name:"Paloma",                 type:"clasico", licor:"tequila", description:"", ingredientes:["Tequila 2oz","Limón 0.5oz","Solución salina 1 gota","Soda de frutos rojos 100ml"],                                                       tecnica:["Build"],          garnish:"Rodaja de pomelo",                               cristaleria:"Vaso Old Fashioned" },
  { id:121, name:"Reina Rosa",             type:"autor",   licor:"tequila", description:"", ingredientes:["Tequila 1oz","Té de hibisco picante (flor de jamaica) 2oz","Sirope de panela 0.5oz","Bitters de canela 3 gotas"],                        tecnica:["Shake"],          garnish:"Bocadillo",                                      cristaleria:"Vaso Old Fashioned" },
  { id:122, name:"Rum Daisy",              type:"clasico", licor:"ron",     description:"", ingredientes:["Ron 2oz","Granadina 0.5oz","Limón 1oz","Sirope normal 1oz"],                                                                             tecnica:["Shake"],          garnish:"Rodaja de kiwi sumergida",                       cristaleria:"Vaso Old Fashioned" },
  { id:123, name:"Scotch Maid",            type:"clasico", licor:"whisky",  description:"", ingredientes:["Whisky 2oz","Limón 3/4oz","Hojas de menta 8 hojas","Pepino 2 slices"],                                                                   tecnica:["Muddled"],        garnish:"Rodaja de pepino",                               cristaleria:"Vaso Old Fashioned" },
  { id:124, name:"Tequila Sunrise",        type:"clasico", licor:"tequila", description:"", ingredientes:["Tequila 1.5oz","Jugo de naranja 3oz","Granadina 0.5oz","Naranja 1 rodaja","Cereza 1 unidad"],                                            tecnica:["Build"],          garnish:"Cereza y naranja en borde",                      cristaleria:"Highball" },
  { id:125, name:"Whisky Sour",            type:"clasico", licor:"whisky",  description:"", ingredientes:["Whisky 2oz","Jugo de limón 1oz","Sirope simple 0.5oz","Clara de huevo 1 unidad","Angostura 1 dash"],                                     tecnica:["Shake"],          garnish:"Piel de naranja y mora en palillo",              cristaleria:"Vaso Old Fashioned" },
  { id:4,   name:"Daiquiri Reserva",       type:"clasico", licor:"ron",     description:"Equilibrio perfecto entre acidez y dulzor tropical.", ingredientes:["Ron blanco añejado 50ml","Jugo de lima fresco 25ml","Jarabe de caña 15ml"],           tecnica:["Shake","Doble colado"], garnish:"Lime wheel deshidratado",                   cristaleria:"Copa cocktail" },
];
const MOCKTAILS = [
  { id:7,  name:"Selva Blanca",  tipo:"botánico", perfil:"fresco", description:"Verde, aromático y refrescante. El bosque en un vaso.",
    ingredientes:["Agua de coco 80ml","Cordial de pepino 20ml","Jugo de limón verde 15ml","Albahaca fresca","Tónica"],
    tecnica:["Muddled","Build"], garnish:"Pepino ribbon + hoja de albahaca", cristaleria:"Highball" },
  { id:12, name:"Papiro",        tipo:"frutal",   perfil:"fresco", description:"",
    ingredientes:["Tónica Mil976 Ocean","10 gotas de limón","2 gotas de saline","2oz zumo de maracuyá","2oz zumo de lulo","2oz de infusión de romero","1oz de sirope"],
    tecnica:["Build"], garnish:"Romero", cristaleria:"Highball" },
  { id:13, name:"Brumanzana",    tipo:"botánico", perfil:"fresco", description:"",
    ingredientes:["3 rodajas de manzana macerada con albahaca","1/2oz de jugo de limón","4oz de gin dry","Tónica Ocean"],
    tecnica:["Build","Muddled"], garnish:"Pluma de manzana", cristaleria:"Highball" },
  { id:14, name:"Aguamanto",     tipo:"frutal",   perfil:"dulce",  description:"",
    ingredientes:["1 maracuyá","2oz té golden berry Bitaco","1oz de limón","1/5 jarabe de goma","Agua con gas"],
    tecnica:["Shake"], garnish:"—", cristaleria:"Highball" },
  { id:15, name:"Cinamon Berry", tipo:"frutal",   perfil:"dulce",  description:"",
    ingredientes:["Macerado de arándano con fresa","Cordial de canela","Té de frutos rojos Bitaco","Té de flor de jamaica","Colágeno"],
    tecnica:["Muddled","Build"], garnish:"Canela", cristaleria:"Vaso Old Fashioned" },
];

const ALL_C  = COCKTAILS.map(c => c.id);
const HALO_C = [103,104,109,111,112,113,115,116,117,119,120,124,125];
const ALL_M  = MOCKTAILS.map(m => m.id);

const LINEAS = [
  {
    id:"lab", nombre:"Laboratorios",
    cardSubtitle: "Aprende, mezcla y descubre.",
    cardBody: "Nuestros Laboratorios son talleres de coctelería y mocktelería diseñados para grupos que quieren vivir la experiencia desde dentro. Aprenderás las herramientas, técnicas y secretos detrás de cada preparación mientras creas tus propias bebidas junto a nosotros.",
    cardItalic: "Ideal para amigos, celebraciones, equipos de trabajo o cualquier grupo que quiera compartir algo diferente.",
    cardCta: "Descubrir Laboratorios",
    niveles:[
      { id:"lab-halo",  nivel:"Halo",  txtAcc:C.halo,  decAcc:"#2C4A38",
        tagline:"Frescura, ligereza y exploración accesible.",
        desc:"Experiencia guiada de iniciación sensorial. Formato base curado y claro — ideal para primeras aproximaciones, grupos pequeños o activaciones de entrada.",
        incluye:["Taller guiado de 90 min","2 preparaciones por persona","Kit de botánicos","Maridaje con snacks de temporada"],
        cocktailIds:HALO_C, mocktailIds:ALL_M },
      { id:"lab-ambar", nivel:"Ámbar", txtAcc:C.amber, decAcc:C.amberDec,
        tagline:"Profundidad, calidez, ritual e inmersión íntima.",
        desc:"Experiencia guiada expandida con mayor profundidad y personalización. Más capas de ritual y valor percibido — para experiencias premium o colaboraciones especiales.",
        incluye:["Taller inmersivo de 3 horas","4 preparaciones personalizadas","Cuaderno de recetas Bruma","Mise en place editorial","Fotografía de la experiencia"],
        cocktailIds:ALL_C, mocktailIds:ALL_M },
    ],
  },
  {
    id:"enc", nombre:"Encuentros",
    cardSubtitle: "La barra como punto de encuentro.",
    cardBody: "Nuestros Encuentros llevan la experiencia Bruma a celebraciones, eventos privados y momentos especiales. Nos encargamos de la barra, las preparaciones y la atmósfera para que tú solo te ocupes de disfrutar junto a tus invitados.",
    cardItalic: "Cócteles, mocktails, hospitalidad y una puesta en escena cuidada al detalle para que cada brindis tenga sentido.",
    cardCta: "Descubrir Encuentros",
    niveles:[
      { id:"enc-halo",  nivel:"Halo",  txtAcc:C.halo,  decAcc:"#2C4A38",
        tagline:"Formato social, luminoso y accesible para eventos de día.",
        desc:"Servicio para eventos con la esencia curada de Bruma. Propuesta ágil, coherente y visualmente cuidada — apta para formatos donde importa la identidad sin máxima complejidad.",
        incluye:["Barra temática Bruma","Selección curada del menú Halo","Mise en place editorial","Servicio hasta 4 horas","Personal especializado"],
        cocktailIds:HALO_C, mocktailIds:ALL_M },
      { id:"enc-ambar", nivel:"Ámbar", txtAcc:C.amber, decAcc:C.amberDec,
        tagline:"Formato íntimo, nocturno y editorial. Barras de autor.",
        desc:"Servicio expandido con mayor inmersión, detalle y valor percibido. Personalización, narrativa y despliegue visual premium — para ocasiones especiales y marcas aspiracionales.",
        incluye:["Barra editorial de autor completa","Menú completo personalizado","Narrativa de marca","Servicio hasta 8 horas","Mise en place premium","Cóctel de firma","Cobertura fotográfica"],
        cocktailIds:ALL_C, mocktailIds:ALL_M },
    ],
  },
];

/* ── DRINK ROW ────────────────────────────────────────────────── */
function DrinkRow({ drink, isMocktail, acc, uid, isMobile }) {
  const [open, setOpen] = useState(false);
  const btnId = `dr-${uid}-btn`;
  const detId = `dr-${uid}-det`;
  const tag   = isMocktail ? drink.tipo : (drink.type === "autor" ? "De autor" : "Clásico");
  const tec   = Array.isArray(drink.tecnica) ? drink.tecnica.join(" · ") : drink.tecnica;

  return (
    <li style={{ listStyle:"none", marginBottom:5 }}> 
      <button id={btnId} type="button" aria-expanded={open} aria-controls={detId}
        onClick={() => setOpen(o => !o)}
        style={{
          width:"100%", background:"transparent",
          border:`1px solid ${open ? "rgba(245,233,218,0.14)" : "rgba(245,233,218,0.06)"}`,
          borderLeft:`2px solid ${open ? acc : "rgba(245,233,218,0.1)"}`,
          borderRadius:2, padding: isMobile ? "12px 12px" : "11px 14px",
          cursor:"pointer", textAlign:"left", display:"block",
          backgroundColor: open ? "rgba(245,233,218,0.04)" : "transparent",
          transition:"all 0.18s", minHeight:44,
        }}
      >

        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", gap:10 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, flex:1, minWidth:0, flexWrap: isMobile ? "wrap" : "nowrap" }}>
            <span style={{ fontFamily:fontT, fontSize: isMobile ? 14 : 13.5, color:C.p1, letterSpacing:"0.02em" }}>
              {drink.name}
            </span>
            <span style={{
              fontSize:8, letterSpacing:"0.1em", textTransform:"uppercase",
              color:acc, border:`1px solid ${acc}55`,
              padding:"2px 6px", borderRadius:2, flexShrink:0,
            }}>{tag}</span>
          </div>
          <span aria-hidden="true" style={{
            color:acc, fontSize:11, flexShrink:0,
            display:"inline-block",
            transform: open ? "rotate(90deg)" : "none",
            transition:"transform 0.2s",
          }}>›</span>
        </div>
        {drink.description && (
          <p style={{ margin:"4px 0 0", fontSize:11, color:C.p2, lineHeight:1.5, fontStyle:"italic", fontFamily:font }}>
            {drink.description}
          </p>
        )}
      </button>

      <div id={detId} role="region" aria-labelledby={btnId}
        style={{
          display: open ? "grid" : "none",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
          gap: isMobile ? 12 : 14,
          padding: isMobile ? "12px 12px" : "13px 14px",
          borderLeft:`2px solid ${acc}44`,
          border:`1px solid rgba(245,233,218,0.07)`,
          borderTop:"none", borderRadius:"0 0 2px 2px",
          background:"rgba(245,233,218,0.025)",
          animation:"fadeUp 0.18s ease",
        }}
      >
        <div>
          <p style={{ fontSize:8, letterSpacing:"0.16em", color:acc, margin:"0 0 6px", fontWeight:700, fontFamily:font }}>INGREDIENTES</p>
          <ul style={{ margin:0, padding:0 }}>
            {drink.ingredientes.map((x,i) => (
              <li key={i} style={{ listStyle:"none", fontSize:10.5, color:C.p2, lineHeight:1.8, fontFamily:font }}>· {x}</li>
            ))}
          </ul>
        </div>
        <dl style={{ margin:0 }}>
          {[["Técnica",tec],["Garnish",drink.garnish],["Cristalería",drink.cristaleria]].map(([l,v]) => (
            <div key={l} style={{ marginBottom:8 }}>
              <dt style={{ fontSize:8, letterSpacing:"0.16em", color:acc, fontWeight:700, textTransform:"uppercase", fontFamily:font }}>{l}</dt>
              <dd style={{ fontSize:10.5, color:C.p2, lineHeight:1.5, marginLeft:0, marginTop:2, fontFamily:font }}>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </li>
  );
}

/* ── NIVEL PANEL ──────────────────────────────────────────────── */
function NivelPanel({ nivel, linId, isMobile }) {
  const [drinkTab, setDrinkTab] = useState("cocktails");
  const panelId = `${linId}-${nivel.id}`;
  const cs = COCKTAILS.filter(c => nivel.cocktailIds.includes(c.id));
  const ms = MOCKTAILS.filter(m => nivel.mocktailIds.includes(m.id));
  const isAmbar = nivel.nivel === "Ámbar";

  return (
    <div style={{
      background: isAmbar ? C.bgAmbar : C.bgHalo,
      animation:"fadeUp 0.28s ease",
    }}>
      {/* Descripción */}
      <div style={{ padding: isMobile ? "16px 16px 14px" : "22px 28px 18px", borderBottom:`1px solid ${C.line}` }}>
        <p style={{ margin:"0 0 10px", fontSize:11.5, color:nivel.txtAcc, lineHeight:1.5, fontStyle:"italic", fontFamily:font,
          borderLeft:`1px solid ${nivel.decAcc}55`, paddingLeft:10 }}>
          {nivel.tagline}
        </p>
        <p style={{ margin:0, fontSize:12, color:C.p2, lineHeight:1.8, fontFamily:font }}>{nivel.desc}</p>
      </div>

      {/* Incluye */}
      <ul style={{ margin:0, padding: isMobile ? "14px 16px" : "16px 28px", borderBottom:`1px solid ${C.line}`, listStyle:"none" }}>
        {nivel.incluye.map((item,i) => (
          <li key={i} style={{ display:"flex", gap:8, marginBottom:7 }}>
            <span aria-hidden="true" style={{ color:nivel.decAcc, fontSize:9, flexShrink:0, marginTop:3 }}>✦</span>
            <span style={{ fontSize:11.5, color:C.p2, lineHeight:1.55, fontFamily:font }}>{item}</span>
          </li>
        ))}
      </ul>

      {/* Tabs: Cócteles / Mocktails */}
      <div style={{ padding: isMobile ? "14px 16px 20px" : "16px 28px 24px" }}>
        <div role="tablist" aria-label={`Bebidas ${nivel.nivel}`}
          style={{ display:"flex", borderBottom:`1px solid rgba(245,233,218,0.08)`, marginBottom:14 }}>
          {[
            { key:"cocktails", label:"Cócteles",  count:cs.length, tabId:`${panelId}-tc`, panId:`${panelId}-pc` },
            { key:"mocktails", label:"Mocktails", count:ms.length, tabId:`${panelId}-tm`, panId:`${panelId}-pm` },
          ].map(t => (
            <button key={t.key} id={t.tabId} type="button" role="tab"
              aria-selected={drinkTab === t.key} aria-controls={t.panId}
              onClick={() => setDrinkTab(t.key)}
              style={{
                background:"none", border:"none",
                borderBottom: drinkTab===t.key ? `2px solid ${nivel.decAcc}` : "2px solid transparent",
                color: drinkTab===t.key ? C.p1 : C.p2,
                padding: isMobile ? "8px 14px" : "9px 18px", minHeight:44,
                fontSize:10.5, fontWeight: drinkTab===t.key ? 700 : 400,
                letterSpacing:"0.1em", textTransform:"uppercase",
                cursor:"pointer", fontFamily:font, marginBottom:-1, transition:"all 0.18s",
              }}
            >
              {t.label}
              <span aria-hidden="true" style={{ marginLeft:5, fontSize:8.5,
                color: drinkTab===t.key ? nivel.txtAcc : "rgba(200,184,162,0.3)" }}>
                {t.count}
              </span>
            </button>
          ))}
        </div>

        <div id={`${panelId}-pc`} role="tabpanel" aria-labelledby={`${panelId}-tc`}
          style={{ display: drinkTab==="cocktails" ? "block" : "none" }}>
          <ul style={{ margin:0, padding:0 }}>
            {cs.map(c => <DrinkRow key={c.id} drink={c} isMocktail={false} acc={nivel.decAcc} uid={`${panelId}-c${c.id}`} isMobile={isMobile} />)}
          </ul>
        </div>
        <div id={`${panelId}-pm`} role="tabpanel" aria-labelledby={`${panelId}-tm`}
          style={{ display: drinkTab==="mocktails" ? "block" : "none" }}>
          <ul style={{ margin:0, padding:0 }}>
            {ms.map(m => <DrinkRow key={m.id} drink={m} isMocktail={true} acc={nivel.decAcc} uid={`${panelId}-m${m.id}`} isMobile={isMobile} />)}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ── DETAIL SCREEN ────────────────────────────────────────────── */
function DetailScreen({ linea, onBack, isMobile, isTablet }) {
  const [nivelIdx, setNivelIdx] = useState(0);
  const backRef = useRef(null);
  useEffect(() => { backRef.current?.focus(); }, []);

  const nivel = linea.niveles[nivelIdx];
  const pad   = isMobile ? "0 16px" : isTablet ? "0 28px" : "0 36px";
  const maxW  = isMobile ? "100%" : "800px";

  return (
    <div style={{ animation:"fadeIn 0.3s ease", maxWidth:maxW, margin:"0 auto", padding: isMobile ? "0 0 60px" : "0 0 80px" }}>
      {/* Nav volver */}
        <div style={{ padding: isMobile ? "20px 16px 28px" : "32px 36px 36px", maxWidth: isMobile ? "100%" : "800px", margin:"0 auto" }}>        
          <button ref={backRef} type="button" onClick={onBack}
          aria-label="Volver a la pantalla de servicios"
          style={{
            background:"none", border:`1px solid ${C.line}`, borderRadius:3,
            padding:"9px 18px", minHeight:44, color:C.p2,
            fontSize:11, letterSpacing:"0.1em", cursor:"pointer",
            display:"inline-flex", alignItems:"center", gap:8,
            transition:"border-color 0.18s, color 0.18s", fontFamily:font,
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor=C.amberLn; e.currentTarget.style.color=C.p1; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor=C.line;    e.currentTarget.style.color=C.p2; }}
        >
          <span aria-hidden="true">←</span> Volver
        </button>
      </div>

      {/* Cabecera de línea */}
      <div style={{ padding: isMobile ? "0 16px 24px" : `0 36px 32px` }}>
        <div aria-hidden="true" style={{ width:32, height:2, background:C.amberDec, marginBottom:18, opacity:0.7 }}/>
        <h2 style={{
          fontFamily:fontT,
          fontSize: isMobile ? "clamp(30px,8vw,42px)" : "clamp(34px,5vw,52px)",
          fontWeight:400, color:C.p1,
          letterSpacing:"0.07em", lineHeight:1, marginBottom:14,
        }}>{linea.nombre}</h2>
        <p style={{
          margin:0, fontSize: isMobile ? 12 : 13,
          color:C.p2, lineHeight:1.9, fontFamily:font,
          borderLeft:`2px solid ${C.amberDec}44`, paddingLeft:16,
        }}>{linea.desc}</p>
      </div>

      {/* Tabs: Halo / Ámbar */}
      <div style={{ padding: isMobile ? "0 16px" : "0 36px" }}>
        <div role="tablist" aria-label={`Niveles de ${linea.nombre}`}
          style={{
            display:"flex", gap:0,
            borderBottom:`1px solid rgba(245,233,218,0.1)`,
            marginBottom:0,
          }}
        >
          {linea.niveles.map((n, i) => {
            const isActive = nivelIdx === i;
            const isA      = n.nivel === "Ámbar";
            return (
              <button key={n.id} type="button" role="tab"
                aria-selected={isActive}
                aria-controls={`nivel-panel-${n.id}`}
                onClick={() => setNivelIdx(i)}
                style={{
                  background:"none", border:"none",
                  borderBottom: isActive
                    ? `3px solid ${isA ? C.amberDec : "#2C4A38"}`
                    : "3px solid transparent",
                  padding: isMobile ? "14px 20px" : "16px 28px",
                  minHeight:44, cursor:"pointer",
                  fontFamily:fontT,
                  fontSize: isMobile ? 18 : 22,
                  fontWeight:400, letterSpacing:"0.05em",
                  color: isActive ? C.p1 : C.p2,
                  transition:"all 0.2s",
                  marginBottom:-1,
                  display:"flex", alignItems:"center", gap:10,
                }}
              >
                {n.nivel}
                <span style={{
                  fontSize:8.5, letterSpacing:"0.1em", textTransform:"uppercase",
                  color: isActive ? (isA ? C.amber : C.halo) : "rgba(200,184,162,0.35)",
                  fontFamily:font, fontWeight:400,
                  display: isMobile ? "none" : "inline",
                }}>
                  {n.tagline.split(",")[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Panel del nivel activo */}
      <div id={`nivel-panel-${nivel.id}`} role="tabpanel"
        aria-labelledby={`nivel-tab-${nivel.id}`}
        key={nivel.id}
      >
        <NivelPanel nivel={nivel} linId={linea.id} isMobile={isMobile} />
      </div>
    </div>
  );
}

/* ── LINEA CARD (pantalla principal) ──────────────────────────── */
function LineaCard({ linea, onClick, isMobile }) {
  const [hov, setHov] = useState(false);
  return (
    <button type="button" onClick={onClick}
      aria-label={`Explorar ${linea.nombre}`}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: C.bgCard,
        border:`1px solid ${hov ? C.amberLn : C.line}`,
        borderTop:`3px solid ${hov ? C.amberDec : "transparent"}`,
        borderRadius:4, padding: isMobile ? "28px 24px 24px" : "36px 32px 32px",
        cursor:"pointer", textAlign:"left",
        display:"flex", flexDirection:"column", gap:0,
        transition:"border-color 0.25s", width:"100%",
      }}
    >
      <span style={{ display:"block", fontFamily:fontT,
        fontSize: isMobile ? "clamp(26px,6vw,34px)" : "clamp(28px,3vw,38px)",
        fontWeight:400, color: hov ? C.p1 : C.p2,
        letterSpacing:"0.06em", lineHeight:1, marginBottom:12,
        transition:"color 0.2s" }}>
        {linea.nombre}
      </span>
      <span style={{ display:"block", fontFamily:font, fontWeight:600,
        fontSize: isMobile ? 14 : 15, color: hov ? C.p1 : C.p2,
        letterSpacing:"0.01em", marginBottom:14, transition:"color 0.2s" }}>
        {linea.cardSubtitle}
      </span>
      <p style={{ margin:"0 0 14px", fontSize: isMobile ? 12.5 : 13, color:C.p2,
        lineHeight:1.85, fontFamily:font, fontWeight:400 }}>
        {linea.cardBody}
      </p>
      <p style={{ margin:"0 0 24px", fontSize: isMobile ? 11.5 : 12,
        color:"rgba(200,184,162,0.6)", lineHeight:1.7, fontFamily:font,
        fontStyle:"italic", flex:1 }}>
        {linea.cardItalic}
      </p>
      <div style={{ display:"flex", alignItems:"center", gap:8,
        color: hov ? C.amber : "rgba(200,184,162,0.35)",
        fontSize:12, letterSpacing:"0.08em", transition:"color 0.2s", fontFamily:font }}>
        <span>→</span>
        <span style={{ fontWeight: hov ? 600 : 400 }}>{linea.cardCta}</span>
      </div>
    </button>
  );
}

/* ── HOME SCREEN ─────────────────────────────────────────────── */
function HomeScreen({ onNavigate, isMobile, isTablet }) {
  const px   = isMobile ? 20 : isTablet ? 32 : 48;
  const maxW = isMobile ? "100%" : isTablet ? 900 : 1100;
  return (
    <div style={{ maxWidth:maxW, margin:"0 auto", padding:`40px ${px}px 80px`, animation:"fadeIn 0.3s ease" }}>

      {/* Bloque de copy introductorio */}
      <div style={{ marginBottom:48 }}>
        <p style={{ fontFamily:font, fontSize: isMobile ? 13 : 14, color:C.p2,
          lineHeight:1.85, marginBottom:20 }}>
          No servimos únicamente cócteles. Creamos escenarios para que ocurran buenos momentos. A veces alrededor de una barra. Otras veces detrás de ella.
        </p>
        <p style={{ fontFamily:font, fontWeight:600, fontSize: isMobile ? 13.5 : 14.5,
          color:C.p1, lineHeight:1.7 }}>
          Por eso diseñamos dos formas de vivir Bruma: Laboratorios para aprender y crear, y Encuentros para celebrar y compartir.
        </p>
      </div>

      {/* Cards */}
      <div style={{ display:"grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
        gap: isMobile ? 14 : 16, marginBottom:56 }}>
        {LINEAS.map(linea => (
          <LineaCard key={linea.id} linea={linea} onClick={() => onNavigate(linea.id)} isMobile={isMobile} />
        ))}
      </div>

      {/* Cierre poético */}
      <div style={{ borderTop:`1px solid ${C.line}`, paddingTop:40 }}>
        <p style={{ fontFamily:font, fontSize: isMobile ? 13 : 14, color:C.p2,
          lineHeight:1.85, marginBottom:20 }}>
          Todo encuentro deja algo.<br/>
          Una conversación que continúa.<br/>
          Una receta que se recuerda.<br/>
          Una amistad que comienza.<br/>
          Una historia que merece volver a contarse.<br/>
          <br/>
          <span style={{ color:"rgba(200,184,162,0.4)" }}>
            En Bruma creemos que los mejores momentos son efímeros, pero no por eso desaparecen.
          </span>
        </p>
      </div>
    </div>
  );
}

/* ── APP ──────────────────────────────────────────────────────── */
export default function BrumaServicios() {
  const [screen, setScreen] = useState("home");
  const { isMobile, isTablet, isDesktop } = useVP();
  const activeLinea = LINEAS.find(l => l.id === screen) ?? null;
  const px = isMobile ? 16 : isTablet ? 28 : 40;
  const maxW = isMobile ? "100%" : isTablet ? 900 : 1140;

  return (
    <div lang="es" style={{ minHeight:"100vh", background:C.bg, color:C.p1, fontFamily:font }}>
      <style>{`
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
        position:"absolute",left:"-9999px",top:16,zIndex:9999,
        background:C.amberDec,color:"#0C1C17",
        padding:"10px 18px",borderRadius:3,fontSize:13,fontWeight:700,textDecoration:"none",
      }}
        onFocus={e=>{ e.currentTarget.style.left="16px"; }}
        onBlur={e=>{  e.currentTarget.style.left="-9999px"; }}
      >
        Saltar al contenido principal
      </a>

      {/* ── HEADER ── */}
      <header role="banner" style={{
        padding: isMobile ? "40px 16px 32px" : isTablet ? "52px 28px 44px" : "60px 40px 52px",
        textAlign:"center", borderBottom:`1px solid ${C.line}`,
        position:"relative", overflow:"hidden",
      }}>
        <div aria-hidden="true" style={{
          position:"absolute",top:"50%",left:"50%",
          transform:"translate(-50%,-50%)",
          width:500,height:300,borderRadius:"50%",
          background:"radial-gradient(ellipse,rgba(200,122,42,0.07) 0%,transparent 65%)",
          pointerEvents:"none",
        }}/>
        <div style={{ position:"relative", zIndex:1 }}>
          <p style={{
            fontSize:8.5, letterSpacing:"0.32em", color:C.amber, marginBottom:20, fontFamily:font,
          }}>
            BOGOTÁ · COCTELERÍA · MOCKTAILS · EXPERIENCIAS
          </p>

        
          <div style={{ display:"flex", alignItems:"center", justifyContent:"center",
          gap: isMobile ? 16 : 24, marginBottom:20 }}>
          <img src={logoOso}   alt="Logo Brumi" height={isMobile ? 72 : 104} />
          <img src={logoBruma} alt="Logotipo BRUMA" height={isMobile ? 52 : 76} />
        </div>

        
          <h1 style={{
            fontFamily:fontT,
            fontSize: isMobile ? "clamp(40px,10vw,64px)" : isTablet ? "clamp(52px,8vw,80px)" : "clamp(60px,6vw,92px)",
            fontWeight:400, color:C.p1,
            letterSpacing:"0.14em", lineHeight:1,
               display: "none",                                                 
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
        </div>
      </header>

      {/* ── MAIN ── */}
      <main id="main" tabIndex={-1}>
        {screen === "home"
          ? <HomeScreen onNavigate={setScreen} isMobile={isMobile} isTablet={isTablet} />
          : <DetailScreen linea={activeLinea} onBack={() => setScreen("home")}
              isMobile={isMobile} isTablet={isTablet} />
        }
      </main>

      {/* ── FOOTER ── */}
      <footer role="contentinfo" style={{
        maxWidth:maxW, margin:"0 auto",
        padding:`18px ${px}px`,
        borderTop:`1px solid ${C.line}`,
        display:"flex", justifyContent:"space-between",
        alignItems:"center", flexWrap:"wrap", gap:8,
      }}>
        <p style={{ fontSize:8.5, letterSpacing:"0.2em", color:"rgba(200,184,162,0.3)", fontWeight:600, fontFamily:font }}>BRUMA</p>
        <p style={{ fontSize:9, color:"rgba(200,184,162,0.25)", letterSpacing:"0.06em", fontFamily:font }}>Naturaleza · Coctelería</p>
      </footer>
    </div>
  );
}