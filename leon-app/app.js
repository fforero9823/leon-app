'use strict';
const KEY='leon-v1';
const CATS=['home','transport','food','care','fun','loans','savings','pets','insurance','taxes','gifts','legal','other'];
const L={
es:{budgetTab:"Presupuesto",statsTab:"Análisis",newCat:"+ Nueva categoría",catName:"Nombre de la categoría",vs:"Comparado con {m}",months:"Gastos de los últimos 6 meses",tips:"Para ti",noData:"Registra ingresos y gastos para ver tu análisis.",noPrev:"La comparación aparece cuando tengas dos meses registrados.",balance:"Balance",more:"Llevas {x} más gastado que en {m}.",less:"Llevas {x} menos gastado que en {m}.",overTip:"{c} va {x} por encima del plan.",allGood:"Ninguna categoría se ha pasado del plan.",saveLow:"Has ahorrado el {p}% de tus ingresos. Intenta llegar al 10%.",saveOk:"Muy bien: has ahorrado el {p}% de tus ingresos.",top:"{c} es tu mayor gasto: {p}% del total.",perDay:"Te quedan {x} por día hasta fin de mes.",negative:"Lo gastado y pendiente supera tus ingresos en {x}.",noIncome:"Anota tus ingresos del mes para que el análisis sea correcto.",partial:"El mes actual aún no termina.",loc:'es-CO',hello:'Hola, Silvia',nav:['Inicio','Plan','+ Gasto','Metas','Más'],cats:['Vivienda','Transporte','Comida','Cuidado personal','Entretenimiento','Préstamos','Ahorro','Mascotas','Seguros','Impuestos','Regalos','Legal','Otros'],
free:'Disponible de verdad',freeNote:'Ya descuenta lo que falta por pagar',in:'Entró',out:'Gastado',due:'Falta por pagar',paid:'Ya pagué',allPaid:'Nada pendiente este mes.',recent:'Movimientos',none:'Todavía no hay movimientos.',hide:'Ocultar',show:'Mostrar',
left:'Te quedan',over:'Te pasaste por',of:'de',addPlan:'+ Agregar al plan',planNote:'Lo que pongas aquí se repite cada mes.',emptyPlan:'Tu plan está vacío.',expense:'Gasto',income:'Ingreso',incomes:'Ingresos',addIncome:'+ Agregar ingreso',
amount:'Monto',currency:'Moneda',category:'Categoría',note:'Descripción',date:'Fecha',planned:'Del plan',noPlan:'Ninguno',save:'Guardar',cancel:'Cancelar',del:'Eliminar',sure:'¿Eliminar?',
newGoal:'+ Nueva meta',goalName:'¿Para qué quieres ahorrar?',goalSum:'¿Cuánto necesitas?',goalSaved:'Ya tienes ahorrado',deposit:'Abonar',edit:'Editar',noGoals:'Crea tu primera meta.',
language:'Idioma',dark:'Modo oscuro',light:'Modo claro',rates:'Tasas de cambio',update:'Actualizar ahora',updated:'TRM del {d}',manual:'Puedes escribirlas a mano si no hay internet.',failed:'No se pudo actualizar. Revisa tu internet.',
backup:'Tus datos',backupNote:'Viven solo en este celular. Exporta una copia cada cierto tiempo y guárdala en Drive.',export:'Exportar copia',import:'Importar copia',last:'Última copia: {d}',never:'Aún no has hecho una copia.',remind:'Haz una copia de tus datos',
replace:'Esto reemplaza los datos de este celular. ¿Continuar?',imported:'Datos importados.',bad:'Ese archivo no es una copia de León.',wipe:'Borrar todo',wipeAsk:'¿Borrar TODOS los datos? No se puede deshacer.',full:'No se pudo guardar en el celular.',corrupt:'No pude leer tus datos guardados. Importa tu última copia.'},
en:{budgetTab:"Budget",statsTab:"Insights",newCat:"+ New category",catName:"Category name",vs:"Compared with {m}",months:"Spending, last 6 months",tips:"For you",noData:"Add income and expenses to see insights.",noPrev:"Comparison appears once you have two months of data.",balance:"Balance",more:"You have spent {x} more than in {m}.",less:"You have spent {x} less than in {m}.",overTip:"{c} is {x} over budget.",allGood:"No category is over budget.",saveLow:"You have saved {p}% of your income. Aim for 10%.",saveOk:"Great: you have saved {p}% of your income.",top:"{c} is your biggest spend: {p}% of the total.",perDay:"You have {x} per day until month end.",negative:"Spent plus pending exceeds your income by {x}.",noIncome:"Add this month’s income so the analysis is accurate.",partial:"This month is not over yet.",loc:'en-US',hello:'Hi, Silvia',nav:['Home','Budget','+ Add','Goals','More'],cats:['Housing','Transport','Food','Personal care','Entertainment','Loans','Savings','Pets','Insurance','Taxes','Gifts','Legal','Other'],
free:'Truly available',freeNote:'Unpaid bills already taken out',in:'Income',out:'Spent',due:'Still to pay',paid:'Paid',allPaid:'Nothing pending this month.',recent:'Activity',none:'No activity yet.',hide:'Hide',show:'Show',
left:'Left:',over:'Over by',of:'of',addPlan:'+ Add to budget',planNote:'Items here repeat every month.',emptyPlan:'Your budget is empty.',expense:'Expense',income:'Income',incomes:'Income',addIncome:'+ Add income',
amount:'Amount',currency:'Currency',category:'Category',note:'Description',date:'Date',planned:'Budget item',noPlan:'None',save:'Save',cancel:'Cancel',del:'Delete',sure:'Delete?',
newGoal:'+ New goal',goalName:'What are you saving for?',goalSum:'How much do you need?',goalSaved:'Already saved',deposit:'Add money',edit:'Edit',noGoals:'Create your first goal.',
language:'Language',dark:'Dark mode',light:'Light mode',rates:'Exchange rates',update:'Update now',updated:'TRM of {d}',manual:'You can type them if you are offline.',failed:'Could not update. Check your connection.',
backup:'Your data',backupNote:'It lives only on this phone. Export a copy now and then and keep it in Drive.',export:'Export backup',import:'Import backup',last:'Last backup: {d}',never:'No backup yet.',remind:'Back up your data',
replace:'This replaces the data on this phone. Continue?',imported:'Data imported.',bad:'That file is not a León backup.',wipe:'Erase everything',wipeAsk:'Erase ALL data? This cannot be undone.',full:'Could not save on this phone.',corrupt:'Your saved data could not be read. Import your latest backup.'},
it:{budgetTab:"Budget",statsTab:"Analisi",newCat:"+ Nuova categoria",catName:"Nome della categoria",vs:"Rispetto a {m}",months:"Spese degli ultimi 6 mesi",tips:"Per te",noData:"Aggiungi entrate e spese per vedere l’analisi.",noPrev:"Il confronto compare con due mesi di dati.",balance:"Saldo",more:"Hai speso {x} in più rispetto a {m}.",less:"Hai speso {x} in meno rispetto a {m}.",overTip:"{c} supera il budget di {x}.",allGood:"Nessuna categoria supera il budget.",saveLow:"Hai risparmiato il {p}% delle entrate. Punta al 10%.",saveOk:"Brava: hai risparmiato il {p}% delle entrate.",top:"{c} è la spesa maggiore: {p}% del totale.",perDay:"Hai {x} al giorno fino a fine mese.",negative:"Speso e da pagare superano le entrate di {x}.",noIncome:"Aggiungi le entrate del mese per un’analisi corretta.",partial:"Il mese in corso non è finito.",loc:'it-IT',hello:'Ciao, Silvia',nav:['Home','Budget','+ Spesa','Obiettivi','Altro'],cats:['Casa','Trasporti','Cibo','Cura personale','Svago','Prestiti','Risparmi','Animali','Assicurazioni','Tasse','Regali','Legale','Altro'],
free:'Disponibile davvero',freeNote:'Già tolto quello che devi pagare',in:'Entrate',out:'Speso',due:'Da pagare',paid:'Pagato',allPaid:'Niente in sospeso questo mese.',recent:'Movimenti',none:'Ancora nessun movimento.',hide:'Nascondi',show:'Mostra',
left:'Ti restano',over:'Hai superato di',of:'di',addPlan:'+ Aggiungi al budget',planNote:'Queste voci si ripetono ogni mese.',emptyPlan:'Il budget è vuoto.',expense:'Spesa',income:'Entrata',incomes:'Entrate',addIncome:'+ Aggiungi entrata',
amount:'Importo',currency:'Valuta',category:'Categoria',note:'Descrizione',date:'Data',planned:'Voce del budget',noPlan:'Nessuna',save:'Salva',cancel:'Annulla',del:'Elimina',sure:'Eliminare?',
newGoal:'+ Nuovo obiettivo',goalName:'Per cosa vuoi risparmiare?',goalSum:'Quanto ti serve?',goalSaved:'Già risparmiato',deposit:'Versa',edit:'Modifica',noGoals:'Crea il primo obiettivo.',
language:'Lingua',dark:'Modalità scura',light:'Modalità chiara',rates:'Tassi di cambio',update:'Aggiorna ora',updated:'TRM del {d}',manual:'Puoi scriverli se sei offline.',failed:'Aggiornamento non riuscito. Controlla la connessione.',
backup:'I tuoi dati',backupNote:'Restano solo su questo telefono. Esporta ogni tanto una copia e salvala su Drive.',export:'Esporta copia',import:'Importa copia',last:'Ultima copia: {d}',never:'Nessuna copia ancora.',remind:'Fai una copia dei dati',
replace:'Questo sostituisce i dati sul telefono. Continuare?',imported:'Dati importati.',bad:'Il file non è una copia di León.',wipe:'Cancella tutto',wipeAsk:'Cancellare TUTTI i dati? Non si può annullare.',full:'Impossibile salvare sul telefono.',corrupt:'Impossibile leggere i dati salvati. Importa l’ultima copia.'},
pt:{budgetTab:"Orçamento",statsTab:"Análise",newCat:"+ Nova categoria",catName:"Nome da categoria",vs:"Comparado com {m}",months:"Gastos dos últimos 6 meses",tips:"Para você",noData:"Registre receitas e gastos para ver a análise.",noPrev:"A comparação aparece com dois meses de dados.",balance:"Saldo",more:"Você gastou {x} a mais que em {m}.",less:"Você gastou {x} a menos que em {m}.",overTip:"{c} está {x} acima do plano.",allGood:"Nenhuma categoria passou do plano.",saveLow:"Você guardou {p}% da renda. Tente chegar a 10%.",saveOk:"Muito bem: você guardou {p}% da renda.",top:"{c} é seu maior gasto: {p}% do total.",perDay:"Você tem {x} por dia até o fim do mês.",negative:"Gasto e pendente superam sua renda em {x}.",noIncome:"Anote a renda do mês para a análise ficar correta.",partial:"O mês atual ainda não terminou.",loc:'pt-BR',hello:'Oi, Silvia',nav:['Início','Plano','+ Gasto','Metas','Mais'],cats:['Moradia','Transporte','Alimentação','Cuidado pessoal','Lazer','Empréstimos','Poupança','Pets','Seguros','Impostos','Presentes','Jurídico','Outros'],
free:'Disponível de verdade',freeNote:'Já desconta o que falta pagar',in:'Entrou',out:'Gasto',due:'Falta pagar',paid:'Paguei',allPaid:'Nada pendente este mês.',recent:'Movimentos',none:'Ainda não há movimentos.',hide:'Ocultar',show:'Mostrar',
left:'Restam',over:'Passou em',of:'de',addPlan:'+ Adicionar ao plano',planNote:'Estes itens se repetem todo mês.',emptyPlan:'Seu plano está vazio.',expense:'Gasto',income:'Receita',incomes:'Receitas',addIncome:'+ Adicionar receita',
amount:'Valor',currency:'Moeda',category:'Categoria',note:'Descrição',date:'Data',planned:'Item do plano',noPlan:'Nenhum',save:'Salvar',cancel:'Cancelar',del:'Excluir',sure:'Excluir?',
newGoal:'+ Nova meta',goalName:'Para que você quer guardar?',goalSum:'De quanto precisa?',goalSaved:'Já guardado',deposit:'Guardar',edit:'Editar',noGoals:'Crie sua primeira meta.',
language:'Idioma',dark:'Modo escuro',light:'Modo claro',rates:'Taxas de câmbio',update:'Atualizar agora',updated:'TRM de {d}',manual:'Você pode digitar se estiver sem internet.',failed:'Não foi possível atualizar. Verifique a internet.',
backup:'Seus dados',backupNote:'Ficam só neste celular. Exporte uma cópia de vez em quando e guarde no Drive.',export:'Exportar cópia',import:'Importar cópia',last:'Última cópia: {d}',never:'Nenhuma cópia ainda.',remind:'Faça uma cópia dos dados',
replace:'Isto substitui os dados deste celular. Continuar?',imported:'Dados importados.',bad:'Esse arquivo não é uma cópia do León.',wipe:'Apagar tudo',wipeAsk:'Apagar TODOS os dados? Não dá para desfazer.',full:'Não foi possível salvar no celular.',corrupt:'Não consegui ler os dados salvos. Importe sua última cópia.'}};

const fresh=()=>({app:'leon',v:1,lang:'es',cur:'EUR',theme:'light',hide:false,rates:{usd:3386.6,eurusd:1.0695,date:'2026-12-25',checked:0},cats:[],plan:[],tx:[],goals:[],lastBackup:null});
const CURS=['EUR','USD','COP'];
const isNum=n=>typeof n==='number'&&isFinite(n);
const safeId=s=>typeof s==='string'&&/^[\w-]{1,40}$/.test(s);
const allCats=d=>[...CATS,...(Array.isArray(d.cats)?d.cats.map(c=>c.id):[])];
function valid(d){
  return !!d&&d.app==='leon'&&d.v===1&&!!L[d.lang]&&CURS.includes(d.cur)&&!!d.rates&&d.rates.usd>0&&d.rates.eurusd>0
    &&[d.plan,d.tx,d.goals].every(Array.isArray)
    &&(d.cats===undefined||(Array.isArray(d.cats)&&d.cats.every(c=>safeId(c.id)&&typeof c.name==='string')))
    &&d.plan.every(p=>safeId(p.id)&&allCats(d).includes(p.cat)&&typeof p.name==='string'&&isNum(p.eur))
    &&d.tx.every(t=>safeId(t.id)&&['in','out'].includes(t.type)&&isNum(t.amt)&&isNum(t.eur)&&CURS.includes(t.cur)&&/^\d{4}-\d\d-\d\d$/.test(t.date)&&typeof t.note==='string'&&(t.type==='in'||allCats(d).includes(t.cat)))
    &&d.goals.every(g=>safeId(g.id)&&typeof g.name==='string'&&isNum(g.target)&&g.target>0&&isNum(g.saved));
}
let view2='budget',S=fresh(),loadError=false,tab=0,month=today().slice(0,7);
try{const raw=localStorage.getItem(KEY);if(raw){const d=JSON.parse(raw);if(valid(d))S={cats:[],...d};else loadError=true;}}catch(e){loadError=true;}

function today(){const d=new Date();return new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10);}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7);}
const T=()=>L[S.lang];
function save(){
  if(loadError)return; // no pisar datos que no se pudieron leer
  try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){alert(T().full);}
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Todo se guarda también en euros, con la tasa del día en que se registró.
const perEur=c=>c==='EUR'?1:c==='USD'?S.rates.eurusd:S.rates.eurusd*S.rates.usd;
const toEur=(a,c)=>a/perEur(c);
function fmt(a,c){const d=c==='COP'?0:2;return new Intl.NumberFormat(T().loc,{style:'currency',currency:c,currencyDisplay:c==='EUR'?'narrowSymbol':'symbol',minimumFractionDigits:d,maximumFractionDigits:d}).format(a);}
const money=eur=>S.hide?'••••':fmt(eur*perEur(S.cur),S.cur);
const sum=a=>a.reduce((n,x)=>n+x.eur,0);
const ofMonth=()=>S.tx.filter(t=>t.date.startsWith(month));
const saved=g=>g.saved+sum(S.tx.filter(t=>t.goal===g.id));
const pending=()=>{const done=new Set(ofMonth().map(t=>t.plan));return S.plan.filter(p=>p.eur>0&&!done.has(p.id));};
// Lo que falta: en cada gasto del plan sin ningún pago este mes.
const catName=c=>CATS.includes(c)?T().cats[CATS.indexOf(c)]:(S.cats.find(x=>x.id===c)||{name:'?'}).name;
const monthName=()=>new Intl.DateTimeFormat(T().loc,{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(month+'-15T00:00:00Z'));

const btn=(act,label,cls='',id='')=>`<button type="button" class="${cls}" data-act="${act}" data-id="${esc(id)}">${label}</button>`;
function header(){
  return `<div class="row"><img src="icons/logo.svg" width="52" height="52" alt="León"><div class="grow"><div class="soft">${T().hello}</div><h1>${tab===4?'León':T().nav[tab].replace('+ ','')}</h1></div>${btn('theme',S.theme==='dark'?'☀':'☾','',)}</div>`;
}
const monthBar=()=>`<div class="row">${btn('prev','‹')}<b class="grow" style="text-align:center">${monthName()}</b>${btn('next','›')}</div>`;
const bar=(v,max,over)=>`<div class="bar"><i class="${over?'o':''}" style="width:${max>0?Math.min(100,v/max*100):v>0?100:0}%"></i></div>`;

function home(){
  const t=T(),m=ofMonth(),inc=sum(m.filter(x=>x.type==='in')),out=sum(m.filter(x=>x.type==='out')),due=pending();
  const old=S.tx.length&&(!S.lastBackup||Date.now()-new Date(S.lastBackup)>30*864e5);
  return monthBar()
  +`<div class="seg">${CURS.map(c=>btn('cur',c,S.cur===c?'on':'',c)).join('')}</div>
  <div class="hero"><div class="row"><span class="grow">${t.free}</span>${btn('hide',S.hide?t.show:t.hide)}</div><b class="big">${money(inc-out-sum(due))}</b><small>${t.freeNote}</small>
  <div class="row">${btn('income',`<small>${t.in} +</small><b>${money(inc)}</b>`,'box')}<div class="box o"><small>${t.out}</small><b>${money(out)}</b></div></div></div>`
  +(old?btn('export',t.remind,'tint'):'')
  +`<h2>${t.due} · ${money(sum(due))}</h2>`
  +(due.length?due.map(p=>`<div class="card"><div class="row"><div class="grow"><b>${esc(p.name)}</b><div class="soft">${money(p.eur)}</div></div>${btn('pay',t.paid,'tint',p.id)}</div></div>`).join(''):`<div class="soft">${t.allPaid}</div>`)
  +`<h2>${t.recent}</h2>`
  +(m.length?[...m].sort((a,b)=>b.date.localeCompare(a.date)).map(x=>btn('edit-tx',`<span class="grow"><b>${esc(x.note||(x.type==='in'?t.income:catName(x.cat)))}</b><br><span class="soft">${x.date} · ${x.type==='in'?t.income:catName(x.cat)}</span></span><b class="${x.type==='in'?'':'warn'}">${x.type==='in'?'+':'−'} ${S.hide?'••••':fmt(x.amt,x.cur)}</b>`,'item',x.id)).join(''):`<div class="soft">${t.none}</div>`);
}
function budget(){
  const t=T(),out=ofMonth().filter(x=>x.type==='out');
  const cards=allCats(S).map(c=>{
    const custom=!CATS.includes(c);
    const items=S.plan.filter(p=>p.cat===c),real=sum(out.filter(x=>x.cat===c)),plan=sum(items);
    if(!items.length&&!real&&!custom)return '';
    const over=real-plan>0.005;
    return `<div class="card"><div class="row"><b class="grow">${esc(catName(c))}</b>${custom?btn('edit-cat',t.edit,'link',c):''}</div><span class="soft">${money(real)} ${t.of} ${money(plan)}</span>${bar(real,plan,over)}<span class="${over?'warn':'soft'}">${over?t.over+' '+money(real-plan):t.left+' '+money(plan-real)}</span>
    ${items.map(p=>btn('edit-plan',`<span class="grow">${esc(p.name)}</span><span class="soft">${money(p.eur)}</span>`,'item',p.id)).join('')}</div>`;
  }).join('');
  return monthBar()+`<div class="soft">${t.planNote}</div>`+(cards||`<div class="soft">${t.emptyPlan}</div>`)+btn('new-plan',t.addPlan,'cta')+btn('new-cat',t.newCat,'tint');
}
const shift=(ym,n)=>{const [y,m]=ym.split('-').map(Number);return new Date(Date.UTC(y,m-1+n,1)).toISOString().slice(0,7);};
const nameOf=ym=>new Intl.DateTimeFormat(T().loc,{month:'long',timeZone:'UTC'}).format(new Date(ym+'-15T00:00:00Z'));
const fill=(text,o)=>text.replace(/\{(\w)\}/g,(_,k)=>o[k]);
function data(ym){
  const m=S.tx.filter(x=>x.date.startsWith(ym)),out=m.filter(x=>x.type==='out');
  return {n:m.length,inc:sum(m.filter(x=>x.type==='in')),out:sum(out),list:out,cat:c=>sum(out.filter(x=>x.cat===c))};
}
function stats(){
  const t=T(),now=data(month),pm=shift(month,-1),prev=data(pm),current=month===today().slice(0,7);
  if(!now.n)return monthBar()+`<div class="card soft">${t.noData}</div>`;
  const tips=[],diff=now.out-prev.out,free=now.inc-now.out-sum(pending());
  if(!now.inc)tips.push(t.noIncome);
  else if(free<0)tips.push(fill(t.negative,{x:money(-free)}));
  else if(current){const [y,m]=month.split('-').map(Number),days=new Date(y,m,0).getDate()-Number(today().slice(8))+1;tips.push(fill(t.perDay,{x:money(free/days)}));}
  if(prev.n&&Math.abs(diff)>0.005)tips.push(fill(diff>0?t.more:t.less,{x:money(Math.abs(diff)),m:nameOf(pm)}));
  const over=allCats(S).map(c=>({c,x:now.cat(c)-sum(S.plan.filter(p=>p.cat===c)),plan:sum(S.plan.filter(p=>p.cat===c))})).filter(o=>o.plan&&o.x>0.005).sort((a,b)=>b.x-a.x);
  if(over.length)over.slice(0,2).forEach(o=>tips.push(fill(t.overTip,{c:catName(o.c),x:money(o.x)})));else if(S.plan.length)tips.push(t.allGood);
  if(now.inc){const p=Math.round(now.cat('savings')/now.inc*100);tips.push(fill(p<10?t.saveLow:t.saveOk,{p}));}
  const top=allCats(S).filter(c=>c!=='savings').map(c=>({c,x:now.cat(c)})).sort((a,b)=>b.x-a.x)[0];
  if(top.x>0)tips.push(fill(t.top,{c:catName(top.c),p:Math.round(top.x/now.out*100)}));
  const six=[5,4,3,2,1,0].map(n=>shift(month,-n)).map(ym=>({ym,out:data(ym).out})),max=Math.max(...six.map(x=>x.out),1);
  const line=(label,a,b)=>`<div class="row"><span class="grow">${label}</span><span class="soft">${money(b)}</span><span>→</span><b>${money(a)}</b></div>`;
  const cats=allCats(S).filter(c=>now.cat(c)||prev.cat(c));
  return monthBar()+(current?`<div class="soft">${t.partial}</div>`:'')
  +`<div class="card"><h2>${t.tips}</h2>${tips.map(x=>`<div>• ${esc(x)}</div>`).join('')}</div>`
  +`<div class="card"><h2>${t.months}</h2>${six.map(x=>`<div><div class="row"><span class="grow soft">${nameOf(x.ym)}</span><span>${money(x.out)}</span></div>${bar(x.out,max,x.ym===month)}</div>`).join('')}</div>`
  +`<div class="card"><h2>${fill(t.vs,{m:nameOf(pm)})}</h2>${prev.n?line(t.in,now.inc,prev.inc)+line(t.out,now.out,prev.out)+line(t.balance,now.inc-now.out,prev.inc-prev.out)+'<hr style="width:100%;border-color:var(--line)">'+cats.map(c=>line(esc(catName(c)),now.cat(c),prev.cat(c))).join(''):`<span class="soft">${t.noPrev}</span>`}</div>`;
}
const plans=()=>`<div class="seg">${btn('view',T().budgetTab,view2==='budget'?'on':'','budget')}${btn('view',T().statsTab,view2==='stats'?'on':'','stats')}</div>`+(view2==='stats'?stats():budget());
function catSheet(old){
  const t=T();
  openSheet(t.newCat.replace('+ ',''),field(t.catName,inp('name',old?old.name:'','text','maxlength="30" required')),
    v=>{const name=v.name.trim();if(!name)return;if(old)old.name=name;else S.cats.push({id:'c'+uid(),name});},
    // Al eliminar, sus gastos pasan a "Otros" para no perderlos.
    old&&(()=>{[...S.plan,...S.tx].forEach(x=>{if(x.cat===old.id)x.cat='other';});S.cats=S.cats.filter(c=>c.id!==old.id);}));
}
function goals(){
  const t=T();
  return (S.goals.length?S.goals.map(g=>{const v=saved(g);return `<div class="card"><div class="row"><b class="grow">${esc(g.name)}</b>${btn('edit-goal',t.edit,'link',g.id)}</div><span class="soft">${money(v)} ${t.of} ${money(g.target)}</span>${bar(v,g.target,true)}${btn('deposit',t.deposit,'tint',g.id)}</div>`;}).join(''):`<div class="soft">${t.noGoals}</div>`)+btn('new-goal',t.newGoal,'cta');
}
function more(){
  const t=T(),r=S.rates;
  return `<h2>${t.language}</h2><div class="seg">${[['es','Español'],['en','English'],['it','Italiano'],['pt','Português']].map(([k,n])=>btn('lang',n,S.lang===k?'on':'',k)).join('')}</div>
  ${btn('theme',S.theme==='dark'?t.light:t.dark)}
  <h2>${t.rates}</h2><div class="card"><span class="soft">${t.updated.replace('{d}',r.date)}</span><div><label for="usd">1 USD = COP</label><input id="usd" type="number" step="any" value="${r.usd}"></div><div><label for="eurusd">1 EUR = USD</label><input id="eurusd" type="number" step="any" value="${r.eurusd}"></div><span class="soft">1 EUR ≈ ${fmt(r.usd*r.eurusd,'COP')}. ${t.manual}</span>${btn('rates',t.update,'tint')}</div>
  <h2>${t.backup}</h2><div class="card"><span class="soft">${t.backupNote}</span><b>${S.lastBackup?t.last.replace('{d}',S.lastBackup.slice(0,10)):t.never}</b>${btn('export',t.export,'cta')}${btn('import',t.import,'tint')}<input id="file" type="file" accept=".json,application/json" hidden></div>
  ${btn('wipe',t.wipe,'link')}`;
}
function render(){
  document.documentElement.lang=S.lang;document.documentElement.dataset.theme=S.theme;
  view.innerHTML=header()+(loadError?`<div class="card warn">${T().corrupt}</div>`:'')+[home,plans,home,goals,more][tab]();
  nav.innerHTML=T().nav.map((n,i)=>btn('tab',n,i===2?'cta':i===tab?'sel':'',i)).join('');
}

/* Formularios */
const field=(label,html)=>`<div><label>${label}${html}</label></div>`;
const options=(list,sel)=>list.map(([v,n])=>`<option value="${esc(v)}"${v===sel?' selected':''}>${esc(n)}</option>`).join('');
const inp=(name,value,type='text',extra='')=>`<input name="${name}" type="${type}" value="${esc(value)}" ${extra}>`;
const amountFields=(label,amt,cur)=>field(label,inp('amt',amt,'number','step="any" min="0" inputmode="decimal" required'))+field(T().currency,`<select name="cur">${options(CURS.map(c=>[c,c]),cur)}</select>`);
const round=(n,c)=>c==='COP'?Math.round(n):Math.round(n*100)/100;
function openSheet(title,body,onSave,onDelete){
  const t=T();
  sheet.innerHTML=`<form method="dialog"><h2>${title}</h2>${body}<button class="cta" value="ok">${t.save}</button>${onDelete?`<button type="button" class="link" id="del">${t.del}</button>`:''}<button type="button" id="cancel">${t.cancel}</button></form>`;
  const f=sheet.querySelector('form');
  f.onsubmit=e=>{e.preventDefault();onSave(Object.fromEntries(new FormData(f)));sheet.close();save();render();};
  sheet.querySelector('#cancel').onclick=()=>sheet.close();
  if(onDelete)sheet.querySelector('#del').onclick=()=>{if(confirm(t.sure)){onDelete();sheet.close();save();render();}};
  sheet.showModal();
}
function txSheet(type,old,preset={}){
  const t=T(),x=old||{type,cat:'food',note:'',cur:S.cur,date:month===today().slice(0,7)?today():month+'-01',amt:'',...preset};
  const body=amountFields(t.amount,x.amt,x.cur)
    +(x.type==='out'?field(t.category,`<select name="cat">${options(allCats(S).map(c=>[c,catName(c)]),x.cat)}</select>`)
      +field(t.planned,`<select name="plan">${options([['',t.noPlan],...S.plan.map(p=>[p.id,p.name])],x.plan||'')}</select>`):'')
    +field(t.note,inp('note',x.note,'text','maxlength="80"'))+field(t.date,inp('date',x.date,'date','required'));
  openSheet(x.type==='in'?t.income:t.expense,body,v=>{
    const amt=Number(v.amt);
    // Si no cambian monto ni moneda, se conserva el valor con la tasa original.
    const eur=old&&amt===old.amt&&v.cur===old.cur?old.eur:toEur(amt,v.cur);
    const n={id:old?old.id:uid(),type:x.type,amt,cur:v.cur,eur,note:v.note.trim(),date:v.date};
    if(x.type==='out'){n.cat=v.cat;if(v.plan){n.plan=v.plan;const p=S.plan.find(p=>p.id===v.plan);if(p)n.cat=p.cat;}if(x.goal)n.goal=x.goal;}
    S.tx=S.tx.filter(y=>y.id!==n.id).concat(n);month=n.date.slice(0,7);
  },old&&(()=>{S.tx=S.tx.filter(y=>y.id!==old.id);}));
}
function planSheet(old){
  const t=T();
  openSheet(t.addPlan.replace('+ ',''),field(t.note,inp('name',old?old.name:'','text','maxlength="60" required'))+field(t.category,`<select name="cat">${options(allCats(S).map(c=>[c,catName(c)]),old?old.cat:'home')}</select>`)+amountFields(t.amount,old?round(old.eur*perEur(S.cur),S.cur):'',S.cur),
    v=>{const n={id:old?old.id:uid(),name:v.name.trim()||catName(v.cat),cat:v.cat,eur:toEur(Number(v.amt),v.cur)};if(old)Object.assign(old,n);else S.plan.push(n);},
    old&&(()=>{S.plan=S.plan.filter(p=>p.id!==old.id);}));
}
function goalSheet(old){
  const t=T(),show=e=>round(e*perEur(S.cur),S.cur);
  openSheet(t.newGoal.replace('+ ',''),field(t.goalName,inp('name',old?old.name:'','text','maxlength="60" required'))+amountFields(t.goalSum,old?show(old.target):'',S.cur)+field(t.goalSaved,inp('saved',old?show(old.saved):0,'number','step="any" min="0"')),
    v=>{const target=toEur(Number(v.amt),v.cur);if(!(target>0))return;const n={id:old?old.id:uid(),name:v.name.trim()||'—',target,saved:toEur(Number(v.saved)||0,v.cur)};if(old)Object.assign(old,n);else S.goals.push(n);},
    old&&(()=>{S.goals=S.goals.filter(g=>g.id!==old.id);}));
}

/* Tasas: TRM oficial (datos.gov.co) y euro/dólar (Frankfurter) */
async function updateRates(manual){
  try{
    const get=u=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.json();});
    const [trm,eu]=await Promise.all([
      get('https://www.datos.gov.co/resource/32sa-8pi3.json?$limit=5&$order=vigenciadesde%20DESC'),
      get('https://api.frankfurter.dev/v1/latest?base=EUR&symbols=USD')]);
    const now=today(),row=trm.find(r=>r.vigenciadesde.slice(0,10)<=now)||trm[0];
    const usd=Number(row.valor),eurusd=Number(eu.rates.USD);
    if(!(usd>0&&eurusd>0))throw 0;
    S.rates={usd,eurusd,date:row.vigenciadesde.slice(0,10),checked:Date.now()};save();
    if(!sheet.open)render();
  }catch(e){if(manual)alert(T().failed);}
}
const stale=()=>Date.now()-(S.rates.checked||0)>4*3600e3;

/* Copias de seguridad */
function exportData(){
  S.lastBackup=new Date().toISOString();
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,1)],{type:'application/json'}));
  a.download=`leon-copia-${today()}.json`;a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),5000);save();render();
}
async function importData(file){
  let d;
  try{d=JSON.parse(await file.text());}catch(e){d=null;}
  if(!valid(d)){alert(T().bad);return;}
  if((S.tx.length||S.plan.length||S.goals.length)&&!confirm(T().replace))return;
  S={cats:[],...d};loadError=false;const last=S.tx.map(t=>t.date).sort().pop();if(last)month=last.slice(0,7);
  save();render();alert(T().imported);
}

const move=n=>{const [y,m]=month.split('-').map(Number);month=new Date(Date.UTC(y,m-1+n,1)).toISOString().slice(0,7);};
const ACT={
  tab:id=>{if(+id===2)return txSheet('out');tab=+id;scrollTo(0,0);},
  prev:()=>move(-1),next:()=>move(1),cur:c=>{S.cur=c;},hide:()=>{S.hide=!S.hide;},theme:()=>{S.theme=S.theme==='dark'?'light':'dark';},lang:l=>{S.lang=l;},
  income:()=>txSheet('in'),
  pay:id=>{const p=S.plan.find(p=>p.id===id);txSheet('out',null,{plan:p.id,cat:p.cat,note:p.name,cur:S.cur,amt:round(p.eur*perEur(S.cur),S.cur)});},
  'edit-tx':id=>{const x=S.tx.find(t=>t.id===id);txSheet(x.type,x);},
  view:v=>{view2=v;},'new-cat':()=>catSheet(),'edit-cat':id=>catSheet(S.cats.find(c=>c.id===id)),
  'new-plan':()=>planSheet(),'edit-plan':id=>planSheet(S.plan.find(p=>p.id===id)),
  'new-goal':()=>goalSheet(),'edit-goal':id=>goalSheet(S.goals.find(g=>g.id===id)),
  deposit:id=>{const g=S.goals.find(g=>g.id===id);txSheet('out',null,{cat:'savings',note:g.name,goal:g.id});},
  rates:()=>{updateRates(true);},export:()=>exportData(),import:()=>document.getElementById('file').click(),
  wipe:()=>{if(confirm(T().wipeAsk)){localStorage.removeItem(KEY);S=fresh();loadError=false;}}
};
const view=document.getElementById('view'),nav=document.getElementById('nav'),sheet=document.getElementById('sheet');
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');if(!b)return;
  const a=b.dataset.act;ACT[a](b.dataset.id);
  if(!['export','import','rates'].includes(a)&&!sheet.open){save();render();}
});
document.addEventListener('change',e=>{
  if(e.target.id==='file'&&e.target.files[0])importData(e.target.files[0]);
  if(e.target.id==='usd'||e.target.id==='eurusd'){const n=Number(e.target.value);if(n>0){S.rates[e.target.id]=n;S.rates.date=today();S.rates.checked=Date.now();save();}render();}
});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&stale())updateRates();});
render();
if(stale())updateRates();
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
