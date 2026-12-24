/* ============================================================================
   CASTRA HEROUM — TOWER DEFENCE: KAARTJE IN HET LATIJN BIJ EEN NIEUWE VIJAND (zoals de vijandkaarten in Kingdom Rush)
   ----------------------------------------------------------------------------
   Verschijnt een vijandsoort (vorm) voor het eerst op het veld, dan pauzeert het gevecht en komt er een kaartje:
   plaatje, naam, soort en volk, een korte zin in eenvoudig Latijn (tikbaar, met vertaling) en een tip welke soldaten er
   extra schade tegen doen. Gezien = CASTRA.seenTD["h:"+vorm-id]. De zinnen staan ook in de codex (CASTRA_CODEX_LORE).
   Alleen solo (niet Colosseum of Legio). Gebruikt het uitlegvenster van castra-roles.js (soort "hostis"). Laadt NA castra-tdheroic.js.
   ============================================================================ */
const CASTRA_HOSTIS_LORE = {
  rom_hastatus:["De hastatus is een Romeinse soldaat. Hij draagt een werpspeer en een schild.","De hastatus is een Romeinse soldaat. Hij draagt een werpspeer en een schild."],
  rom_eques:["De Romeinse ruiter komt op een snel paard.","De Romeinse ruiter komt op een snel paard."],
  rom_veles:["De veles is jong. Hij werpt lichte speren van ver.","De veles is jong. Hij werpt lichte speren van ver."],
  rom_princeps:["De princeps is een sterke soldaat. Hij vecht in de tweede linie.","De princeps is een sterke soldaat. Hij vecht in de tweede linie."],
  myt_satyrus:["De sater heeft horens en een staart. Hij danst in de bossen.","De sater heeft horens en een staart. Hij danst in de bossen."],
  rom_funditor:["De slingeraar werpt stenen met een slinger.","De slingeraar werpt stenen met een slinger."],
  rom_decurio:["Decurio decem equites ducit.","De decurio leidt tien ruiters."],
  rom_optio:["De optio helpt de centurio. Hij houdt de soldaten in het gelid.","De optio helpt de centurio. Hij houdt de soldaten in het gelid."],
  rom_capsarius:["De capsarius is een arts. Hij verzorgt de wonden van de soldaten.","De capsarius is een arts. Hij verzorgt de wonden van de soldaten."],
  gla_murmillo:["De murmillo draagt een grote helm met een vis erop.","De murmillo draagt een grote helm met een vis erop."],
  gla_retiarius:["De retiarius heeft een net en een drietand.","De retiarius heeft een net en een drietand."],
  gla_thraex:["De Thraciër draagt een krom zwaard en een klein schild.","De Thraciër draagt een krom zwaard en een klein schild."],
  gla_secutor:["Secutor retiarium sequitur.","De secutor achtervolgt de retiarius."],
  gla_dimachaerus:["De dimachaerus vecht met twee zwaarden.","De dimachaerus vecht met twee zwaarden."],
  gla_essedarius:["De essedarius vecht vanaf een strijdwagen.","De essedarius vecht vanaf een strijdwagen."],
  gla_primuspalus:["De primus palus is de beste gladiator van de school.","De primus palus is de beste gladiator van de school."],
  gla_hoplomachus:["De hoplomachus draagt een speer en een rond schild.","De hoplomachus draagt een speer en een rond schild."],
  gla_rudiarius:["De rudiarius is vrij. Nu leert hij andere gladiatoren vechten.","De rudiarius is vrij. Nu leert hij andere gladiatoren vechten."],
  gal_gaesatus:["Gaesatus sine lorica pugnat.","De gaesatus vecht zonder harnas."],
  gal_equesgallus:["De Gallische ruiter heeft een snel paard.","De Gallische ruiter heeft een snel paard."],
  gal_bardus:["De bard zingt liederen en moedigt de Galliërs aan.","De bard zingt liederen en moedigt de Galliërs aan."],
  gal_bellatorgallus:["De Gallische krijger draagt een groot zwaard.","De Gallische krijger draagt een groot zwaard."],
  ger_frameatus:["De frameatus draagt een framea. Een framea is een Germaanse speer.","De frameatus draagt een framea. Een framea is een Germaanse speer."],
  ger_equesgermanus:["Eques Germanus per silvas celeriter equitat.","De Germaanse ruiter rijdt snel door de bossen."],
  gal_equesnobilis:["Eques nobilis dives est et arma pulchra habet.","De adellijke ruiter is rijk en heeft mooie wapens."],
  gal_druida:["De druïde is de priester van de Galliërs. Hij vereert de goden.","De druïde is de priester van de Galliërs. Hij vereert de goden."],
  ger_centenus:["De centenus vecht samen met honderd kameraden.","De centenus vecht samen met honderd kameraden."],
  gal_soldurius:["De soldurius laat zijn aanvoerder nooit in de steek.","De soldurius laat zijn aanvoerder nooit in de steek."],
  ger_batavus:["De Bataaf zwemt met zijn paard door rivieren.","De Bataaf zwemt met zijn paard door rivieren."],
  ger_saga:["Saga sapiens est et futura videt.","De zieneres is wijs en ziet de toekomst."],
  ger_comes:["Comes ducem Germanum semper defendit.","De gezel verdedigt de Germaanse aanvoerder altijd."],
  ger_vatesgermana:["Vates Germana deos interrogat.","De Germaanse zieneres ondervraagt de goden."],
  myt_draco:["De draak spuwt vuur uit zijn bek.","De draak spuwt vuur uit zijn bek."],
  gra_epilectus:["De epilectus is een uitgekozen Griekse soldaat.","De epilectus is een uitgekozen Griekse soldaat."],
  gra_toxota:["De toxota schiet pijlen met een boog.","De toxota schiet pijlen met een boog."],
  gra_prodromus:["De prodromus rijdt voor het leger uit.","De prodromus rijdt voor het leger uit."],
  gra_peltasta:["De peltast heeft een klein schild en werpspiesen.","De peltast heeft een klein schild en werpspiesen."],
  myt_silenus:["Silenus is een oude man en houdt van wijn.","Silenus is een oude man en houdt van wijn."],
  myt_gryps:["De griffioen heeft het lijf van een leeuw en de vleugels van een adelaar.","De griffioen heeft het lijf van een leeuw en de vleugels van een adelaar."],
  gra_lochagus:["De lochagos leidt een groep Griekse soldaten.","De lochagos leidt een groep Griekse soldaten."],
  spa_spartiates:["Een Spartaan vlucht nooit.","Een Spartaan vlucht nooit."],
  spa_sciritas:["Sciritas in montibus habitat et celeriter currit.","De Sciriet woont in de bergen en rent snel."],
  spa_perioecus:["De perioike woont in de buurt van Sparta.","De perioike woont in de buurt van Sparta."],
  spa_trecentus:["Hij is een van de driehonderd Spartanen.","Hij is een van de driehonderd Spartanen."],
  spa_polemarchus:["De polemarch is een Spartaanse legeraanvoerder.","De polemarch is een Spartaanse legeraanvoerder."],
  tro_propugnator:["De verdediger beschermt de muren van Troje.","De verdediger beschermt de muren van Troje."],
  tro_bellatorcurru:["De wagenstrijder rijdt op een strijdwagen het gevecht in.","De wagenstrijder rijdt op een strijdwagen het gevecht in."],
  tro_sagittariuslyciu:["Sagittarius Lycius Troianos adiuvat.","De Lycische boogschutter helpt de Trojanen."],
  tro_custospergami:["De bewaker van Pergamon beschermt de burcht van Troje.","De bewaker van Pergamon beschermt de burcht van Troje."],
  myt_harpyia:["De harpij heeft het hoofd van een vrouw en de vleugels van een vogel.","De harpij heeft het hoofd van een vrouw en de vleugels van een vogel."],
  ama_sagittaria:["De Amazone-boogschutter vecht goed met haar boog.","De Amazone-boogschutter vecht goed met haar boog."],
  ama_peltastaamazon:["De Amazone-peltast draagt een maanvormig schild.","De Amazone-peltast draagt een maanvormig schild."],
  ama_sagittariaequest:["De bereden boogschutter schiet pijlen vanaf haar paard.","De bereden boogschutter schiet pijlen vanaf haar paard."],
  ama_securifera:["De bijldraagster draagt een dubbele bijl.","De bijldraagster draagt een dubbele bijl."],
  myt_equusalatus:["Het gevleugelde paard vliegt door de lucht.","Het gevleugelde paard vliegt door de lucht."],
  per_sparabara:["De sparabara heeft een groot schild van vlechtwerk.","De sparabara heeft een groot schild van vlechtwerk."],
  per_equespersa:["De Perzische ruiter rijdt over de wijde vlakten.","De Perzische ruiter rijdt over de wijde vlakten."],
  per_magus:["De magiër is een Perzische priester. Hij bewaakt het heilige vuur.","De magiër is een Perzische priester. Hij bewaakt het heilige vuur."],
  per_sagittariusscyth:["De Skythische boogschutter schiet vanaf zijn paard pijlen naar achteren.","De Skythische boogschutter schiet vanaf zijn paard pijlen naar achteren."],
  per_immortalis:["Er zijn altijd tienduizend Onsterfelijken.","Er zijn altijd tienduizend Onsterfelijken."],
  per_cataphractus:["De cataphract en zijn paard dragen een ijzeren harnas.","De cataphract en zijn paard dragen een ijzeren harnas."],
  per_archimagus:["De aartsmagiër is de leider van de magiërs.","De aartsmagiër is de leider van de magiërs."],
  per_melophorus:["De melophoros bewaakt de koning van de Perzen.","De melophoros bewaakt de koning van de Perzen."],
  per_clibanarius:["De clibanarius is helemaal met ijzer bedekt.","De clibanarius is helemaal met ijzer bedekt."],
  aeg_machimus:["De machimos is een Egyptische soldaat.","De machimos is een Egyptische soldaat."],
  aeg_sagittariusaegyp:["De Egyptische boogschutter woont bij de Nijl.","De Egyptische boogschutter woont bij de Nijl."],
  aeg_aurigaaegyptius:["De wagenmenner bestuurt een snelle strijdwagen.","De wagenmenner bestuurt een snelle strijdwagen."],
  aeg_scriba:["Scriba litteras scribit et numerat.","De schrijver schrijft en telt."],
  aeg_satelles:["Satelles pharaonem comitatur.","De lijfwacht begeleidt de farao."],
  aeg_sagittariusnubiu:["De Nubische boogschutter vecht met een lange boog.","De Nubische boogschutter vecht met een lange boog."],
  aeg_bellatorcurruaeg:["De Egyptische wagenstrijder werpt een speer vanaf zijn wagen.","De Egyptische wagenstrijder werpt een speer vanaf zijn wagen."],
  aeg_sacerdosisidis:["De priesteres van Isis vereert de godin Isis.","De priesteres van Isis vereert de godin Isis."],
  aeg_custospharaonis:["De bewaker van de farao slaapt nooit.","De bewaker van de farao slaapt nooit."],
  car_libyus:["De Libiër vecht voor Carthago.","De Libiër vecht voor Carthago."],
  car_funditorbalearic:["De Balearische slingeraar komt van de eilanden. Hij werpt stenen ver weg.","De Balearische slingeraar komt van de eilanden. Hij werpt stenen ver weg."],
  car_equesnumida:["Eques Numida sine freno equitat.","De Numidische ruiter rijdt zonder teugel."],
  car_veteranuslibyus:["Veteranus Libyus multa bella vidit.","De Libische veteraan heeft veel oorlogen gezien."],
  car_elephantusbellic:["Elephantus magnus est et omnia calcat.","De olifant is groot en vertrapt alles."],
  car_numidanobilis:["Numida nobilis equites Numidas ducit.","De Numidische edelman leidt de Numidische ruiters."],
  car_elephantusturrit:["De torenolifant draagt een toren met soldaten.","De torenolifant draagt een toren met soldaten."],
  car_milessacer:["Miles sacer Carthaginem defendit.","De heilige soldaat verdedigt Carthago."],
};
// ook in de codex tonen (bestaande teksten blijven)
if(typeof CASTRA_CODEX_LORE!=="undefined") Object.keys(CASTRA_HOSTIS_LORE).forEach(id=>{ if(!CASTRA_CODEX_LORE[id]) CASTRA_CODEX_LORE[id] = { la:CASTRA_HOSTIS_LORE[id][0], nl:CASTRA_HOSTIS_LORE[id][1] }; });
function castraHostisLore(id){
  const L = CASTRA_HOSTIS_LORE[id]; if(L) return { la:L[0], nl:L[1] };
  const C = typeof CASTRA_CODEX_LORE!=="undefined" && CASTRA_CODEX_LORE[id]; if(C) return C;
  const f = CASTRA_FORMS[id], t = f && CASTRA_TYPE_LA[f.type];
  return f ? { la:f.nm+" "+(t ? t.sg : "hostis")+" est.", nl:f.nm+" is een "+(t ? t.nl_sg : "vijand")+"." } : { la:"Dit is een nieuwe vijand.", nl:"Dit is een nieuwe vijand." };
}
// Welke soort soldaat doet extra schade tegen dit type (castraPTypeMul: wie "beats" heeft, wint).
function castraHostisCounter(type){ const k = Object.keys(CASTRA_TYPES).find(x=>CASTRA_TYPES[x].beats===type); return k || null; }
function castraHostisInfo(id){
  const f = CASTRA_FORMS[id] || { nm:id, type:"inf", volk:"rom", tier:1 }, t = CASTRA_TYPE_LA[f.type] || { sg:f.type, nl_sg:f.type }, lore = castraHostisLore(id);
  const c = castraHostisCounter(f.type), ct = c && CASTRA_TYPE_LA[c], fk = CASTRA_FOLKS[f.volk];
  const beats = CASTRA_TYPES[f.type] && CASTRA_TYPES[f.type].beats, bt = beats && CASTRA_TYPE_LA[beats];
  const tip = (ct ? "Tip: "+ct.nl_pl+" doen extra schade tegen "+t.nl_pl+"." : f.type==="myth" ? "Tip: mythische wezens zijn sterk en slaan hard op het fort. Versla ze vóór ze aankomen." : "Tip: hulptroepen helpen de andere vijanden. Versla ze eerst.")
    + (bt ? " Pas op: zij doen zelf extra schade tegen jouw "+bt.nl_pl+"." : "")
    + ((typeof CASTRA_P_FLY!=="undefined" && CASTRA_P_FLY.lines.indexOf(id)>=0) ? " 🪽 Vliegt: voetvolk en ruiters kunnen er niet bij, boogschutters, hulptroepen, mythische soldaten en het fort wel." : "");
  return { f, t, lore, tip, folk: fk ? fk.nm : "" };
}
// Het kaartje (in het uitlegvenster van castra-roles.js).
function castraHostisCard(it, many){
  const I = castraHostisInfo(it.id), f = I.f;
  const pic = (typeof castraTdFrameHTML==="function" && typeof castraPLook==="function")
    ? castraTdFrameHTML(it.id, "idle", 72, castraAvatarHTML(castraPLook(it.id), "down", 1, 72)) : "";
  return `<div style="display:flex;gap:12px;align-items:flex-start;margin:8px 0;padding:8px;border:2px solid #8a2a1f;border-radius:12px;background:linear-gradient(rgba(140,40,30,.10),rgba(140,40,30,.02))${many?";margin-bottom:10px":""}">
    <div style="flex:0 0 72px;height:72px;position:relative;border-radius:10px;background:radial-gradient(circle,rgba(255,255,255,.5),rgba(0,0,0,.08));overflow:hidden">${pic}</div>
    <div style="flex:1;min-width:0">
      <div style="font-size:21px;font-weight:bold;line-height:1.15">${esc(f.nm)}</div>
      <div style="font-size:13px;opacity:.8;margin-bottom:4px">${esc(I.t.sg)} · ${esc(I.t.nl_sg)}${I.folk ? " · "+esc(I.folk) : ""} · tier ${f.tier||1}</div>
      <div style="font-size:18px">${castraLaHTML(I.lore.la, I.lore.nl, "hostis_"+it.id)}</div>
      <div style="font-size:14px;margin-top:6px">${esc(I.tip)}</div></div></div>`;
}
// eerste verschijning: in de rij van het uitlegvenster (pauzeert het gevecht)
function castraHostisSeen(id){ return !!castraTDSeen()["h:"+id]; }
function castraBIntroHostis(id){
  const B = CASTRA_B; if(!B || B.legio || B.endless || castraHostisSeen(id)) return false;
  B.introQ = B.introQ || []; if(B.introQ.some(x=>x.k==="hostis" && x.id===id)) return true;
  B.introQ.push({ k:"hostis", id }); B.paused = true;
  if(!document.getElementById("cbIntro")) castraBIntroNext();
  return true;
}
const _castraPStepHostis0 = castraPStep;
castraPStep = function(sim){
  _castraPStepHostis0.apply(this, arguments);
  const B = (typeof CASTRA_B!=="undefined") ? CASTRA_B : null; if(!B || B.sim!==sim || B.legio || B.endless || !CASTRA) return;
  const seen = B.hostisSeen || (B.hostisSeen = {});
  sim.enemies.forEach(e=>{ if(seen[e.line]) return; seen[e.line] = 1; if(!castraHostisSeen(e.line)) castraBIntroHostis(e.line); });
};
Object.assign(CASTRA_GLOSS, { "acie":"linie (6e naamval)", "agmen":"groep, colonne", "alios":"andere (4e naamval mv.)", "animat":"moedigt aan", "arcem":"burcht (4e naamval)", "arcu":"met een boog", "avis":"van een vogel",
  "bella":"oorlogen (4e naamval mv.)", "belli":"van de oorlog", "caelum":"lucht, hemel (4e naamval)", "calcat":"vertrapt", "campis":"vlakten (6e naamval mv.)", "canit":"zingt", "carthagine":"Carthago (6e naamval)",
  "carthaginem":"Carthago (4e naamval)", "caudam":"staart (4e naamval)", "celeri":"snel (6e naamval)", "centurionem":"centurio (4e naamval)", "colit":"vereert", "comitatur":"begeleidt", "comitibus":"kameraden (6e naamval mv.)",
  "cornua":"horens (4e naamval mv.)", "corpus":"lichaam", "curat":"verzorgt", "curvum":"krom (4e naamval)", "custodit":"bewaakt", "deam":"godin (4e naamval)", "decem":"tien", "dives":"rijk", "docet":"leert, onderwijst",
  "ducem":"aanvoerder (4e naamval)", "duobus":"twee (6e naamval)", "duplicem":"dubbel (4e naamval)", "e":"from, of", "electus":"uitgekozen", "emittit":"stoot uit, spuwt", "equitat":"rijdt (te paard)",
  "ferream":"ijzeren (4e naamval)", "flumina":"rivieren (4e naamval mv.)", "framea":"framea (Germaanse speer)", "frameam":"framea (4e naamval)", "freno":"teugel (6e naamval)", "funda":"met een slinger",
  "futura":"de toekomst (letterlijk: wat komen gaat)", "gallorum":"van de Galliërs", "gallos":"Galliërs (4e naamval mv.)", "germanum":"Germaans (4e naamval)", "gerunt":"dragen", "gladiis":"zwaarden (6e naamval mv.)",
  "graecus":"Grieks", "hastas":"speren (4e naamval mv.)", "iacula":"werpspiesen (4e naamval mv.)", "immortales":"de Onsterfelijken", "insulis":"eilanden (6e naamval mv.)", "interrogat":"ondervraagt", "isidem":"Isis (4e naamval)",
  "lapides":"stenen (4e naamval mv.)", "latis":"wijd, breed (6e naamval mv.)", "leves":"licht (4e naamval mv.)", "liber":"vrij", "litteras":"letters, brieven (4e naamval mv.)", "longe":"ver", "longo":"lang (6e naamval)",
  "lorica":"harnas (6e naamval)", "loricam":"harnas (4e naamval)", "ludi":"van de (gladiatoren)school", "lunatum":"maanvormig (4e naamval)", "magorum":"van de magiërs", "milia":"duizenden", "militibus":"soldaten (6e naamval mv.)",
  "militum":"van de soldaten", "numerat":"telt", "numidas":"Numidisch (4e naamval mv.)", "optimus":"de beste", "ordine":"rij, gelid (6e naamval)", "ore":"mond, bek (6e naamval)", "parvum":"klein (4e naamval)",
  "pharaonem":"farao (4e naamval)", "pilum":"werpspeer (4e naamval)", "pisce":"vis (6e naamval)", "procul":"van ver, ver weg", "pulchra":"mooi (4e naamval mv.)", "regit":"bestuurt", "rete":"net", "retiarium":"retiarius (4e naamval)",
  "retro":"naar achteren", "romanus":"Romeins", "rotundum":"rond (4e naamval)", "saltat":"danst", "sapiens":"wijs", "scribit":"schrijft", "silvis":"bossen (6e naamval mv.)", "spartanis":"Spartanen (6e naamval mv.)",
  "spartanus":"Spartaans", "suum":"zijn (eigen) (4e naamval)", "tectus":"bedekt", "totus":"helemaal, geheel", "tranat":"zwemt over", "trecentis":"driehonderd (6e naamval)", "tridentem":"drietand (4e naamval)",
  "troianos":"Trojanen (4e naamval mv.)", "turrim":"toren (4e naamval)", "unus":"één", "vehitur":"wordt gereden, rijdt", "velocem":"snel (4e naamval)", "vidit":"heeft gezien", "viminibus":"vlechtwerk (6e naamval mv.)",
  "volat":"vliegt", "vulnera":"wonden (4e naamval mv.)", "hostis":"vijand", "novus":"nieuw" });