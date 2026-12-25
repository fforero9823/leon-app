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

/* Textos añadidos */
const X={
es:['Mis categorías','Cambia nombres u oculta las que no uses.','Ocultar','Mostrar','oculta','Restaurar nombre','Deshacer','Eliminado','Datos reemplazados','Tipo','Los cambios valen desde {m} en adelante. Los meses anteriores no cambian.','Se quita desde {m}; los meses anteriores se conservan.','Con esto queda pagado','Pagaste {a} de {b}','Escribe un monto válido, mayor que cero.','Retirar','Retiro de {g}','No puedes retirar más de lo ahorrado.','Hoy'],
en:['My categories','Rename them or hide the ones you don’t use.','Hide','Show','hidden','Restore name','Undo','Deleted','Data replaced','Type','Changes apply from {m} onward. Earlier months stay the same.','Removed from {m}; earlier months are kept.','This settles the bill','Paid {a} of {b}','Enter a valid amount above zero.','Withdraw','Withdrawal from {g}','You can’t withdraw more than you saved.','Today'],
it:['Le mie categorie','Rinomina o nascondi quelle che non usi.','Nascondi','Mostra','nascosta','Ripristina nome','Annulla','Eliminato','Dati sostituiti','Tipo','Le modifiche valgono da {m} in poi. I mesi precedenti non cambiano.','Rimossa da {m}; i mesi precedenti restano.','Con questo è pagato','Pagati {a} di {b}','Scrivi un importo valido, maggiore di zero.','Preleva','Prelievo da {g}','Non puoi prelevare più di quanto hai risparmiato.','Oggi'],
pt:['Minhas categorias','Renomeie ou oculte as que não usa.','Ocultar','Mostrar','oculta','Restaurar nome','Desfazer','Excluído','Dados substituídos','Tipo','As mudanças valem de {m} em diante. Os meses anteriores não mudam.','Removido a partir de {m}; os meses anteriores ficam.','Com isto fica pago','Pagou {a} de {b}','Digite um valor válido, maior que zero.','Retirar','Retirada de {g}','Não dá para retirar mais do que guardou.','Hoje']};
const XK=['myCats','myCatsNote','hideCat','showCat','isHidden','restore','undo','deleted','replaced','type','fromNote','endNote','settled','partPaid','badAmt','withdraw','withdrawNote','tooMuch','today'];
Object.keys(X).forEach(l=>XK.forEach((k,i)=>{L[l][k]=X[l][i];}));
/* Textos de bloqueo, avisos y copias */
const Y={
es:['Bloqueo','Pide un PIN al abrir León. Es opcional.','Activar PIN','Cambiar PIN','Quitar PIN','PIN de 4 números','Repite el PIN','Los dos PIN no coinciden.','El PIN debe tener 4 números.','PIN incorrecto.','Espera {s} segundos.','Entrar','Usar huella','Quitar huella','No se pudo usar la huella.','Olvidé mi PIN','Se borrarán TODOS los datos de este celular y podrás importar tu copia. ¿Continuar?','¿Guardar una copia ahora? Si olvidas el PIN la vas a necesitar.','Día de pago (1 a 31, opcional)','vence el día {d}','vencido (día {d})','Avisarme en Calendar','Pagar: {n}','Guardar en Drive','Guarda la copia del mes','El día debe estar entre 1 y 31.'],
en:['Lock','Ask for a PIN when León opens. Optional.','Set a PIN','Change PIN','Remove PIN','4-digit PIN','Repeat the PIN','The two PINs do not match.','The PIN needs 4 digits.','Wrong PIN.','Wait {s} seconds.','Unlock','Use fingerprint','Remove fingerprint','Could not use the fingerprint.','I forgot my PIN','ALL data on this phone will be erased and you can import your backup. Continue?','Save a backup now? You will need it if you forget the PIN.','Payment day (1–31, optional)','due on day {d}','overdue (day {d})','Remind me in Calendar','Pay: {n}','Save to Drive','Save this month’s backup','The day must be between 1 and 31.'],
it:['Blocco','Chiede un PIN all’apertura di León. Facoltativo.','Attiva PIN','Cambia PIN','Rimuovi PIN','PIN di 4 cifre','Ripeti il PIN','I due PIN non coincidono.','Il PIN deve avere 4 cifre.','PIN errato.','Attendi {s} secondi.','Entra','Usa impronta','Rimuovi impronta','Impossibile usare l’impronta.','Ho dimenticato il PIN','Verranno cancellati TUTTI i dati del telefono e potrai importare la copia. Continuare?','Salvare una copia adesso? Ti servirà se dimentichi il PIN.','Giorno di pagamento (1–31, facoltativo)','scade il giorno {d}','scaduto (giorno {d})','Avvisami su Calendar','Pagare: {n}','Salva su Drive','Salva la copia del mese','Il giorno deve essere tra 1 e 31.'],
pt:['Bloqueio','Pede um PIN ao abrir o León. É opcional.','Ativar PIN','Trocar PIN','Remover PIN','PIN de 4 números','Repita o PIN','Os dois PIN não coincidem.','O PIN deve ter 4 números.','PIN incorreto.','Espere {s} segundos.','Entrar','Usar digital','Remover digital','Não foi possível usar a digital.','Esqueci meu PIN','TODOS os dados deste celular serão apagados e você poderá importar a cópia. Continuar?','Salvar uma cópia agora? Você vai precisar se esquecer o PIN.','Dia do pagamento (1 a 31, opcional)','vence dia {d}','vencido (dia {d})','Avisar no Calendar','Pagar: {n}','Salvar no Drive','Salve a cópia do mês','O dia deve ser entre 1 e 31.']};
const YK=['lockT','lockNote','pinOn','pinChange','pinOff','pin4','pinAgain','pinDiff','pinBad','pinWrong','wait','enter','bioOn','bioOff','bioFail','forgot','forgotAsk','backupAsk','payDay','dueDay','lateDay','remindCal','payTitle','drive','monthBackup','dayBad'];
Object.keys(Y).forEach(l=>YK.forEach((k,i)=>{L[l][k]=Y[l][i];}));
const fresh=()=>({app:'leon',v:1,lang:'es',cur:'EUR',theme:'light',hide:false,rates:{usd:3386.6,eurusd:1.0695,date:'2026-12-25',checked:0},cats:[],names:{},hidden:[],plan:[],tx:[],goals:[],lastBackup:null});
const CURS=['EUR','USD','COP'];
const isNum=n=>typeof n==='number'&&isFinite(n);
const safeId=s=>typeof s==='string'&&/^[\w-]{1,40}$/.test(s);
const isMonth=s=>typeof s==='string'&&/^\d{4}-\d\d$/.test(s);
const allCats=d=>[...CATS,...(Array.isArray(d.cats)?d.cats.map(c=>c.id):[])];
// Datos de versiones anteriores: un gasto del plan sin historial vale para todos los meses.
function migrate(d){
  const s={...fresh(),...d};
  s.plan=s.plan.map(p=>p.versions?p:{id:p.id,end:null,versions:[{from:'0000-00',name:p.name,cat:p.cat,amt:p.eur,cur:'EUR'}]});
  s.goals=s.goals.map(g=>g.cur?g:{...g,cur:'EUR'});
  return s;
}
function valid(d){
  try{
    if(!(d&&d.app==='leon'&&d.v===1&&L[d.lang]&&CURS.includes(d.cur)&&d.rates.usd>0&&d.rates.eurusd>0&&[d.plan,d.tx,d.goals].every(Array.isArray)))return false;
    if(d.cats!==undefined&&!d.cats.every(c=>safeId(c.id)&&typeof c.name==='string'))return false;
    const s=migrate(d),cats=allCats(s);
    return Object.entries(s.names).every(([k,v])=>CATS.includes(k)&&typeof v==='string')
      &&s.hidden.every(c=>safeId(c))
      &&s.plan.every(p=>safeId(p.id)&&(p.end===null||isMonth(p.end))&&p.versions.length&&p.versions.every(v=>isMonth(v.from)&&typeof v.name==='string'&&cats.includes(v.cat)&&isNum(v.amt)&&CURS.includes(v.cur)&&(v.day===undefined||(Number.isInteger(v.day)&&v.day>=1&&v.day<=31))))
      &&s.tx.every(t=>safeId(t.id)&&['in','out'].includes(t.type)&&isNum(t.amt)&&isNum(t.eur)&&CURS.includes(t.cur)&&/^\d{4}-\d\d-\d\d$/.test(t.date)&&typeof t.note==='string'&&(t.type==='in'||cats.includes(t.cat)))
      &&s.goals.every(g=>safeId(g.id)&&typeof g.name==='string'&&isNum(g.target)&&g.target>0&&isNum(g.saved)&&CURS.includes(g.cur));
  }catch(e){return false;}
}
const localDate=d=>new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10);
function today(){const d=new Date();return new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10);}
let view2='budget',S=fresh(),loadError=false,tab=0,month=today().slice(0,7),seenMonth=month;
function load(){
  try{const raw=localStorage.getItem(KEY);if(raw){const d=JSON.parse(raw);if(valid(d)){S=migrate(d);loadError=false;}else loadError=true;}}catch(e){loadError=true;}
}
load();
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7);}
const T=()=>L[S.lang];
function save(){
  if(loadError)return; // no pisar datos que no se pudieron leer
  try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){alert(T().full);}
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const perEur=c=>c==='EUR'?1:c==='USD'?S.rates.eurusd:S.rates.eurusd*S.rates.usd;
const toEur=(a,c)=>a/perEur(c);
const conv=(a,from,to)=>from===to?a:toEur(a,from)*perEur(to);
// Valor de un movimiento en la moneda que se está viendo: exacto si es la misma;
// si no, se parte del valor en euros del día en que se registró.
const val=x=>x.cur===S.cur?x.amt:x.eur*perEur(S.cur);
const sum=a=>a.reduce((n,x)=>n+val(x),0);
function fmt(a,c){const d=c==='COP'?0:2;if(Math.abs(a)<0.005)a=0;return new Intl.NumberFormat(T().loc,{style:'currency',currency:c,currencyDisplay:c==='EUR'?'narrowSymbol':'symbol',minimumFractionDigits:d,maximumFractionDigits:d}).format(a);}
const money=v=>S.hide?'••••':fmt(v,S.cur);
const round=(n,c)=>c==='COP'?Math.round(n):Math.round(n*100)/100;
// Acepta 1.000.000 · 1,000.50 · 1.234,56 · 12,5
function parseAmt(text){
  let s=String(text).replace(/[\s$€]/g,'');
  if(!/^\d[\d.,]*$/.test(s)&&!/^[.,]\d+$/.test(s))return NaN;
  const dot=s.lastIndexOf('.'),com=s.lastIndexOf(',');
  let dec=-1;
  if(dot>=0&&com>=0)dec=Math.max(dot,com);
  else if(dot>=0||com>=0){const i=Math.max(dot,com),ch=s[i];if(s.indexOf(ch)===i&&(s.length-i-1!==3||s.slice(0,i)==='0'))dec=i;}
  const clean=x=>x.replace(/[.,]/g,'');
  return Number(dec<0?clean(s):(clean(s.slice(0,dec))||'0')+'.'+s.slice(dec+1));
}
const ofMonth=()=>S.tx.filter(t=>t.date.startsWith(month));

/* El plan cambia por mes sin reescribir el pasado */
function versionAt(p,m){
  if(p.end&&m>=p.end)return null;
  let out=null;
  [...p.versions].sort((a,b)=>a.from.localeCompare(b.from)).forEach(v=>{if(v.from<=m)out=v;});
  return out;
}
const planAt=m=>S.plan.map(p=>{const v=versionAt(p,m);return v&&{id:p.id,...v,value:conv(v.amt,v.cur,S.cur)};}).filter(Boolean);
const paidFor=(id,m)=>S.tx.filter(t=>t.plan===id&&t.date.startsWith(m));
function pendingAt(m){
  return planAt(m).map(p=>{const pays=paidFor(p.id,m);if(pays.some(t=>!t.partial))return null;const paid=sum(pays),due=p.value-paid;return due>0.005?{...p,paid,due}:null;}).filter(Boolean);
}
const dueTotal=m=>pendingAt(m).reduce((n,p)=>n+p.due,0);

/* Metas: abonos suman, retiros restan */
const moves=g=>S.tx.filter(t=>t.goal===g.id).reduce((n,t)=>n+(t.type==='out'?val(t):-val(t)),0);
const saved=g=>conv(g.saved,g.cur,S.cur)+moves(g);

const catName=c=>CATS.includes(c)?(S.names[c]||T().cats[CATS.indexOf(c)]):(S.cats.find(x=>x.id===c)||{name:'?'}).name;
const catChoices=keep=>allCats(S).filter(c=>!S.hidden.includes(c)||c===keep).map(c=>[c,catName(c)]);
const monthName=(m=month)=>new Intl.DateTimeFormat(T().loc,{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(m+'-15T00:00:00Z'));
const nameOf=ym=>new Intl.DateTimeFormat(T().loc,{month:'long',timeZone:'UTC'}).format(new Date(ym+'-15T00:00:00Z'));
const fill=(text,o)=>text.replace(/\{(\w)\}/g,(_,k)=>o[k]);
const shift=(ym,n)=>{const [y,m]=ym.split('-').map(Number);return new Date(Date.UTC(y,m-1+n,1)).toISOString().slice(0,7);};

const btn=(act,label,cls='',id='')=>`<button type="button" class="${cls}" data-act="${act}" data-id="${esc(id)}">${label}</button>`;
function header(){
  return `<div class="row"><img src="icons/logo.svg" width="52" height="52" alt="León"><div class="grow"><div class="soft">${T().hello}</div><h1>${tab===4?'León':T().nav[tab].replace('+ ','')}</h1></div>${btn('theme',S.theme==='dark'?'☀':'☾')}</div>`;
}
const monthBar=()=>`<div class="row">${btn('prev','‹')}<b class="grow" style="text-align:center">${monthName()}</b>${month!==today().slice(0,7)?btn('today',T().today,'tint'):''}${btn('next','›')}</div>`;
const bar=(v,max,over)=>`<div class="bar"><i class="${over?'o':''}" style="width:${max>0?Math.min(100,Math.max(0,v/max*100)):v>0?100:0}%"></i></div>`;

function dueLabel(p){
  if(!p.day)return '';
  const last=new Date(Date.UTC(+month.slice(0,4),+month.slice(5),0)).getUTCDate();
  const date=month+'-'+String(Math.min(p.day,last)).padStart(2,'0'),late=date<today();
  return `<div class="${late?'warn':'soft'}">${fill(late?T().lateDay:T().dueDay,{d:p.day})}</div>`;
}
function calendarUrl(p){
  const now=today(),ym=now.slice(0,7),mk=m=>m+'-'+String(Math.min(p.day,new Date(Date.UTC(+m.slice(0,4),+m.slice(5),0)).getUTCDate())).padStart(2,'0');
  const start=mk(ym)>=now?mk(ym):mk(shift(ym,1)),end=new Date(Date.parse(start+'T00:00:00Z')+864e5).toISOString().slice(0,10);
  // En meses cortos, los días 29 a 31 caen en el último día.
  const rule=p.day>28?'RRULE:FREQ=MONTHLY;BYMONTHDAY='+Array.from({length:p.day-27},(_,i)=>28+i).join(',')+';BYSETPOS=-1':'RRULE:FREQ=MONTHLY';
  return 'https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:fill(T().payTitle,{n:p.name}),dates:start.replace(/-/g,'')+'/'+end.replace(/-/g,''),recur:rule});
}
const openCalendar=p=>window.open(calendarUrl(p),'_blank','noopener');
function home(){
  const t=T(),m=ofMonth(),inc=sum(m.filter(x=>x.type==='in')),out=sum(m.filter(x=>x.type==='out')),due=pendingAt(month),total=dueTotal(month);
  const old=S.tx.length&&(!S.lastBackup||localDate(new Date(S.lastBackup)).slice(0,7)<today().slice(0,7));
  due.sort((a,b)=>(a.day||32)-(b.day||32));
  return monthBar()
  +`<div class="seg">${CURS.map(c=>btn('cur',c,S.cur===c?'on':'',c)).join('')}</div>
  <div class="hero"><div class="row"><span class="grow">${t.free}</span>${btn('hide',S.hide?t.show:t.hide)}</div><b class="big">${money(inc-out-total)}</b><small>${t.freeNote}</small>
  <div class="row">${btn('income',`<small>${t.in} +</small><b>${money(inc)}</b>`,'box')}<div class="box o"><small>${t.out}</small><b>${money(out)}</b></div></div></div>`
  +(old?btn(canShare()?'share':'export',t.monthBackup,'tint'):'')
  +`<h2>${t.due} · ${money(total)}</h2>`
  +(due.length?due.map(p=>`<div class="card"><div class="row"><div class="grow"><b>${esc(p.name)}</b><div class="soft">${p.paid?fill(t.partPaid,{a:money(p.paid),b:money(p.value)}):money(p.value)}</div>${dueLabel(p)}</div>${btn('pay',t.paid,'tint',p.id)}</div>${p.day?btn('cal',t.remindCal,'link',p.id):''}</div>`).join(''):`<div class="soft">${t.allPaid}</div>`)
  +`<h2>${t.recent}</h2>`
  +(m.length?[...m].sort((a,b)=>b.date.localeCompare(a.date)).map(x=>{const label=x.type==='in'?t.income:catName(x.cat);return btn('edit-tx',`<span class="grow"><b>${esc(x.note||label)}</b><br><span class="soft">${x.date} · ${esc(label)}</span></span><b class="${x.type==='in'?'':'warn'}">${x.type==='in'?'+':'−'} ${S.hide?'••••':fmt(x.amt,x.cur)}</b>`,'item',x.id);}).join(''):`<div class="soft">${t.none}</div>`);
}
function budget(){
  const t=T(),out=ofMonth().filter(x=>x.type==='out'),plan=planAt(month);
  const cards=allCats(S).map(c=>{
    const custom=!CATS.includes(c);
    const items=plan.filter(p=>p.cat===c),real=sum(out.filter(x=>x.cat===c)),total=items.reduce((n,p)=>n+p.value,0);
    if(!items.length&&!real&&(!custom||S.hidden.includes(c)))return '';
    const over=real-total>0.005;
    return `<div class="card"><div class="row"><b class="grow">${esc(catName(c))}</b>${btn('edit-cat',t.edit,'link',c)}</div><span class="soft">${money(real)} ${t.of} ${money(total)}</span>${bar(real,total,over)}<span class="${over?'warn':'soft'}">${over?t.over+' '+money(real-total):t.left+' '+money(total-real)}</span>
    ${items.map(p=>btn('edit-plan',`<span class="grow">${esc(p.name)}</span><span class="soft">${money(p.value)}</span>`,'item',p.id)).join('')}</div>`;
  }).join('');
  return monthBar()+`<div class="soft">${t.planNote}</div>`+(cards||`<div class="soft">${t.emptyPlan}</div>`)+btn('new-plan',t.addPlan,'cta')+btn('new-cat',t.newCat,'tint')+btn('cats',t.myCats,'link');
}
function data(ym){
  const m=S.tx.filter(x=>x.date.startsWith(ym)),out=m.filter(x=>x.type==='out');
  // Sacar plata de una meta no es un ingreso nuevo.
  return {n:m.length,inc:sum(m.filter(x=>x.type==='in')),earned:sum(m.filter(x=>x.type==='in'&&!x.goal)),out:sum(out),cat:c=>sum(out.filter(x=>x.cat===c))};
}
function stats(){
  const t=T(),now=data(month),pm=shift(month,-1),prev=data(pm),current=month===today().slice(0,7);
  if(!now.n)return monthBar()+`<div class="card soft">${t.noData}</div>`;
  const tips=[],diff=now.out-prev.out,free=now.inc-now.out-dueTotal(month),plan=planAt(month);
  if(!now.inc)tips.push(t.noIncome);
  else if(free<-0.005)tips.push(fill(t.negative,{x:money(-free)}));
  else if(current){const [y,m]=month.split('-').map(Number),days=new Date(y,m,0).getDate()-Number(today().slice(8))+1;tips.push(fill(t.perDay,{x:money(free/days)}));}
  if(prev.n&&Math.abs(diff)>0.005)tips.push(fill(diff>0?t.more:t.less,{x:money(Math.abs(diff)),m:nameOf(pm)}));
  const over=allCats(S).map(c=>{const total=plan.filter(p=>p.cat===c).reduce((n,p)=>n+p.value,0);return {c,x:now.cat(c)-total,total};}).filter(o=>o.total&&o.x>0.005).sort((a,b)=>b.x-a.x);
  if(over.length)over.slice(0,2).forEach(o=>tips.push(fill(t.overTip,{c:catName(o.c),x:money(o.x)})));else if(plan.length)tips.push(t.allGood);
  if(now.earned){const p=Math.round(now.cat('savings')/now.earned*100);tips.push(fill(p<10?t.saveLow:t.saveOk,{p}));}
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
function goals(){
  const t=T();
  return (S.goals.length?S.goals.map(g=>{const v=saved(g),target=conv(g.target,g.cur,S.cur);return `<div class="card"><div class="row"><b class="grow">${esc(g.name)}</b>${btn('edit-goal',t.edit,'link',g.id)}</div><span class="soft">${money(v)} ${t.of} ${money(target)}</span>${bar(v,target,true)}<div class="seg">${btn('deposit',t.deposit,'tint',g.id)}${v>0.005?btn('withdraw',t.withdraw,'',g.id):''}</div></div>`;}).join(''):`<div class="soft">${t.noGoals}</div>`)+btn('new-goal',t.newGoal,'cta');
}
function more(){
  const t=T(),r=S.rates;
  return `<h2>${t.language}</h2><div class="seg two">${[['es','Español'],['en','English'],['it','Italiano'],['pt','Português']].map(([k,n])=>btn('lang',n,S.lang===k?'on':'',k)).join('')}</div>
  ${btn('theme',S.theme==='dark'?t.light:t.dark)}${btn('cats',t.myCats)}
  <h2>${t.rates}</h2><div class="card"><span class="soft">${t.updated.replace('{d}',r.date)}</span><div><label for="usd">1 USD = COP</label><input id="usd" type="number" step="any" value="${r.usd}"></div><div><label for="eurusd">1 EUR = USD</label><input id="eurusd" type="number" step="any" value="${r.eurusd}"></div><span class="soft">1 EUR ≈ ${fmt(r.usd*r.eurusd,'COP')}. ${t.manual}</span>${btn('rates',t.update,'tint')}</div>
  <h2>${t.lockT}</h2><div class="card"><span class="soft">${t.lockNote}</span>${lockInfo?btn('pin',t.pinChange,'tint')+(hasBio?btn('bio',lockInfo.cred?t.bioOff:t.bioOn,'tint'):'')+btn('pin-off',t.pinOff,'link'):btn('pin',t.pinOn,'tint')}</div>
  <h2>${t.backup}</h2><div class="card"><span class="soft">${t.backupNote}</span><b>${S.lastBackup?t.last.replace('{d}',S.lastBackup.slice(0,10)):t.never}</b>${canShare()?btn('share',t.drive,'cta'):''}${btn('export',t.export,canShare()?'tint':'cta')}${btn('import',t.import,'tint')}<input id="file" type="file" accept=".json,.txt,application/json,text/plain" hidden></div>
  ${btn('wipe',t.wipe,'link')}`;
}
function render(){
  document.documentElement.lang=S.lang;document.documentElement.dataset.theme=S.theme;
  document.querySelector('meta[name=theme-color]').content=S.theme==='dark'?'#130D20':'#4A1F85';
  if(locked){if(!view.querySelector("#lockForm"))lockScreen();return;} // no borrar un PIN a medio escribir
  nav.hidden=false;
  view.innerHTML=header()+(loadError?`<div class="card warn">${T().corrupt}${btn('import',T().import,'tint')}${btn('wipe',T().wipe,'link')}<input id="file" type="file" accept=".json,.txt,application/json,text/plain" hidden></div>`:[home,plans,home,goals,more][tab]());
  nav.innerHTML=T().nav.map((n,i)=>btn('tab',n,i===2?'cta':i===tab?'sel':'',i)).join('');
}

/* Deshacer */
let undoTimer;
function offerUndo(before,text){
  clearTimeout(undoTimer);
  toast.innerHTML=`<span class="grow">${text}</span><button type="button" class="cta">${T().undo}</button>`;
  toast.hidden=false;
  toast.querySelector('button').onclick=()=>{S=JSON.parse(before);toast.hidden=true;save();render();};
  undoTimer=setTimeout(()=>{toast.hidden=true;},8000);
}

/* Formularios */
const field=(label,html)=>`<div><label>${label}${html}</label></div>`;
const options=(list,sel)=>list.map(([v,n])=>`<option value="${esc(v)}"${v===sel?' selected':''}>${esc(n)}</option>`).join('');
const inp=(name,value,type='text',extra='')=>`<input name="${name}" type="${type}" value="${esc(value)}" ${extra}>`;
const shown=(a,c)=>a===''?'':new Intl.NumberFormat(T().loc,{useGrouping:false,maximumFractionDigits:c==='COP'?0:2}).format(a);
const amountInput=(name,a,c,extra='required')=>inp(name,shown(a,c),'text',`inputmode="decimal" autocomplete="off" ${extra}`);
const amountFields=(label,amt,cur)=>field(label,amountInput('amt',amt,cur))+field(T().currency,`<select name="cur">${options(CURS.map(c=>[c,c]),cur)}</select>`);
// onSave devuelve false para dejar el formulario abierto.
function openSheet(title,body,onSave,onDelete,note=''){
  const t=T();
  toast.hidden=true;
  sheet.innerHTML=`<form method="dialog"><h2>${title}</h2>${body}<p class="soft" id="msg">${note}</p><button class="cta" value="ok">${t.save}</button>${onDelete?`<button type="button" class="link" id="del">${onDelete.label||t.del}</button>`:''}<button type="button" id="cancel">${t.cancel}</button></form>`;
  const f=sheet.querySelector('form');
  f.onsubmit=e=>{e.preventDefault();const error=onSave(Object.fromEntries(new FormData(f)));if(typeof error==='string'){const m=sheet.querySelector('#msg');m.textContent=error;m.className='warn';return;}sheet.close();save();render();};
  sheet.querySelector('#cancel').onclick=()=>sheet.close();
  if(onDelete)sheet.querySelector('#del').onclick=()=>{const before=JSON.stringify(S);onDelete.run();sheet.close();save();render();offerUndo(before,onDelete.label||t.deleted);};
  sheet.showModal();
  return f;
}
const remover=(run,label)=>({run,label});
function txSheet(type,old,preset={}){
  const t=T(),x=old||{type,cat:'food',note:'',cur:S.cur,date:month===today().slice(0,7)?today():month+'-01',amt:'',...preset};
  const listFor=m=>{const list=planAt(m).map(p=>[p.id,p.name]);const p=x.plan&&S.plan.find(p=>p.id===x.plan);if(p&&!list.some(i=>i[0]===p.id))list.push([p.id,p.versions[p.versions.length-1].name]);return [['',t.noPlan],...list];};
  const body=(old?field(t.type,`<select name="type">${options([['out',t.expense],['in',t.income]],x.type)}</select>`):'')
    +amountFields(t.amount,x.amt,x.cur)
    +`<div id="outOnly">`+field(t.category,`<select name="cat">${options(catChoices(x.cat),x.cat||'food')}</select>`)
      +field(t.planned,`<select name="plan">${options(listFor(x.date.slice(0,7)),x.plan||'')}</select>`)
      +`<label class="check"><input type="checkbox" name="settled" ${x.partial?'':'checked'}> ${t.settled}</label></div>`
    +field(t.note,inp('note',x.note,'text','maxlength="80"'))+field(t.date,inp('date',x.date,'date','required'));
  const f=openSheet(old?t.edit:x.type==='in'?t.income:t.expense,body,v=>{
    const amt=parseAmt(v.amt),kind=old?v.type:x.type;
    if(!(amt>0))return t.badAmt;
    // Si no cambian monto ni moneda, se conserva el valor con la tasa original.
    const same=old&&amt===old.amt&&v.cur===old.cur&&v.date===old.date;
    const eur=same?old.eur:toEur(amt,v.cur);
    const n={id:old?old.id:uid(),type:kind,amt,cur:v.cur,eur,note:v.note.trim(),date:v.date};
    if(x.goal)n.goal=x.goal;
    // Fecha pasada en pesos o dólares: se buscará la tasa de ese día.
    if(same?old.needRate:v.cur!=='EUR'&&v.date<today())n.needRate=true;
    if(kind==='out'){
      n.cat=v.cat;
      if(v.plan){n.plan=v.plan;if(!v.settled)n.partial=true;}
    }
    if(n.goal){
      const g=S.goals.find(g=>g.id===n.goal);
      if(g&&kind==='in'){const others=saved(g)+(old&&old.goal===g.id?(old.type==='in'?val(old):-val(old)):0);if(val(n)>others+0.005)return t.tooMuch;}
    }
    S.tx=S.tx.filter(y=>y.id!==n.id).concat(n);month=n.date.slice(0,7);
    if(n.needRate)setTimeout(resolveRates);
  },old&&remover(()=>{S.tx=S.tx.filter(y=>y.id!==old.id);}));
  const sync=()=>{const kind=old?f.elements.type.value:x.type;f.querySelector('#outOnly').hidden=kind!=='out';f.querySelector('.check').hidden=!f.elements.plan.value;};
  f.onchange=e=>{
    if(e.target.name==='plan'&&e.target.value){const p=planAt(f.elements.date.value.slice(0,7)).find(p=>p.id===e.target.value);if(p)f.elements.cat.value=p.cat;}
    sync();
  };
  sync();
}
function planSheet(old){
  const t=T(),m=month,cur=old?versionAt(old,m):null;
  openSheet(old?t.edit:t.addPlan.replace('+ ',''),
    field(t.note,inp('name',cur?cur.name:'','text','maxlength="60"'))+field(t.category,`<select name="cat">${options(catChoices(cur&&cur.cat),cur?cur.cat:catChoices()[0][0])}</select>`)+amountFields(t.amount,cur?cur.amt:'',cur?cur.cur:S.cur)+field(t.payDay,inp('day',cur&&cur.day||'','number','min="1" max="31" inputmode="numeric"'))+(cur&&cur.day?`<button type="button" class="tint" id="cal">${t.remindCal}</button>`:''),
    v=>{
      const amt=parseAmt(v.amt);if(!(amt>0))return t.badAmt;
      const version={from:m,name:v.name.trim()||catName(v.cat),cat:v.cat,amt,cur:v.cur};
      if(v.day){const day=Number(v.day);if(!Number.isInteger(day)||day<1||day>31)return t.dayBad;version.day=day;}
      if(old)old.versions=old.versions.filter(x=>x.from!==m).concat(version);
      else S.plan.push({id:uid(),end:null,versions:[version]});
    },
    old&&remover(()=>{
      if(old.versions.every(v=>v.from>=m))S.plan=S.plan.filter(p=>p.id!==old.id);
      else{old.end=m;old.versions=old.versions.filter(v=>v.from<m);}
    }),
    fill(old?t.fromNote+' '+t.endNote:t.fromNote,{m:monthName(m)}));
  const c=sheet.querySelector('#cal');if(c)c.onclick=()=>openCalendar(cur);
}
function goalSheet(old){
  const t=T();
  const now=old?round(saved(old),S.cur):0;
  openSheet(old?t.edit:t.newGoal.replace('+ ',''),field(t.goalName,inp('name',old?old.name:'','text','maxlength="60" required'))+amountFields(t.goalSum,old?old.target:'',old?old.cur:S.cur)+field(`${t.goalSaved} (${S.cur})`,amountInput('saved',now,S.cur,'')),
    v=>{
      const target=parseAmt(v.amt),have=v.saved.trim()===''?0:parseAmt(v.saved);
      if(!(target>0)||!(have>=0))return t.badAmt;
      // "Ya tienes ahorrado" es el total; se guarda como base descontando abonos y retiros.
      const base=old&&have===now?conv(old.saved,old.cur,v.cur):conv(have-(old?moves(old):0),S.cur,v.cur);
      const n={id:old?old.id:uid(),name:v.name.trim()||'—',target,cur:v.cur,saved:base};
      if(old)Object.assign(old,n);else S.goals.push(n);
    },
    old&&remover(()=>{S.goals=S.goals.filter(g=>g.id!==old.id);}));
}
function catSheet(id){
  const t=T(),builtIn=CATS.includes(id),custom=id&&!builtIn;
  let extra=null;
  if(custom)extra=remover(()=>{
    // Al eliminar, sus gastos pasan a "Otros" para no perderlos.
    S.plan.forEach(p=>p.versions.forEach(v=>{if(v.cat===id)v.cat='other';}));
    S.tx.forEach(x=>{if(x.cat===id)x.cat='other';});
    S.cats=S.cats.filter(c=>c.id!==id);S.hidden=S.hidden.filter(c=>c!==id);
  });
  else if(builtIn&&S.names[id])extra={label:t.restore,run:()=>{delete S.names[id];}};
  openSheet(id?t.edit:t.newCat.replace('+ ',''),field(t.catName,inp('name',id?catName(id):'','text','maxlength="30" required')),
    v=>{
      const name=v.name.trim();if(!name)return t.catName;
      if(!id)S.cats.push({id:'c'+uid(),name});
      else if(custom)S.cats.find(c=>c.id===id).name=name;
      else if(name!==catName(id))S.names[id]=name;
    },extra);
}
function catsSheet(){
  const t=T();
  sheet.innerHTML=`<form method="dialog"><h2>${t.myCats}</h2><p class="soft">${t.myCatsNote}</p>${allCats(S).map(c=>{const off=S.hidden.includes(c);return `<div class="row"><span class="grow">${esc(catName(c))}${off?` <span class="soft">(${t.isHidden})</span>`:''}</span><button type="button" data-edit="${c}" class="link">${t.edit}</button>${c==='other'?'':`<button type="button" data-hide="${c}" class="${off?'tint':''}">${off?t.showCat:t.hideCat}</button>`}</div>`;}).join('')}<button type="button" data-new="1" class="tint">${t.newCat}</button><button class="cta" value="ok">OK</button></form>`;
  const f=sheet.querySelector('form');
  f.onsubmit=e=>{e.preventDefault();sheet.close();render();};
  f.onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.edit){sheet.close();catSheet(b.dataset.edit);}
    else if(b.dataset.new){sheet.close();catSheet();}
    else if(b.dataset.hide){const c=b.dataset.hide,y=sheet.scrollTop;S.hidden=S.hidden.includes(c)?S.hidden.filter(x=>x!==c):S.hidden.concat(c);save();sheet.close();catsSheet();sheet.scrollTop=y;render();}
  };
  sheet.showModal();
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

const rateCache={};
async function ratesOn(date){
  if(!rateCache[date]){
    const get=u=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.json();});
    const [trm,eu]=await Promise.all([
      get('https://www.datos.gov.co/resource/32sa-8pi3.json?'+new URLSearchParams({$where:`vigenciadesde<='${date}T00:00:00.000'`,$order:'vigenciadesde DESC',$limit:1})),
      get('https://api.frankfurter.dev/v1/'+date+'?base=EUR&symbols=USD')]);
    const usd=Number(trm[0].valor),eurusd=Number(eu.rates.USD);
    if(!(usd>0&&eurusd>0))throw 0;
    rateCache[date]={usd,eurusd};
  }
  return rateCache[date];
}
let resolving=false,again=false;
async function resolveRates(){
  if(resolving){again=true;return;}
  resolving=true;
  for(const x of S.tx.filter(t=>t.needRate)){
    try{
      const r=await ratesOn(x.date);
      const now=S.tx.find(t=>t.id===x.id); // puede haber cambiado mientras llegaba la tasa
      if(!now||now.date!==x.date||now.amt!==x.amt||now.cur!==x.cur)continue;
      now.eur=now.amt/(now.cur==='USD'?r.eurusd:r.eurusd*r.usd);delete now.needRate;save();
    }catch(e){} // sin internet: queda pendiente para la próxima vez
  }
  resolving=false;
  if(!sheet.open)render();
  if(again){again=false;resolveRates();}
}

/* Bloqueo con PIN. Se guarda aparte: no viaja en las copias. */
const LOCK_KEY='leon-lock';
let lockInfo=null;try{lockInfo=JSON.parse(localStorage.getItem(LOCK_KEY));}catch(e){}
let locked=!!lockInfo,hiddenAt=0,picking=0,tries=0,waitUntil=0,hasBio=false;
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))),unb64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
async function hashPin(pin,salt){
  const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pin),'PBKDF2',false,['deriveBits']);
  return b64(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:unb64(salt),iterations:150000},k,256));
}
const saveLock=()=>{if(lockInfo)localStorage.setItem(LOCK_KEY,JSON.stringify(lockInfo));else localStorage.removeItem(LOCK_KEY);};
const pinInput=name=>inp(name,'','password','inputmode="numeric" maxlength="4" autocomplete="off" required');
async function checkPin(pin){
  if(Date.now()<waitUntil)return fill(T().wait,{s:Math.ceil((waitUntil-Date.now())/1000)});
  if(await hashPin(pin,lockInfo.salt)===lockInfo.hash){tries=0;return '';}
  if(++tries>=5){tries=0;waitUntil=Date.now()+30000;}
  return T().pinWrong;
}
function unlock(){locked=false;render();if(stale())updateRates();}
function lockScreen(){
  const t=T();
  view.innerHTML=`<form id="lockForm" class="lock"><img src="icons/logo.svg" width="96" height="96" alt="León"><h1>${t.hello}</h1>${field(t.pin4,pinInput('pin'))}<p class="warn" id="lockMsg"></p><button class="cta">${t.enter}</button>${lockInfo.cred?`<button type="button" class="tint" id="bio">${t.bioOn}</button>`:''}<button type="button" class="link" id="forgot">${t.forgot}</button></form>`;
  nav.innerHTML='';nav.hidden=true;
  const f=view.querySelector('#lockForm');
  f.onsubmit=async e=>{e.preventDefault();const err=await checkPin(f.elements.pin.value);if(err){f.querySelector('#lockMsg').textContent=err;f.elements.pin.value='';}else unlock();};
  f.elements.pin.oninput=()=>{if(f.elements.pin.value.length===4)f.requestSubmit();};
  const bio=f.querySelector('#bio');
  if(bio)bio.onclick=async()=>{try{await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),allowCredentials:[{type:'public-key',id:unb64(lockInfo.cred)}],userVerification:'required',timeout:60000}});unlock();}catch(e){f.querySelector('#lockMsg').textContent=t.bioFail;}};
  f.querySelector('#forgot').onclick=()=>{if(!confirm(t.forgotAsk))return;localStorage.removeItem(KEY);S={...fresh(),lang:S.lang,theme:S.theme};lockInfo=null;saveLock();loadError=false;tab=4;save();unlock();};
}
function lockNow(){
  if(!lockInfo)return;
  locked=true;if(sheet.open)sheet.close();sheet.innerHTML='';toast.hidden=true;toast.innerHTML='';render();
}
function pinSheet(){
  const t=T();
  sheet.innerHTML=`<form><h2>${lockInfo?t.pinChange:t.pinOn}</h2>${lockInfo?field('PIN',pinInput('now')):''}${field(t.pin4,pinInput('pin'))}${field(t.pinAgain,pinInput('again'))}<p class="warn" id="msg"></p><button class="cta">${t.save}</button><button type="button" id="cancel">${t.cancel}</button></form>`;
  const f=sheet.querySelector('form'),msg=m=>{f.querySelector('#msg').textContent=m;};
  f.querySelector('#cancel').onclick=()=>sheet.close();
  f.onsubmit=async e=>{
    e.preventDefault();const v=Object.fromEntries(new FormData(f)),first=!lockInfo;
    if(lockInfo){const err=await checkPin(v.now);if(err)return msg(err);}
    if(!/^\d{4}$/.test(v.pin))return msg(t.pinBad);
    if(v.pin!==v.again)return msg(t.pinDiff);
    const salt=b64(crypto.getRandomValues(new Uint8Array(16)));
    lockInfo={...lockInfo,salt,hash:await hashPin(v.pin,salt)};saveLock();sheet.close();render();
    if(first&&confirm(t.backupAsk))exportData();
  };
  sheet.showModal();
}
function pinOffSheet(){
  const t=T();
  sheet.innerHTML=`<form><h2>${t.pinOff}</h2>${field('PIN',pinInput('now'))}<p class="warn" id="msg"></p><button class="cta">${t.pinOff}</button><button type="button" id="cancel">${t.cancel}</button></form>`;
  const f=sheet.querySelector('form');
  f.querySelector('#cancel').onclick=()=>sheet.close();
  f.onsubmit=async e=>{e.preventDefault();const err=await checkPin(f.elements.now.value);if(err){f.querySelector('#msg').textContent=err;return;}lockInfo=null;saveLock();sheet.close();render();};
  sheet.showModal();
}
async function toggleBio(){
  if(lockInfo.cred){delete lockInfo.cred;saveLock();render();return;}
  try{
    const c=await navigator.credentials.create({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),rp:{name:'León'},user:{id:crypto.getRandomValues(new Uint8Array(16)),name:'leon',displayName:'León'},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required'},timeout:60000}});
    lockInfo.cred=b64(c.rawId);saveLock();render();
  }catch(e){alert(T().bioFail);}
}

/* Copias de seguridad */
function exportData(){
  S.lastBackup=new Date().toISOString();
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,1)],{type:'application/json'}));
  a.download=`leon-copia-${today()}.json`;a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),5000);save();render();
}
function backupFile(at){
  return new File([JSON.stringify({...S,lastBackup:at},null,1)],`leon-copia-${today()}.txt`,{type:'text/plain'});
}
const canShare=()=>!!(navigator.canShare&&navigator.canShare({files:[new File(['x'],'x.txt',{type:'text/plain'})]}));
async function shareData(){
  const at=new Date().toISOString();
  try{await navigator.share({files:[backupFile(at)]});S.lastBackup=at;save();if(!locked&&!sheet.open)render();}
  catch(e){if(e.name!=='AbortError')exportData();}
}
async function importData(file){
  let d;
  try{d=JSON.parse(await file.text());}catch(e){d=null;}
  if(!valid(d)){alert(T().bad);return;}
  const had=S.tx.length||S.plan.length||S.goals.length;
  if(had&&!confirm(T().replace))return;
  const before=JSON.stringify(S);
  toast.hidden=true;S=migrate(d);loadError=false;const last=S.tx.map(t=>t.date).sort().pop();if(last)month=last.slice(0,7);
  save();render();
  if(had)offerUndo(before,T().replaced);else alert(T().imported);
}

const ACT={
  tab:id=>{if(loadError)return;if(+id===2)return txSheet('out');if(+id&&!tab)history.pushState({},'');tab=+id;scrollTo(0,0);},
  prev:()=>{month=shift(month,-1);},next:()=>{month=shift(month,1);},today:()=>{month=today().slice(0,7);},
  cur:c=>{S.cur=c;},hide:()=>{S.hide=!S.hide;},theme:()=>{S.theme=S.theme==='dark'?'light':'dark';},lang:l=>{S.lang=l;},
  income:()=>txSheet('in'),
  pay:id=>{const p=pendingAt(month).find(p=>p.id===id);txSheet('out',null,{plan:p.id,cat:p.cat,note:p.name,cur:S.cur,amt:round(p.due,S.cur)});},
  'edit-tx':id=>{const x=S.tx.find(t=>t.id===id);txSheet(x.type,x);},
  view:v=>{view2=v;},'new-cat':()=>catSheet(),'edit-cat':id=>catSheet(id),cats:()=>catsSheet(),
  'new-plan':()=>planSheet(),'edit-plan':id=>planSheet(S.plan.find(p=>p.id===id)),
  'new-goal':()=>goalSheet(),'edit-goal':id=>goalSheet(S.goals.find(g=>g.id===id)),
  deposit:id=>{const g=S.goals.find(g=>g.id===id);txSheet('out',null,{cat:'savings',note:g.name,goal:g.id});},
  withdraw:id=>{const g=S.goals.find(g=>g.id===id);txSheet('in',null,{note:fill(T().withdrawNote,{g:g.name}),goal:g.id});},
  rates:()=>{updateRates(true);},export:()=>exportData(),share:()=>shareData(),import:()=>{picking=Date.now();document.getElementById('file').click();},
  cal:id=>openCalendar(planAt(month).find(p=>p.id===id)),pin:()=>pinSheet(),'pin-off':()=>pinOffSheet(),bio:()=>toggleBio(),
  wipe:()=>{if(confirm(T().wipeAsk)){const before=loadError?null:JSON.stringify(S);localStorage.removeItem(KEY);S=fresh();loadError=false;lockInfo=null;saveLock();if(before)offerUndo(before,T().deleted);}}
};
const view=document.getElementById('view'),nav=document.getElementById('nav'),sheet=document.getElementById('sheet'),toast=document.getElementById('toast');
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');if(!b)return;
  const a=b.dataset.act;
  if(loadError&&!['import','wipe','theme','tab'].includes(a))return;
  toast.hidden=true; // un "Deshacer" viejo no debe borrar cambios nuevos
  ACT[a](b.dataset.id);
  if(!['export','share','import','rates','bio'].includes(a)&&!sheet.open){save();render();}
});
document.addEventListener('change',e=>{
  if(e.target.id==='file'&&e.target.files[0])importData(e.target.files[0]);
  if(e.target.id==='usd'||e.target.id==='eurusd'){const n=Number(e.target.value);if(n>0){S.rates[e.target.id]=n;S.rates.date=today();S.rates.checked=Date.now();save();}render();}
});
// Botón "atrás" de Android: vuelve a Inicio antes de salir.
addEventListener('popstate',()=>{if(sheet.open)sheet.close();tab=0;render();});
// Si hay dos ventanas abiertas, ninguna pisa lo que guardó la otra.
addEventListener('storage',e=>{if(e.key===KEY){load();if(!sheet.open)render();}});
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){hiddenAt=Date.now();return;}
  // Vuelve a pedir el PIN tras un minuto fuera (salvo al elegir un archivo).
  if(!locked&&Date.now()-hiddenAt>60000&&Date.now()-picking>300000)lockNow();
  picking=0;
  resolveRates();
  const now=today().slice(0,7);
  if(now!==seenMonth){if(month===seenMonth)month=now;seenMonth=now;}
  if(!sheet.open)render();
  if(stale())updateRates();
});
addEventListener('online',()=>resolveRates());
if(window.PublicKeyCredential)PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable().then(v=>{hasBio=v;if(!locked&&!sheet.open)render();});
render();
resolveRates();
if(stale())updateRates();
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
