const events=[{id:'festung',photo:"https://presse.kufstein.com/media/zoombilder/weihnachtszauber-festung-kufstein-festungsarena.jpg",photoAlt:"Weihnachtszauber in der Festungsarena Kufstein",photoCredit:"Kufsteinerland",photoSource:"https://presse.kufstein.com/de/winter-im-kufsteinerland-staedtetrip-meets-skiurlaub.html",icon:'🏰',title:'Weihnachtszauber Festung',time:'Sa 13:00–14:20',cost:'6,50 € p. P. ab 10 Personen',desc:'Adventmarkt, historisches Handwerk und Glühwein. Besuch bis 14:20; danach 20 Minuten für Abstieg und Wechsel zum Stadtpark einplanen. Geöffnet 11–19 Uhr; letzter Einlass 18 Uhr.',url:'https://www.festung.kufstein.at/de/weihnachtszauber-auf-der-festung-kufstein-2-1-1-1.html'},{id:'stadtpark',photo:"https://kultur.kufstein.at/feratel/event/large/kufstein-weihnachtsmarkt-im-stadtpark-kufstein-weihnachtsmarkt-stadtpark-2.jpg",photoAlt:"Weihnachtsmarkt im Stadtpark Kufstein",photoCredit:"Kultur Kufstein",photoSource:"https://kultur.kufstein.at/de/kufstein/events/weihnachtsmarkt-im-stadtpark-kufstein.html",icon:'🎄',title:'Weihnachtsmarkt Stadtpark',time:'Sa 14:40–16:40 · 2 Stunden',cost:'Eintritt frei',desc:'Glühwein, Essen, Live-Musik. Zwei Stunden Aufenthalt (+30 Minuten); danach 10 Minuten Wegreserve zum Hotel. Samstag 13–20 Uhr.',url:'https://www.kufstein.com/de/kultur/events-tirol/advent-im-kufsteinerland.html'},{id:'auracher',photo:"https://www.kufstein.at/feratel/info/large/kufstein-wirts-und-weinhaus-auracher-loechl-auracher-loechl-restaurant-kaminstube.jpg",photoAlt:"Kaminstube im Restaurant Auracher Löchl",photoCredit:"Kufstein Tourismus",photoSource:"https://www.kufstein.at/de/kufstein/info/wirts-und-weinhaus-auracher-loechl.html",icon:'🍽️',title:'Abendessen Auracher Löchl',time:'Sa 18:00–20:15 · Reserviert',cost:'Nach Karte · 13 Plätze bestätigt',desc:'Verbindlich reserviert für 13 Personen am 28.11., 18:00–20:15 Uhr. Bei über 20 Minuten Verspätung kann die Reservierung verfallen.',url:'https://www.auracher-loechl.at/'},{id:'braeu',photo:"https://api.braeustueberl-kufstein.at/fileadmin/_processed_/e/e/csm_braeustueberlsaal-8-kufstein-tirol-austria_b1b34962bb.jpg",photoAlt:"Bräustüberl-Saal in Kufstein",photoCredit:"Bräustüberl Kufstein",photoSource:"https://www.braeustueberl-kufstein.at/braeustueberl-saal",icon:'🍺',title:'Abendessen Bräustüberl',time:'Option · nicht im Tagesplan',cost:'Nach Karte, nicht bestätigt',desc:'Weitere Restaurantoption. Am Samstag bleibt das Auracher Löchl für 13 Personen von 18:00 bis 20:15 verbindlich reserviert.',url:'https://www.google.com/maps/search/?api=1&query=Br%C3%A4ust%C3%BCberl+Kufstein'},{id:'stollen',photo:"https://www.kufstein.com/feratel/info/large/kufstein-stollen-1930-gin-bar-stollen-1930-gin-bar-kufstein-innen.jpg",photoAlt:"Innenansicht der Gin-Bar Stollen 1930 in Kufstein",photoCredit:"Kufsteinerland",photoSource:"https://www.kufstein.com/en/kufstein/info/stollen-1930-gin-bar.html",icon:'🍸',title:'Stollen 1930 – Gin-Bar',time:'Sa 28.11. · Besucht',cost:'Getränke nach Karte',desc:'Am Samstag, 28.11.2026, waren wir im Stollen 1930.',url:'https://www.auracher-loechl.at/stollen1930'},{id:'pure',photo:"https://static.wixstatic.com/media/31cd5a_9831a5e1d07f4537908827bcaef247db~mv2.jpg/v1/fill/w_640%2Ch_660%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/31cd5a_9831a5e1d07f4537908827bcaef247db~mv2.jpg",photoAlt:"Barbereich der PURE Lounge in Kufstein",photoCredit:"PURE Lounge",photoSource:"https://www.purelounge-club.at/",icon:'🎉',title:'PURE Lounge',time:'Sa ab 21:00 · Alternative',cost:'Eintritt / Mindestumsatz erfragen',desc:'Cocktails und Party; Samstagsöffnung laut Eintrag bis 02 Uhr. Programm am 28.11. noch nicht bestätigt.',url:'https://www.purelounge-club.at/'},{id:'walk',photo:"https://blog.kufstein.com/media/titelbilder/hd-roemerhofgasse-altstadt-kufstein.jpg",photoAlt:"Römerhofgasse in der Kufsteiner Altstadt",photoCredit:"Kufsteinerland",photoSource:"https://blog.kufstein.com/de/shoppingtour-mit-der-extraportion-erlebnis.html",icon:'☕',title:'Sonntag Kaffee im Inncafé',time:'So 29.11. ab 10:30 · Aktueller Stopp',cost:'Individuell',desc:'Am Sonntag, 29.11.2026, sind wir ab 10:30 Uhr im Inncafé. Gemütlicher Ausklang vor der Heimfahrt.',url:'https://www.kufstein.com/'}];const key='kufstein_votes_v3';let state=JSON.parse(localStorage.getItem(key)||'{}');document.getElementById('person').value=state.name||'';document.getElementById('person').addEventListener('input',e=>{state.name=e.target.value;save()});function save(){localStorage.setItem(key,JSON.stringify(state))}const SUPABASE_URL='https://rzzipqdozabuxrmoxhlw.supabase.co';
const SUPABASE_KEY='sb_publishable_4MsQNsSWj2VXmONSNim-zg__T2QeLV0';
let sb=null, authUser=null, liveCounts={}, liveError='', namedVotes={}, members={}, groupJoined=false;
let liveRefreshTimer=null, signInBusy=false;
let removedActivityIds=new Set(),canDeleteActivities=false,kufDeleteBusy=false,pendingActivityDelete=null;
async function activateMember(){
 const {data:{session},error:sessionError}=await sb.auth.getSession();
 if(sessionError)throw sessionError;
 if(!session?.user)throw Error('Die Anmeldung konnte nicht gespeichert werden. Bitte erneut versuchen.');
 authUser=session.user;
 const membership=await sb.from('group_members').select('display_name').eq('user_id',authUser.id).maybeSingle();
 if(membership.error)throw membership.error;
 if(!membership.data)return false;
 const own=await sb.from('votes').select('activity_id,choice').eq('user_id',authUser.id);
 if(own.error)throw own.error;
 groupJoined=true;
 state.name=membership.data.display_name;
 for(const e of events)delete state[e.id];
 for(const x of own.data||[])state[x.activity_id]=x.choice;
 save();
 document.getElementById('person').value=state.name;
 document.getElementById('group-join')?.remove();
 document.getElementById('live-error')?.remove();
 document.body.classList.add('member-ready');
 liveError='';
 window.tripTextEditor?.authorize();
 window.tripActivityEditor?.load();
 window.GroupLoginSecurity?.showNotice(sb,document.querySelector('main')); 
 await refreshVotes();
 if(!liveRefreshTimer)liveRefreshTimer=setInterval(refreshVotes,15000);
 return true;
}
async function completeSignIn(){
 if(!await activateMember())throw Error('Der Gruppenbeitritt wurde noch nicht bestätigt. Bitte erneut versuchen.');
}
async function initLive(){
 try{
  if(!window.supabase?.createClient)throw Error('Supabase-Bibliothek nicht geladen');
  if(!sb)sb=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY,{auth:{persistSession:true,autoRefreshToken:true}});
  const {data:{session},error}=await sb.auth.getSession();
  if(error)throw error;
  if(!session){showJoin();return}
  if(!await activateMember())showJoin();
 }catch(e){liveError=e.message||String(e);console.error('Kufstein Live Voting:',e);showLiveError(liveError);render()}
}
function showLiveError(message){
 let el=document.getElementById('live-error');
 if(!el){el=document.createElement('section');el.id='live-error';el.className='card';el.style='max-width:900px;margin:20px auto;padding:20px;border:2px solid #f59e0b';document.body.prepend(el)}
 el.innerHTML='<h2>⚠️ Live-Verbindung fehlgeschlagen</h2><p id="live-error-detail"></p><button onclick="location.reload()">Erneut verbinden</button>';
 document.getElementById('live-error-detail').textContent=message;
}
async function refreshVotes(){
 if(!sb||!authUser)return;
 if(!groupJoined)return;
 const [r,people,removed,permissions]=await Promise.all([sb.from('votes').select('user_id,activity_id,choice'),sb.from('group_members').select('user_id,display_name'),sb.from('trip_activity_removals').select('activity_id').eq('site_id','kufstein-2026'),sb.rpc('get_group_member_directory')]);
 canDeleteActivities=!permissions.error&&permissions.data?.can_manage===true;
 if(removed.error){liveError=removed.error.message;showLiveError(liveError);return;}
 for(const row of removed.data||[])removedActivityIds.add(row.activity_id);
 if(people.error){liveError=people.error.message;showLiveError(liveError);render();return}
 members=Object.fromEntries((people.data||[]).map(x=>[x.user_id,x.display_name]));namedVotes={};
 if(r.error){liveError=r.error.message;showLiveError(liveError);render();return}
 liveError='';liveCounts={};
 for(const x of r.data||[]){let c=liveCounts[x.activity_id]||(liveCounts[x.activity_id]={yes:0,maybe:0,no:0});if(c[x.choice]!==undefined)c[x.choice]++;(namedVotes[x.activity_id]||(namedVotes[x.activity_id]=[])).push({name:members[x.user_id]||'Unbekannt',choice:x.choice})}
 render();await refreshTasks();
}
function activityDeleteDialog(){
 let dialog=document.getElementById('activity-delete-dialog');
 if(dialog)return dialog;
 dialog=document.createElement('dialog');dialog.id='activity-delete-dialog';dialog.className='activity-delete-dialog';
 dialog.setAttribute('aria-labelledby','activity-delete-heading');dialog.setAttribute('aria-describedby','activity-delete-description');
 dialog.innerHTML='<form id="activity-delete-form"><h2 id="activity-delete-heading">Aktivität entfernen?</h2><p id="activity-delete-description">Die Aktivität wird aus den Aktivitäten und der Abstimmung entfernt. Der feste Kufstein-Reiseplan und bestehende Reservierungen bleiben bestehen.</p><p id="activity-delete-error" role="alert"></p><div class="activity-delete-actions"><button type="button" class="secondary" id="cancel-activity-delete">Abbrechen</button><button type="submit" class="activity-delete-confirm">Aktivität entfernen</button></div></form>';
 document.body.append(dialog);
 document.getElementById('activity-delete-form').addEventListener('submit',confirmActivityDeletion);
 document.getElementById('cancel-activity-delete').addEventListener('click',()=>{if(!kufDeleteBusy)dialog.close();});
 dialog.addEventListener('cancel',e=>{if(kufDeleteBusy)e.preventDefault();});
 dialog.addEventListener('close',()=>{
  const id=pendingActivityDelete;pendingActivityDelete=null;
  const button=[...document.querySelectorAll('[data-delete-activity]')].find(b=>b.dataset.deleteActivity===id);
  if(button)button.focus();else document.querySelector('#aktivitaeten h2')?.focus({preventScroll:true});
 });
 return dialog;
}
function deleteActivity(id){
 const item=events.find(e=>e.id===id);
 if(!item||!canDeleteActivities||!sb||!authUser||!groupJoined||kufDeleteBusy||removedActivityIds.has(id))return;
 const dialog=activityDeleteDialog();pendingActivityDelete=id;
 document.getElementById('activity-delete-heading').textContent='„'+item.title+'“ entfernen?';
 document.getElementById('activity-delete-error').textContent='';dialog.showModal();document.getElementById('cancel-activity-delete').focus();
}
async function confirmActivityDeletion(e){
 e.preventDefault();if(kufDeleteBusy||!pendingActivityDelete)return;
 const id=pendingActivityDelete,item=events.find(activity=>activity.id===id),errorBox=document.getElementById('activity-delete-error');
 if(!item||!canDeleteActivities||!sb||!authUser||!groupJoined){errorBox.textContent='Die Löschberechtigung konnte nicht bestätigt werden. Bitte die Seite neu laden.';return;}
 kufDeleteBusy=true;errorBox.textContent='Wird entfernt …';
 document.getElementById('activity-delete-form').querySelectorAll('button').forEach(b=>{b.disabled=true;});
 try{
  const result=await sb.from('trip_activity_removals').insert({site_id:'kufstein-2026',activity_id:id,removed_by:authUser.id}).select('activity_id').single();
  if(result.error&&result.error.code!=='23505')throw result.error;
  if(!result.error&&result.data?.activity_id!==id)throw Error('Keine Löschberechtigung.');
  removedActivityIds.add(id);delete state[id];save();render();
  document.getElementById('activity-delete-dialog').close();
  const notice=document.getElementById('activity-status')||document.getElementById('status');
  if(notice)notice.textContent='„'+item.title+'“ wurde aus der Abstimmung entfernt.';
 }catch(error){errorBox.textContent='Nicht entfernt: '+error.message;}
 finally{kufDeleteBusy=false;document.getElementById('activity-delete-form').querySelectorAll('button').forEach(b=>{b.disabled=false;});}
}
async function vote(id,v){
 if(removedActivityIds.has(id))return;
 if(!sb||!authUser||!groupJoined){alert('Live-Verbindung noch nicht bereit. Bitte kurz warten oder Seite neu laden. '+liveError);return}
 const result=await sb.from('votes').upsert({user_id:authUser.id,activity_id:id,choice:v,updated_at:new Date().toISOString()},{onConflict:'user_id,activity_id'});
 if(result.error){alert('Stimme nicht gespeichert: '+result.error.message);return}
 state[id]=v;save();await refreshVotes();
}function voteOverview(e){const rows=namedVotes[e.id]||[];const groups=[['yes','👍 Ja'],['maybe','🤔 Vielleicht'],['no','👎 Nein']];return '<div class="vote-overview">'+groups.map(([v,label])=>{const names=rows.filter(x=>x.choice===v).map(x=>escapeText(x.name));const pct=rows.length?Math.round(names.length/rows.length*100):0;return '<div class="vote-group '+v+'"><b>'+label+' <span>'+names.length+' · '+pct+'%</span></b><div class="vote-track"><div class="vote-fill" style="width:'+pct+'%"></div></div><div class="vote-names">'+(names.length?names.map(n=>'<span class="vote-name">'+n+'</span>').join(''):'<span class="vote-empty">Noch niemand</span>')+'</div></div>'}).join('')+'</div>'}
function render(){const container=document.getElementById('cards');const opened=new Set([...container.querySelectorAll('details[open][data-program-detail]')].map(n=>n.dataset.programDetail));container.innerHTML=events.filter(e=>!removedActivityIds.has(e.id)).map(e=>`<article class="card" data-activity-id="${e.id}"><img class="photo" src="${e.photo}" alt="${escapeText(e.photoAlt)}" loading="lazy"><div class="card-content"><span class="pill" data-edit-key="activity-${e.id}-time">${escapeText(e.time)}</span><h3>${e.icon} ${escapeText(e.title)}</h3><p class="price" data-edit-key="activity-${e.id}-cost">${e.cost}</p><p data-edit-key="activity-${e.id}-description" class="activity-description">${escapeText(e.desc)}</p>${e.url?`<a href="${escapeText(e.url)}" target="_blank" rel="noopener noreferrer">Weitere Infos ↗</a>`:''}<div class="vote">${[['yes','👍 Ja'],['maybe','🤔 Vielleicht'],['no','👎 Nein']].map(([v,label])=>`<button class="${state[e.id]===v?'selected':''}" onclick="vote('${e.id}','${v}')">${label}</button>`).join('')}</div><small>${state[e.id]?'Deine Stimme: '+({yes:'Ja',maybe:'Vielleicht',no:'Nein'}[state[e.id]]):'Noch nicht abgestimmt'} · Live: 👍 ${(liveCounts[e.id]||{}).yes||0} · 🤔 ${(liveCounts[e.id]||{}).maybe||0} · 👎 ${(liveCounts[e.id]||{}).no||0}</small><details class="vote-details" data-program-detail="${e.id}"><summary>📊 Abstimmung ansehen</summary>${voteOverview(e)}</details>${canDeleteActivities?`<button type="button" class="activity-delete" data-delete-activity="${e.id}" ${kufDeleteBusy?'disabled':''} aria-label="${escapeText('Aktivität löschen: '+e.title)}">Aktivität löschen</button>`:''}<div class="photo-caption">Foto: <a href="${escapeText(e.photoSource)}" target="_blank" rel="noopener noreferrer">${escapeText(e.photoCredit)}</a></div></div></article>`).join('')||'<p class="muted">Keine Aktivitäten zur Abstimmung.</p>';container.querySelectorAll('[data-program-detail]').forEach(n=>{n.open=opened.has(n.dataset.programDetail);});container.querySelectorAll('[data-delete-activity]').forEach(button=>button.addEventListener('click',()=>deleteActivity(button.dataset.deleteActivity)));window.tripTextEditor?.refresh()}function escapeText(x){return String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function showJoin(){
 let el=document.getElementById('group-join');
 if(!el){el=document.createElement('section');el.id='group-join';el.className='card';document.body.append(el)}
 el.innerHTML=`<div class="auth-box">
 <p class="auth-brand">KUFSTEIN 2026</p><h2>Anmelden</h2>
 <p class="auth-intro">Mit Nickname, vollständigem Namen oder E-Mail und deinem persönlichen Anmeldecode anmelden.</p>
 <form id="return-form">
 <label for="return-name">Nickname, Name oder E-Mail</label><input id="return-name" maxlength="254" autocomplete="username" autocapitalize="off" spellcheck="false" placeholder="Nickname, Name oder E-Mail" value="${escapeText(state.name||'')}" required>
 <small>Alle drei Angaben führen zu deinem bestehenden Konto. Verwende deine gespeicherte E-Mail-Adresse.</small>
 <label for="return-code">Anmeldecode</label><input id="return-code" type="password" autocomplete="current-password" required>
 <button id="return-button" type="submit">Anmelden</button><p id="return-status" class="auth-status" role="status" aria-live="polite"></p>
 </form>
 <details class="auth-alternative"><summary>Alternativ: Anmeldelink per E-Mail</summary>
 <form id="email-login-form"><label for="login-email">E-Mail-Adresse</label><input id="login-email" type="email" autocomplete="email" placeholder="name@beispiel.at" required>
 <button id="login-email-button" class="secondary" type="submit">Anmeldelink senden</button><p id="login-email-status" class="auth-status" role="status" aria-live="polite"></p></form>
 </details>
 <details id="join-new-panel" class="auth-join"><summary>Neu dabei? <span>Gruppe beitreten</span></summary>
 <p>Nur für neue Teilnehmer. Wenn du schon dabei bist, melde dich oben an.</p>
 <form id="join-form"><label for="join-name">Nickname</label><input id="join-name" minlength="2" maxlength="50" autocomplete="username" placeholder="Wähle einen Nickname" required>
 <label for="join-code">Gruppencode</label><input id="join-code" type="password" autocomplete="current-password" required>
 <button id="join-button" class="secondary" type="submit">Gruppe beitreten</button><p id="join-status" class="auth-status" role="status" aria-live="polite"></p></form>
 </details></div>`;
 document.getElementById('return-form').onsubmit=e=>{e.preventDefault();returnWithName()};
 document.getElementById('join-form').onsubmit=e=>{e.preventDefault();joinGroup()};
 document.getElementById('email-login-form').onsubmit=e=>{e.preventDefault();loginWithEmail()};
}
async function joinGroup(){
 if(signInBusy)return;
 const name=document.getElementById('join-name').value.trim(),code=document.getElementById('join-code').value;
 const status=document.getElementById('join-status'),button=document.getElementById('join-button');
 if(!name||!code){status.textContent='Bitte Nickname und Gruppencode eingeben';return}
 signInBusy=true;button.disabled=true;status.textContent='Anmeldung wird abgeschlossen …';
 try{
  const {data:{session},error:sessionError}=await sb.auth.getSession();
  if(sessionError)throw sessionError;
  authUser=session?.user||null;
  if(!authUser){
   const {data,error}=await sb.auth.signInAnonymously();
   if(error)throw error;authUser=data.user;
  }
  const {error}=await sb.rpc('join_kufstein_group',{p_code:code,p_name:name});
  if(error)throw error;
  await completeSignIn();
 }catch(e){status.textContent='Anmeldung fehlgeschlagen: '+(e.message||String(e))}
 finally{signInBusy=false;button.disabled=false}
}
async function returnWithName(){
 if(signInBusy)return;
 const name=document.getElementById('return-name').value.trim(),code=document.getElementById('return-code').value;
 const status=document.getElementById('return-status'),button=document.getElementById('return-button');
 if(!name||!code){status.textContent='Bitte Nickname, vollständigen Namen oder E-Mail und persönlichen Anmeldecode eingeben';return}
 signInBusy=true;button.disabled=true;status.textContent='Bestehende Stimmen werden geladen …';
 try{
  authUser=await window.GroupMemberLogin.signIn(sb,name,code);
  await completeSignIn();
 }catch(e){status.textContent='Anmeldung fehlgeschlagen: '+(e.message||String(e))}
 finally{signInBusy=false;button.disabled=false}
}
async function loginWithEmail(){
 const email=document.getElementById('login-email').value.trim(),status=document.getElementById('login-email-status');
 if(!email){status.textContent='Bitte E-Mail eingeben';return}
 const result=await sb.auth.signInWithOtp({email,options:{shouldCreateUser:false,emailRedirectTo:location.origin+location.pathname}});
 status.textContent=result.error?'Anmeldung fehlgeschlagen: '+result.error.message:'Wenn diese E-Mail bereits verknüpft ist, erhältst du einen Anmeldelink.';
}
function summary(){return 'Kufstein 28.–29.11.2026 – Abstimmung von '+(state.name||'Unbekannt')+'\n'+events.filter(e=>!removedActivityIds.has(e.id)).map(e=>e.title+': '+({yes:'Ja',maybe:'Vielleicht',no:'Nein'}[state[e.id]]||'Offen')).join('\n')}async function exportVote(){const t=summary();try{await navigator.clipboard.writeText(t);document.getElementById('status').textContent='Abstimmung kopiert!'}catch{prompt('Text kopieren:',t)}}function sharePage(){const u=location.protocol==='file:'?'':location.href;if(!u){alert('Bitte die Webseite zuerst online veröffentlichen, damit du einen Link teilen kannst.');return}if(navigator.share){navigator.share({title:'Kufstein 2026',url:u}).catch(()=>{})}else{navigator.clipboard.writeText(u).then(()=>alert('Link kopiert')).catch(()=>prompt('Link:',u))}}function shareCarpool(){window.open('https://wa.me/?text='+encodeURIComponent('Kufstein 28.11.: Wann fahren wir los und wo treffen sich unsere Fahrgemeinschaften?'),'_blank')}function addIdea(){let x=document.getElementById('idea').value.trim();if(!x)return;let a=JSON.parse(localStorage.getItem('kufstein_ideas_v3')||'[]');a.push(x);localStorage.setItem('kufstein_ideas_v3',JSON.stringify(a));document.getElementById('idea').value='';renderIdeas()}function renderIdeas(){if(!document.getElementById('ideas'))return;document.getElementById('ideas').innerHTML=JSON.parse(localStorage.getItem('kufstein_ideas_v3')||'[]').map(x=>'<li>'+x.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"\'":'&#39;'}[c]||c))+'</li>').join('')}function shareIdea(){let x=document.getElementById('idea').value.trim();if(x)window.open('https://wa.me/?text='+encodeURIComponent('Kufstein 2026 – Idee: '+x),'_blank')}function shareWhatsApp(){window.open('https://wa.me/?text='+encodeURIComponent(summary()),'_blank')}
let taskRows=[],taskBusy=false;
async function refreshTasks(){
 const list=document.getElementById('task-list');
 if(!list||!sb||!authUser||!groupJoined)return;
 try{
  const r=await sb.from('organization_tasks').select('id,label,completed,completed_by_name,updated_at').order('position');
  if(r.error)throw r.error;
  taskRows=r.data||[];renderTasks();
  document.getElementById('task-status').textContent='';
 }catch(e){document.getElementById('task-status').textContent='Aufgaben konnten nicht geladen werden: '+(e.message||String(e));}
}
function renderTasks(){
 const list=document.getElementById('task-list');if(!list)return;
 list.innerHTML=taskRows.map((t,i)=>'<label class="task-row"><input type="checkbox" data-task-index="'+i+'" '+(t.completed?'checked ':'')+(taskBusy?'disabled ':'')+'><span><span class="task-label">'+escapeText(t.label)+'</span><small>'+(t.completed?'✓ Erledigt von '+escapeText(t.completed_by_name||'Gruppenmitglied'):'Noch offen')+'</small></span></label>').join('');
 for(const input of list.querySelectorAll('input'))input.addEventListener('change',()=>setTask(Number(input.dataset.taskIndex),input.checked));
}
async function setTask(index,completed){
 if(taskBusy||!sb||!authUser||!groupJoined){renderTasks();return;}
 const task=taskRows[index];if(!task){renderTasks();return;}
 taskBusy=true;renderTasks();document.getElementById('task-status').textContent='Wird gespeichert …';
 try{
  const r=await sb.rpc('set_organization_task',{p_id:task.id,p_completed:completed});
  if(r.error)throw r.error;
  taskBusy=false;await refreshTasks();
 }catch(e){taskBusy=false;renderTasks();document.getElementById('task-status').textContent='Nicht gespeichert: '+(e.message||String(e));}
}

render();renderIdeas();initLive();

