// PES 2021 Option Studio: the settings a kit maker writes on a kit sheet, read on their own after every install.
// The parts are one program in one global scope, loaded in order by index.html.
"use strict";
/* ================= Kit sheets: the kit's shirt and shorts colours, from every kit image =================
   The user, 2026-11-28: "automatically use and update the color code code in each image when available into the kit color
   setup in the settings for each kit during installation." And 12 December 2026, of the measuring below: "replace the OCR with
   this. Remove the OCR completely. i don't need to Collar for now."

   Every kit is measured from its picture, in the browser, with no text reader: the commonest colour of the shirt's front and
   back, of the two shorts pieces and of the socks, on the game's 0 to 63 scale (kcPicOf), marked codes.pic. The numbers a
   maker lettered on the sheet are not used (the user, 12 December 2026: "i don't need fixed numbers for kit colors coming
   from the option file. the point is to make all available colors editable").
   The free text reader (Tesseract) that read other makers' text is gone, and with it the collar number of those sheets.

   When: on its own, as ONE job (kitCodes) for the whole set, which says how far it is (jobProg: "120 of 1,400 kit sheets"
   on its tab of Process and Review), for every kit whose image has not been read yet (k.codesFor is the image the codes were
   read from), and once for a kit read before that kept nothing (k.picFor). So a kit is read after any install that gives it
   an image, and again when its image changes. Numbers typed by hand on the kit card (k.codesBy 'hand') are never replaced.
   Reading saves the kit only: no history entry. The shirt colour then becomes the strip's base colour and the shorts colour
   its shorts (kgBaseAuto, kgShortsAuto), never over a colour you set. */
const KC_SAVE=20;/* sheets read between saves: a reload loses at most these, and the job carries on with what is left */let KC_T=0;
// a sheet's colours, measured. {cd, full}: full is always true (kept for the callers that asked whether a reading was complete)
async function kcCodesX(cv,pic){return{cd:kcPicOf(cv,pic||true),full:true}}
async function kcCodes(cv){return(await kcCodesX(cv)).cd}
// the codes of a stored image (null: none written on it; undefined: the image could not be opened)
async function kcRead(imgId){const r=await kcReadX(imgId);return r&&r.cd}
// the same with whether the reading is complete: {cd, full}, or undefined when the image could not be opened
async function kcReadX(imgId){const rec=S.images[imgId];if(!rec)return undefined;const b=await Store.getBlob(rec.ref);if(!b)return undefined;let bm;try{bm=await createImageBitmap(b)}catch(e){return undefined}
  const c=document.createElement('canvas');c.width=c.height=2048;c.getContext('2d',{willReadFrequently:true}).drawImage(bm,0,0,2048,2048);if(bm.close)bm.close();return kcCodesX(c,imgId)}
/* The sheet's shorts colour goes into the team's file by itself (the user, 10 December 2026: "make the app look for shorts color in
   the images and record it when it updates the team kits", and, asked whether it should be written by itself, "Yes, write it
   itself"). Once per kit picture (k.shortsFor), in the same job: kgShortsAuto (app-team-detail.js) sets team.det.shorts for the
   kit's strip, unless the game keeps the team's strips or you set the shorts colour yourself. A kit already read is not read
   again for this: only its recorded colour is used. */
const kcDue=k=>!!(k&&k.img&&S.images[k.img]&&(k.codesFor!==k.img||(k.codesBy!=='hand'&&k.colFor!==k.img)||(k.shortsFor!==k.img&&k.codes&&k.codes.shorts&&!k.codes.unsure)||(k.socksFor!==k.img&&k.codes&&k.codes.socks&&!k.codes.unsure)||(k.baseFor!==k.img&&k.codes&&k.codes.jersey&&!k.codes.unsure)));
const kcPending=()=>{const out=[];Object.values(S.teams).forEach(t=>(t.kits||[]).forEach((k,i)=>{if(kcDue(k))out.push([t.id,i])}));return out};
const kcJob=()=>jobsArr().find(j=>j.type==='kitCodes'&&(j.status==='queued'||j.status==='running'));
// saved without a history entry: what is read is the image's own text, not an edit
const kcSave=t=>{S.teams[t.id]=t;Store.put('teams',t)};
function kcSoon(ms){clearTimeout(KC_T);KC_T=setTimeout(()=>{try{if(kcJob())return;const n=kcPending().length;if(!n)return;
  queueAdd([{type:'kitCodes',label:'Kit colours from the kit pictures ('+n+' kit'+(n===1?'':'s')+')'}])}catch(e){console.warn('kit codes',e)}},ms==null?4000:ms)}
JOB_RUN.kitCodes=async(j,signal)=>{const P=kcPending();if(!P.length){aiLog('  No kit sheet left to read');return}const part=P;progSetTotal(part.length);let step=0;jobProg(j,0,part.length,'kit sheets');
  const seen=new Map(),touched=new Map();let got=0,bad=0,shortsN=0,baseN=0,socksN=0;aiLog('Reading the colours of '+part.length+' kit sheet'+(part.length===1?'':'s')+'…');
  // the check is background work: when another task is waiting in its queue it stops here, lets it run, and is queued again for what is left
  const waiting=()=>jobsArr().some(o=>o.id!==j.id&&o.status==='queued'&&o.type!=='kitCodes'&&laneOf(o)===laneOf(j));let gave=false;
  try{for(const [tid,i] of part){if(signal&&signal.aborted)break;if(step&&waiting()){gave=true;break}const t=S.teams[tid],k=t&&t.kits&&t.kits[i];if(!k||!k.img){progStep();jobProg(j,++step,part.length,'kit sheets');continue}const img=k.img;
      if(k.codesFor!==img||(k.codesBy!=='hand'&&k.colFor!==img)){if(!seen.has(img)){let r;try{r=await kcReadX(img)}catch(e){r=undefined}
        seen.set(img,r?r.cd:undefined)}const cd=seen.get(img);
      if(S.teams[tid]===t&&k.img===img){if(cd===undefined)bad++;else if(cd)got++;
        if(k.codesBy!=='hand'){const col=k.codes&&k.codes.collar;if(cd){k.codes=Object.assign({},cd);if(col)k.codes.collar=col}else delete k.codes;delete k.shortsFor;delete k.baseFor;delete k.socksFor;delete k.colFor;delete k.socksFor}k.codesFor=img;k.colFor=img;touched.set(tid,t)}}
      if(S.teams[tid]===t&&k.img===img&&k.socksFor!==img){try{if(await kgSocksAuto(t,k))socksN++}catch(e){console.warn('socks colour',e)}k.socksFor=img;touched.set(tid,t)}
      if(S.teams[tid]===t&&k.img===img&&k.shortsFor!==img){try{if(await kgShortsAuto(t,k))shortsN++}catch(e){console.warn('shorts colour',e)}k.shortsFor=img;touched.set(tid,t)}
      if(S.teams[tid]===t&&k.img===img&&k.baseFor!==img){try{if(await kgBaseAuto(t,k))baseN++}catch(e){console.warn('base colour',e)}k.baseFor=img;touched.set(tid,t)}
      progStep();jobProg(j,++step,part.length,'kit sheets');if(step%KC_SAVE===0){touched.forEach(kcSave);touched.clear()}}}
  finally{touched.forEach(kcSave)}
  if(gave)aiLog('  '+step+' of '+part.length+' read; the rest waits for the task that was queued and is read after it');
  aiLog('  '+got+' of '+(gave?step:part.length)+' gave their colours'+(bad?'; '+bad+' image'+(bad===1?'':'s')+' could not be opened':''));
  if(shortsN)aiLog('  The shorts colour was set for '+shortsN+' kit'+(shortsN===1?'':'s')+': it is written into the team\'s file by the next export');
  if(socksN)aiLog('  The socks colour was set for '+socksN+' kit'+(socksN===1?'':'s')+': it is written into the team\'s file by the next export');
  if(baseN)aiLog('  The shirt colour was set as the base colour of '+baseN+' kit'+(baseN===1?'':'s')+': it is written into the team\'s file by the next export');
  if(signal&&signal.aborted)return;if(kcPending().length)kcSoon(gave?1500:300);else if(S.ui.view==='teams'||S.ui.view==='studio')rerender()};
{const _on=window.__onSaveTeam;window.__onSaveTeam=t=>{if(_on)_on(t);if(t&&(t.kits||[]).some(kcDue))kcSoon()}}
setTimeout(()=>{try{kcSoon(6000)}catch(e){}},4000);

/* ---- Health check: kits whose sheet carries no settings (the user, 8 December 2026: "kits that do not carry settings should
   show as suggestion in health check to update using Live update") ----
   A kit is listed when its sheet was read and nothing is written on it: it has a picture of its own, the picture is the one
   read (codesFor), no setting was kept and none was typed by hand. A sheet still waiting to be read is not listed, nor a
   kit the game shows as its own. Teams in the game only (a code, not a cup copy). The fix is Live update with the need
   kitsCodes: the kit store's sheet for that slot replaces the kit only when it carries the settings, and the change waits
   in Process and Review like every Live update result. */
const kcBare=k=>!!(k&&k.img&&hasRealImg(k.img)&&k.codesFor===k.img&&k.codesBy!=='hand'&&!(k.codes&&(k.codes.jersey||k.codes.shorts||k.codes.socks||k.codes.colours)));
const kcBareList=keepList(()=>teamsArr().filter(t=>!t.sameAs&&!t.noCode).map(t=>({t,kits:(t.kits||[]).filter(kcBare)})).filter(x=>x.kits.length));
function kcBareHTML(L){if(!L.length)return kcPending().length?'<p class="why">The kit sheets are still being read.</p>':'<p class="why">Every kit picture that was read gave its colours.</p>';
  return `<p class="why">No colour could be measured on these kits' pictures: no clear colour on the shirt, the shorts or the socks. <b>Take colours from the picture</b> tries again; you can also type the numbers on the kit's card (Teams → the team → Kits).</p>
   <div class="hc-rows">${L.slice(0,300).map(x=>{return hcRow('info',esc(x.t.name),`<span class="small">${hcPl(x.kits.length,'kit')} with no settings on the sheet: ${x.kits.map(k=>esc(kitLabel(x.t,k.slot))).join(', ')}</span>`,` <button class="sm" data-act="kcPicTeam" data-id="${esc(x.t.id)}">Take colours from the picture</button>`,{subject:x.t.id})}).join('')}${L.length>300?hcMoreRow(L.length-300,''):''}</div>`}

/* ---- Colours measured from the picture (the user, 12 December 2026: "add a feature for kits that do not have a written color
   code to collect the color codes from the image", then "replace the OCR with this") ----
   The shirt colour is the commonest colour of the front and back of the shirt on the sheet, the shorts colour the commonest
   of the two shorts pieces (KIT_UV), each on the game's 0 to 63 scale. Kept as the kit's settings with codes.pic set, so the
   kit card says they were measured. The kit job does this by itself for every kit picture
   (kcCodesX); the commands below do it again on request: the health check for the kits still without colours, Tools for
   every team for those or all the kits, and one button on each kit. A collar number cannot be measured. */
function kcPicCol(cv,regs){const N=48,c=document.createElement('canvas');c.width=N*regs.length;c.height=N;const x=c.getContext('2d',{willReadFrequently:true});
  regs.forEach((r,i)=>{const [X,Y,W,H]=KIT_UV[r];x.drawImage(cv,X+W*.15,Y+H*.15,W*.7,H*.7,i*N,0,N,N)});
  const d=x.getImageData(0,0,c.width,N).data,h=new Map();
  for(let i=0;i<d.length;i+=4){if(d[i+3]<200)continue;const k=(d[i]>>5)<<6|(d[i+1]>>5)<<3|(d[i+2]>>5);const e=h.get(k)||{n:0,r:0,g:0,b:0};e.n++;e.r+=d[i];e.g+=d[i+1];e.b+=d[i+2];h.set(k,e)}
  const top=[...h.values()].sort((a,b)=>b.n-a.n)[0];return top&&top.n>=N*N*regs.length*.1?[top.r,top.g,top.b].map(v=>Math.round(v/top.n*63/255)):null}
// {jersey, shorts, pic} of a stored kit picture; null when it has no clear colour; undefined when it could not be opened
async function kcPicRead(imgId){const rec=S.images[imgId];if(!rec)return undefined;const b=await Store.getBlob(rec.ref);if(!b)return undefined;let bm;try{bm=await createImageBitmap(b)}catch(e){return undefined}
  const c=document.createElement('canvas');c.width=c.height=2048;c.getContext('2d',{willReadFrequently:true}).drawImage(bm,0,0,2048,2048);if(bm.close)bm.close();
  return kcPicOf(c,imgId)}
// the same from a sheet already drawn at 2048 px
function kcPicOf(c,pic){const jersey=kcPicCol(c,['front','back']),shorts=kcPicCol(c,['shortsL','shortsR']),socks=kcPicCol(c,['socksL','socksR']);return jersey||shorts||socks?{jersey,shorts,socks,collar:null,pic}:null}
// Which kits a command may measure: 'bare' = nothing written on the sheet and nothing typed (the health check: only what is left);
// 'all' = every kit with a picture of its own, numbers typed by hand left alone (Tools for every team); 'one' = the kit whose button
// was pressed, whatever it holds. A collar number the kit already has stays: it cannot be measured.
const kcPicOk=(k,mode)=>mode==='bare'?kcBare(k):!!(k&&k.img&&hasRealImg(k.img)&&(mode==='one'||k.codesBy!=='hand'));
const kcPicList=mode=>Object.values(S.teams).filter(t=>!t.sameAs).map(t=>({t,kits:(t.kits||[]).filter(k=>kcPicOk(k,mode))})).filter(x=>x.kits.length);
// L: [{t, kits}]. Measures each, keeps the result in one undo step, then lets the kit job set the strips
async function kcPicTake(L,mode='bare'){const out=[];let bad=0,none=0;for(const x of L)for(const k of x.kits){if(!kcPicOk(k,mode))continue;let r;try{r=await kcPicRead(k.img)}catch(e){r=undefined}if(r===undefined)bad++;else if(!r)none++;else out.push([x.t,k,r])}
  if(out.length)histLabel('Kit colours measured from the picture ('+hcPl(out.length,'kit')+')','Edit',()=>{const T=new Set();out.forEach(([t,k,r])=>{if(!kcPicOk(k,mode)||k.img!==r.pic)return;r.collar=(k.codes&&k.codes.collar)||null;k.codes=r;delete k.codesBy;delete k.shortsFor;delete k.baseFor;delete k.socksFor;delete k.colFor;T.add(t)});T.forEach(t=>saveTeam(t))});
  toast((out.length?'Measured the shirt and shorts colours of '+hcPl(out.length,'kit')+': they show under each kit, and the strip\'s base colour and shorts follow':'No colour was measured')+(none?'; '+hcPl(none,'picture')+' had no clear colour':'')+(bad?'; '+hcPl(bad,'picture')+' could not be opened':''),out.length?'ok':'err');
  if(out.length)kcSoon(0);rerender();return out.length}
ACT.kcPic=el=>{const t=S.teams[S.ui.teamId],k=t&&t.kits&&t.kits[+el.dataset.i];if(!k||!kcPicOk(k,'one'))return;S.ui.keepScroll=true;return kcPicTake([{t,kits:[k]}],'one')};
ACT.kcPicTeam=el=>kcPicTake(kcBareList().filter(x=>x.t.id===el.dataset.id));
ACT.kcPicAll=async()=>{const L=kcBareList(),n=L.reduce((s,x)=>s+x.kits.length,0);if(!L.length){toast('No kit sheet without settings','ok');return}
  if(!await ask('Take the colours from the pictures?',hcPl(n,'kit')+' of '+hcPl(L.length,'team')+' '+(n===1?'has':'have')+' nothing written on the sheet. The shirt colour is measured from the shirt on each picture and the shorts colour from the shorts: the commonest colour of each, on the game\'s 0 to 63 scale. They are kept as the kit\'s settings, marked as measured, and the strip\'s base colour and shorts follow them where the team\'s file carries its own strips, so those teams\' files are written again by the next export. The collar number cannot be measured. A colour you set yourself stays. One undo step.','Take the colours'))return;
  return kcPicTake(L)};

// ---- the kit card (Teams → a team → Kits): the colour setup in the game, filled from the sheet, open to typing
function kitSetupHTML(t,k,i){const c=k.codes||{},has=!!(c.jersey||c.shorts||c.socks||c.collar||c.colours),FL={jersey:'Shirt',shorts:'Shorts',socks:'Socks'};const rest=c.colours?(c.order?c.colours.slice(2):c.unsure?c.colours:[]):[];
  const n=(f,j,v)=>`<input type="number" min="0" max="${f==='collar'?999:63}" step="1" data-ch="kcEdit" data-i="${i}" data-f="${f}" data-j="${j}" value="${v==null?'':v}" style="width:58px" aria-label="${f==='collar'?'Collar number':FL[f]+' '+'RGB'[j]}">`;
  const sw=a=>`<span style="display:inline-block;width:14px;height:14px;border-radius:3px;border:1px solid var(--line);vertical-align:-3px;background:${a?kitCodeHex(a):'transparent'}"></span>`;
  const rgb=(f,lbl)=>{const a=c[f];return `<div class="row kc63" style="gap:6px;align-items:center;flex-wrap:nowrap">${pick63(a,FL[f]+' colour','',22,`data-ch="kcEdit" data-i="${i}" data-f="${f}"`)}<span style="width:52px">${lbl}</span>${[0,1,2].map(j=>n(f,j,a?a[j]:null)).join('')}</div>`};
  const src=k.codesBy==='hand'?'Typed by you; the picture is not read over them.':c.pic?'Measured from the picture: the commonest colour of the shirt, the shorts and the socks. Change any of them here; the strip follows.':has?(c.unsure?'Read from the kit sheet. Its colours carry no label and not all of them could be read for sure, so they are listed here and not placed.':c.order?'Read from the kit sheet: it does not say which colour is which, so the first is taken as the shirt and the second as the shorts.':'Read from the kit sheet.')
    :!k.img?'A kit with a picture is read on its own.':k.codesFor===k.img?'No clear colour was found on this picture.':'The picture is waiting to be read.';
  return `<div class="small" style="margin-top:10px;border-top:1px solid var(--line);padding-top:8px"><b>Colours of the kit</b> <span class="muted">(for the game's Edit mode, 0 to 63: measured from the picture and open to change; measured again whenever the kit's picture changes. The collar number is typed by hand.)</span>
    <div class="grid" style="gap:6px;margin:6px 0">${rgb('jersey','Shirt')}${rgb('shorts','Shorts')}${rgb('socks','Socks')}<div class="row" style="gap:6px;align-items:center;flex-wrap:nowrap"><span style="width:14px"></span><span style="width:52px">Collar</span>${n('collar',0,c.collar)}</div></div>
    <span class="muted">${src}</span>${rest.length?` <span class="muted">${c.unsure?'Written':'Also written'}: ${rest.map(a=>sw(a)+' '+a.join('/')).join(', ')}.</span>`:''}
    ${k.img&&(k.codesBy==='hand'||k.codesFor===k.img)?` <button class="sm ghost" data-act="kcAgain" data-i="${i}">Read the picture again</button>`:''}</div>`}
CH.kcEdit=el=>{const t=S.teams[S.ui.teamId],k=t&&t.kits&&t.kits[+el.dataset.i];if(!k)return;const f=el.dataset.f,c=k.codes=Object.assign({jersey:null,shorts:null,socks:null,collar:null},k.codes||{});
  /* the colour picker gives all three at once */if(el.classList.contains('pick63'))c[f]=hexTo63(el.value);else{
  const raw=String(el.value).trim(),v=raw===''?null:Math.max(0,Math.min(f==='collar'?999:63,Math.round(+raw)||0));
  if(f==='collar')c.collar=v||null;else{const a=(c[f]||[0,0,0]).slice();a[+el.dataset.j]=v==null?0:v;c[f]=v==null&&a.every(x=>!x)?null:a}}
  delete c.order;delete c.unsure;delete c.pic;if(!c.jersey&&!c.shorts&&!c.socks&&!c.collar&&!c.colours){delete k.codes;delete k.codesBy}else k.codesBy='hand';if(f==='shorts')delete k.shortsFor;if(f==='jersey')delete k.baseFor;if(f==='socks')delete k.socksFor;saveTeam(t);S.ui.keepScroll=true;rerender()};
/* Health check → More checks → Tools for every team → Measure kit colours again, first named Read kit data from the images (the user, 12 December 2026: "in 'Tools for
   every team' add a command to read kits data from the images"): every kit picture of every team is read again, as one
   kitCodes job: the settings written on the sheet (shirt and shorts colour, collar number) and the shorts colour for the
   kit's strip. Numbers you typed by hand stay, and so does a shorts colour you set yourself (kgShortsAuto). */
ACT.kcAll=async()=>{const L=[];Object.values(S.teams).forEach(t=>(t.kits||[]).forEach(k=>{if(k&&k.img&&S.images[k.img])L.push([t,k])}));
  if(!L.length){toast('No team has a kit picture to read','');return}const nT=new Set(L.map(x=>x[0].id)).size,hand=L.filter(x=>x[1].codesBy==='hand').length;
  if(!await ask('Measure kit colours again?',`Every kit picture is measured again: <b>${L.length}</b> kit${L.length===1?'':'s'} of <b>${nT}</b> team${nT===1?'':'s'}. The shirt, shorts and socks colours found on each picture are kept with the kit, and the strip's base colour, shorts and socks follow them where the team's file carries its own strips. ${hand?hand+' kit'+(hand===1?' has':'s have')+' numbers typed by hand: those stay. ':''}A colour you set yourself stays. It runs as one task in the progress bar; other tasks go first.`,'Measure them'))return;
  const T=new Set();L.forEach(([t,k])=>{delete k.codesFor;delete k.shortsFor;delete k.baseFor;delete k.socksFor;delete k.colFor;T.add(t)});T.forEach(kcSave);kcSoon(0);
  toast('Measuring '+L.length+' kit picture'+(L.length===1?'':'s')+': follow it in the progress bar','ok');rerender()};
/* Tools for every team → Generate missing kits (the user, 12 December 2026: "also add generate missing kits"): every team
   that lacks an Outfield 1st, Outfield 2nd, Goalkeeper's 1st or Outfield 3rd kit gets it, with no picture, so it goes out
   as the game's own kit from the strip's values (TED.kitSeed; a 3rd is made from the 1st strip). Colours: the 1st in team
   colour 1 with colour 2 as trim and shorts, the 2nd the other way round, the 3rd in team colour 2 (teamKit), the
   goalkeeper's dark; team colours are the file's when it can be read. The number colour stands out from the shirt.
   Cup copies are left out: their kits are their league club's. Nothing a team already has is changed. */
const KM_SLOTS=['1st','2nd','GK 1st','3rd'];
const kmLum=h=>{const m=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(h||'');return m?(0.299*parseInt(m[1],16)+0.587*parseInt(m[2],16)+0.114*parseInt(m[3],16))/255:1};
const kmMissing=t=>t.sameAs?[]:KM_SLOTS.filter(s=>!(t.kits||[]).some(k=>k.slot===s));
function kmKit(t,slot){const c1=teamCol2(t,1)||'#1f4fd1',c2=teamCol2(t,2)||'#ffffff';let k;
  if(slot==='3rd')k=teamKit(t,slot);else if(slot==='GK 1st')k=newKit(slot,'#1c1c1c','#1c1c1c');else if(slot==='1st'){k=newKit(slot,c1,c2);k.second=c2}else{k=newKit(slot,c2,c1);k.second=c1}
  k.numberColor=kmLum(k.shirt)>0.55?'#111111':'#ffffff';return k}
ACT.kmAll=async()=>{const L=teamsArr().map(t=>[t,kmMissing(t)]).filter(x=>x[1].length);if(!L.length){toast('Every team has its Outfield 1st, 2nd, 3rd and Goalkeeper\'s 1st kit','ok');return}
  const n=L.reduce((a,x)=>a+x[1].length,0),by={};L.forEach(x=>x[1].forEach(s=>by[s]=(by[s]||0)+1));
  if(!await ask('Generate missing kits?',`<b>${n}</b> kit${n===1?'':'s'} for <b>${L.length}</b> team${L.length===1?'':'s'}: ${KM_SLOTS.filter(s=>by[s]).map(s=>by[s]+' '+esc(typeof kitPlaceLabel==='function'?kitPlaceLabel(s):s)).join(', ')}. Each is a kit with no picture, in the team's colours (the 3rd in the second team colour), so the game shows its own kit in those colours: no picture is drawn. Each team's file is read first: <b>a team whose file leaves its strips to the game is skipped</b>, since the game keeps its kits, so fewer may be made than counted here. Kits a team already has are not changed. A snapshot is taken first.`,'Generate'))return;
  await takeSnapshot('Before generating missing kits',true);
  let made=0,nT=0,skip=0;
  await miniBusy('Generating missing kits…',async()=>{let i=0;const G=[];for(const [t,M] of L){busyCount(i++,L.length,'Reading team files: '+t.name);let F=null;try{if(typeof tdFile==='function')F=await tdFile(t)}catch(e){}
      if(F&&!F.own){skip++;continue}G.push([t,M])}
    histLabel('Generate missing kits','Health',()=>{G.forEach(([t,M])=>{t.kits=t.kits||[];let k=0;M.forEach(s=>{if(!t.kits.some(z=>z.slot===s)){t.kits.push(kmKit(t,s));k++}});if(k){made+=k;nT++;saveTeam(t)}})})});
  toast(made+' kit'+(made===1?'':'s')+' generated for '+nT+' team'+(nT===1?'':'s')+(skip?'; '+skip+' team'+(skip===1?'':'s')+' skipped: the game keeps their strips':'')+(made?'. Ctrl+Z undoes it.':''),'ok');rerender()};
ACT.kcAgain=el=>{const t=S.teams[S.ui.teamId],k=t&&t.kits&&t.kits[+el.dataset.i];if(!k||!k.img)return;delete k.codesBy;delete k.codesFor;delete k.shortsFor;delete k.baseFor;delete k.socksFor;delete k.colFor;kcSave(t);kcSoon(0);toast('Reading the kit\'s picture: the numbers appear under the kit when it is done, and the strip\'s base colour and shorts follow them','ok');rerender()};
