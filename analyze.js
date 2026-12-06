/* SemakKerja analysis: role-aware pay, currency, employer identification, account age, location plausibility.
   Runs locally. Rates and bands are rough guides, not market data. */
var STRICT={"facebook.com":"Facebook","instagram.com":"Instagram","xiaohongshu.com":"Xiaohongshu","tiktok.com":"TikTok","linkedin.com":"LinkedIn","t.me":"Telegram","web.whatsapp.com":"WhatsApp","threads.net":"Threads","x.com":"X","twitter.com":"X","reddit.com":"Reddit"};
var PLAT={"jobstreet.com":"JobStreet","jobstreet.com.my":"JobStreet","indeed.com":"Indeed","hiredly.com":"Hiredly","maukerja.my":"MauKerja"};
function hostIn(h,l){for(var k in l){if(h===k||h.slice(-k.length-1)==="."+k)return k}return null}

/* ---------- currency & pay ---------- */
var RATES={MYR:1,SGD:3.3,USD:4.3,USDT:4.3,USDC:4.3,AUD:2.8,EUR:4.8,GBP:5.6,THB:0.13,CNY:0.6,HKD:0.55,IDR:0.00027,AED:1.17};
function normCur(t){t=t.toUpperCase();return({"RM":"MYR","S$":"SGD","US$":"USD","A$":"AUD","HK$":"HKD","€":"EUR","£":"GBP","฿":"THB","¥":"CNY","RMB":"CNY","RP":"IDR","$":"?"})[t]||t}
var CURP="RM|MYR|S\\$|SGD|US\\$|USDT|USDC|USD|A\\$|AUD|HK\\$|HKD|EUR|€|GBP|£|THB|฿|RMB|CNY|¥|IDR|Rp|AED|\\$";
var NUM="\\d[\\d,]*(?:\\.\\d+)?";
var PER="(?:hours?|hrs?|hourly|days?|daily|weeks?|wk|weekly|months?|mth|monthly|years?|yr|yearly|annum|p\\.?a\\.?|hari|harian|jam|minggu|bulan|tahun)";
var PERTAIL="(?:(?:\\s*(?:\\/|per\\b|a\\b|each\\b|every\\b)\\s*|\\s+)("+PER+")\\b)?";
function perKind(p){p=(p||"").toLowerCase();return /^(hour|hr|jam)/.test(p)?"hour":/^(day|daily|hari)/.test(p)?"day":/^(week|wk|minggu)/.test(p)?"week":/^(year|yr|annum|p\.?a|tahun)/.test(p)?"year":/^(month|mth|bulan)/.test(p)?"month":""}
function findMoney(text){
  var out=[],m,a=new RegExp("(?<![A-Za-z])("+CURP+")\\s?("+NUM+")\\s?(k\\b)?(?:\\s?(?:-|–|—|to|hingga)\\s?(?:"+CURP+")?\\s?("+NUM+")\\s?(k\\b)?)?"+PERTAIL,"gi"),
      b=new RegExp("(?<![\\w.,])("+NUM+")\\s?(k\\b)?\\s?(USDT|USDC|USD|SGD|MYR|THB|EUR|GBP|AUD|CNY|RMB|HKD)\\b"+PERTAIL,"gi");
  function val(n,k){return parseFloat(n.replace(/,/g,""))*(k?1000:1)}
  while((m=a.exec(text)))out.push({cur:normCur(m[1]),lo:val(m[2],m[3]),hi:m[4]?val(m[4],m[5]):val(m[2],m[3]),per:perKind(m[6]),s:m.index,e:m.index+m[0].length,t:m[0].trim()});
  while((m=b.exec(text)))out.push({cur:normCur(m[3]),lo:val(m[1],m[2]),hi:val(m[1],m[2]),per:perKind(m[4]),s:m.index,e:m.index+m[0].length,t:m[0].trim()});
  return out.filter(function(x){
    var before=text.slice(Math.max(0,x.s-25),x.s),after=text.slice(x.e,x.e+30);
    if(/(?:pay|bayar|deposit|fee|top-?up|transfer|send)\s*$/i.test(before))return false;
    if(/^\s*(?:registration|processing|training|admin|deposit|fee|top-?up|yuran|medical|visa|permit|insurance)/i.test(after))return false;
    return x.hi>0&&(x.per||x.hi>=500)});
}
var MULT={hour:176,day:22,week:4.3,month:1,year:1/12};
/* role levels: [label, typical monthly max, caution above, strong above] in RM */
var BANDS={intern:["an intern",3000,3500,5000],entry:["an entry-level (0-1 year) role",5000,6500,9000],mid:["a mid-level (2-4 years) role",9000,11000,15000],senior:["a senior or manager role",18000,22000,30000],director:["a director or head role",40000,45000,60000],unknown:["a role whose level isn’t stated",8000,10000,14000]};
function inferLevel(t){
  var y=null,m=t.match(/(\d{1,2})\s*(?:\+|(?:-|–|to)\s*\d{1,2})?\s*(?:years?|yrs?|tahun)\b(?:\s+of)?\s+(?:relevant\s+|working\s+|work\s+|related\s+)?(?:experience|exp|pengalaman)/i);
  if(m)y=parseInt(m[1],10);
  if(/\binterns?(?:hip)?\b|\bpelatih\b/i.test(t))return"intern";
  if(/\b(?:director|head of|vice president|vp|chief)\b/i.test(t))return"director";
  if(/\b(?:senior|manager|lead|principal|architect)\b/i.test(t)||(y!=null&&y>=5))return"senior";
  if(y!=null&&y>=2)return"mid";
  if(/fresh grad|entry[- ]level|\bjunior\b|\bgraduates?\b|\bassistant\b|\bclerk\b|no experience|tiada pengalaman/i.test(t)||(y!=null&&y<=1))return"entry";
  return"unknown";
}
/* ---------- places ---------- */
var AREA={KL:"Kuala Lumpur",SEL:"Selangor",PUT:"Putrajaya",PEN:"Penang",JHR:"Johor",PRK:"Perak",NS:"Negeri Sembilan",MLK:"Melaka",SWK:"Sarawak",SBH:"Sabah",PHG:"Pahang",KDH:"Kedah",KEL:"Kelantan",TRG:"Terengganu",LBN:"Labuan",PLS:"Perlis"};
var PLACES=[
 {r:"\\bTRX\\b|Tun Razak Exchange",n:"TRX",a:"KL",t:"lm"},{r:"\\bKLCC\\b|Petronas Twin Towers|Suria KLCC",n:"KLCC",a:"KL",t:"lm"},
 {r:"Mid ?Valley",n:"Mid Valley",a:"KL",t:"lm"},{r:"Bangsar South",n:"Bangsar South",a:"KL",t:"lm"},{r:"Bukit Bintang",n:"Bukit Bintang",a:"KL",t:"lm"},
 {r:"KL Sentral",n:"KL Sentral",a:"KL",t:"lm"},{r:"Menara Suezcap",n:"Menara Suezcap",a:"KL",t:"lm"},
 {r:"Sunway Pyramid",n:"Sunway Pyramid",a:"SEL",t:"lm"},{r:"1 ?Utama",n:"1 Utama",a:"SEL",t:"lm"},
 {r:"Gurney (?:Plaza|Drive)",n:"Gurney",a:"PEN",t:"lm"},{r:"Queensbay",n:"Queensbay",a:"PEN",t:"lm"},{r:"Komtar",n:"Komtar",a:"PEN",t:"lm"},
 {r:"Paradigm Mall|Danga City|Johor Bahru City Square",n:"Johor Bahru mall",a:"JHR",t:"lm"},
 {r:"Kuala Lumpur|\\bKL\\b|Wilayah Persekutuan",a:"KL",t:"c"},{r:"Petaling Jaya|\\bPJ\\b|Shah Alam|Subang Jaya|Puchong|Klang|Cyberjaya|Selangor|Kajang|Bangi|Rawang",a:"SEL",t:"c"},
 {r:"Putrajaya",a:"PUT",t:"c"},{r:"Penang|Pulau Pinang|George ?town|Bayan Lepas|Butterworth|Bukit Mertajam",a:"PEN",t:"c"},
 {r:"Johor|\\bJB\\b|Iskandar Puteri|Skudai",a:"JHR",t:"c"},{r:"Ipoh|Perak",a:"PRK",t:"c"},{r:"Seremban|Negeri Sembilan|Nilai",a:"NS",t:"c"},
 {r:"Melaka|Malacca",a:"MLK",t:"c"},{r:"Kuching|Miri|Sibu|Sarawak",a:"SWK",t:"c"},{r:"Kota Kinabalu|Sabah|Sandakan|Tawau",a:"SBH",t:"c"},
 {r:"Kuantan|Pahang",a:"PHG",t:"c"},{r:"Alor Setar|Kedah|Sungai Petani",a:"KDH",t:"c"},{r:"Kota Bharu|Kelantan",a:"KEL",t:"c"},
 {r:"Kuala Terengganu|Terengganu",a:"TRG",t:"c"},{r:"Labuan",a:"LBN",t:"c"},{r:"Perlis|Kangar",a:"PLS",t:"c"}];
function postArea(p){var n=parseInt(p.slice(0,2),10);
  if(n<=2)return"PLS";if(n>=5&&n<=9)return"KDH";if(n>=10&&n<=14)return"PEN";if(n>=15&&n<=18)return"KEL";if(n>=20&&n<=24)return"TRG";if(n>=25&&n<=28)return"PHG";
  if(n>=30&&n<=36)return"PRK";if(n===39)return"PHG";if((n>=40&&n<=48)||n===63||n===64||n===68)return"SEL";if(n>=50&&n<=60)return"KL";if(n===62)return"PUT";
  if(n>=70&&n<=73)return"NS";if(n>=75&&n<=78)return"MLK";if(n>=79&&n<=86)return"JHR";if(n===87)return"LBN";if(n>=88&&n<=91)return"SBH";if(n>=93&&n<=98)return"SWK";return""}
function findPlaces(text){var out=[],m;PLACES.forEach(function(p){var re=new RegExp(p.r,"gi");while((m=re.exec(text)))out.push({n:p.n||m[0],a:p.a,t:p.t,s:m.index,e:m.index+m[0].length})});return out}
/* ---------- main ---------- */
function analyze(raw,ctx){
  ctx=ctx||{};var text=raw.replace(/\s+/g," ").trim();
  var S=scanText(text,"",[],false),pts=S.pts,flags=[],notes=[],m;
  var h=(ctx.host||"").toLowerCase().replace(/^www\./,""),strictKey=hostIn(h,STRICT),platKey=hostIn(h,PLAT),strict=!!strictKey;
  function addFlag(label,sev,why,spot,w,s,e){flags.push({label:label,sev:sev,why:why,spotted:spot||[],w:w});pts+=w;if(s!=null)S.ranges.push({s:s,e:e,sev:sev,label:label})}

  /* contact details */
  var ere=/[a-z0-9._%+-]+@([a-z0-9.-]+\.[a-z]{2,})/gi,emails=[],free=[];
  while((m=ere.exec(text))){emails.push(m[0]);if(FREE.indexOf(m[1].toLowerCase())>-1){free.push(m[0]);S.ranges.push({s:m.index,e:m.index+m[0].length,sev:"med",label:"Personal email"})}}
  if(free.length)addFlag("Personal email address","med","Real companies usually recruit from their own domain, not a free email account.",free.slice(0,2),10);
  var phones=text.match(/(?:\+?60|\b0)1\d[\s-]?\d{3,4}[\s-]?\d{4}\b/g)||[];
  if(phones.length&&!emails.length)addFlag("Phone or WhatsApp contact only","med","A mobile number but no company email. Confirm the company through its official website first.",phones.slice(0,2),8);

  /* employer identification (stricter on social media and LinkedIn) */
  var co=text.match(/\b[A-Z][\w&.'-]*(?:\s+[A-Z&][\w&.'-]*){0,4}(?:\s*\([A-Za-z]{1,12}\))?\s+(?:S[Dd][Nn]\.?\s*B[Hh][Dd]\.?|BERHAD|Berhad|Bhd|BHD|PLT|P[Tt][Ee]\.?\s*L[Tt][Dd]\.?|Ltd\.?|LTD\.?|Inc\.?|Corp\.?|Enterprise|ENTERPRISE|Holdings|HOLDINGS)\b/);
  var reg=/\(\d{5,7}-[A-Z]\)|\b\d{6,7}-[A-Z]\b|(?:SSM|ROC|Reg(?:istration)?\.?(?:\s*No\.?)?|No\.?\s*Syarikat|Company\s*No\.?)\s*[:#]?\s*\(?\d{12}\)?/i.test(text);
  var titleHasCo=/\b(?:Sdn\.?\s*Bhd|Berhad|Bhd|PLT|Pte|Ltd|Inc|Corp)\b/i.test(ctx.title||"");
  var companyName=co?co[0]:"";
  if(!co&&!reg&&!titleHasCo){
    if(strict)addFlag("Employer can’t be identified","med","On "+STRICT[strictKey]+" anyone can post, so the post must name a real registered company (for example “… Sdn Bhd”). This one doesn’t. Ask for the full company name and SSM number before going further.",[],18);
    else addFlag("No registered company named","med","The text doesn’t name a registered company (such as “… Sdn Bhd”). Check the company name shown on the page, then verify it on SSM.",[],platKey?6:10);
  }else if(co)notes.push("Company named in the text: "+co[0]+". Verify it on SSM (ssm.com.my). A name alone proves nothing.");

  /* pay, role level, currency */
  var level=inferLevel(text),B=BANDS[level],money=findMoney(text),worst=null,ambiguous=null,foreign=null,crypto=null;
  money.forEach(function(x){
    if(x.cur==="?"){ambiguous=ambiguous||x;return}
    var per=x.per||"month",rate=RATES[x.cur];if(!rate)return;
    var mo=x.hi*(MULT[per]||1)*rate,lo=x.lo*(MULT[per]||1)*rate;
    var item={x:x,mo:mo,lo:lo,assumed:!x.per};
    if(x.cur!=="MYR"&&!foreign)foreign=item;
    if(/^US[DC]T?$|^USDT$/.test(x.cur)&&/usdt|usdc|crypto|bitcoin|\bbtc\b/i.test(text))crypto=item;
    if(!worst||mo>worst.mo)worst=item;
  });
  if(/\busdt\b|\busdc\b|crypto|bitcoin|\bbtc\b|\bwallet address\b/i.test(text)&&!crypto){var cm=text.match(/\busdt\b|\busdc\b|crypto\w*|bitcoin|\bbtc\b|wallet address/i);addFlag("Crypto involved","high","Salary or payments in cryptocurrency, or a request for a wallet, is a common scam pattern.",[cm[0]],30,cm.index,cm.index+cm[0].length)}
  if(ambiguous)notes.push("The currency isn’t clear (“"+ambiguous.t+"”: $ could be USD, SGD or AUD). Ask which currency is meant before judging the pay.");
  if(foreign){var fx=foreign.x;flags.push({label:"Pay isn’t in ringgit",sev:"med",w:10,why:"A job in Malaysia normally pays in ringgit. Pay in "+fx.cur+" is only normal for a job abroad or with a foreign firm. Rough value: about RM"+Math.round(foreign.mo).toLocaleString("en-MY")+" a month (approximate exchange rate, check today’s).",spotted:[fx.t]});pts+=10;S.ranges.push({s:fx.s,e:fx.e,sev:"med",label:"Foreign currency"})}
  if(worst){
    var mo=worst.mo,rm=Math.round(mo).toLocaleString("en-MY"),per=worst.x.per||"month",pre=(worst.x.per?"":"No pay period was stated, so this assumes a month. ");
    if(mo>B[3])addFlag("Pay far above normal for the role","high",pre+"About RM"+rm+" a month for "+B[0]+" is far above what is usual. Very high pay for little skill is bait. Rough guide, not market data.",[worst.x.t],25,worst.x.s,worst.x.e);
    else if(mo>B[2])addFlag("Pay high for the role","med",pre+"About RM"+rm+" a month is high for "+B[0]+". Check it against salary guides.",[worst.x.t],12,worst.x.s,worst.x.e);
    else if(mo>B[1])notes.push("About RM"+rm+" a month is at the top of the usual range for "+B[0]+". Plausible, but check the duties.");
    else notes.push("About RM"+rm+" a month is in the usual range for "+B[0]+" (rough guide, role judged from the text"+(level==="unknown"?": no level was stated, so a general range was used":"")+").");
    if(per==="month"&&worst.lo<1700&&level!=="intern"&&!/part[- ]?time|intern|allowance/i.test(text)&&worst.x.cur==="MYR")addFlag("Below the minimum wage","med","The minimum wage in Malaysia is RM1,700 a month for full-time work. Pay below that is unusual for a real full-time job.",[worst.x.t],8);
  }
  if(strict&&level==="unknown")notes.push("The text doesn’t say the level or years of experience wanted. Vague roles are easier to fake.");

  /* location plausibility */
  var pl=findPlaces(text),lms=pl.filter(function(p){return p.t==="lm"}),cities=pl.filter(function(p){return p.t==="c"}),cityAreas={};
  cities.forEach(function(c){cityAreas[c.a]=1});
  var addr=text.match(/[^.;\n]{0,60}\b(?:jalan|jln|menara|plaza|wisma|bangunan|tower|mall|level|tingkat)\b[^.;\n]{0,90}/i),mapq=addr?addr[0].trim():(lms[0]&&lms[0].n)||"";
  if(mapq&&companyName)mapq=companyName+", "+mapq;
  var hasLoc=pl.length>0||/\b\d{5}\b/.test(text)||!!addr;
  if(!hasLoc)notes.push("The text doesn’t say where the job is. Real ads name at least a town or area.");

  /* account age (Facebook, Instagram, LinkedIn, etc.) */
  var age=ctx.ageMonths,risky=!!(S.found.task||S.found.easy)||flags.some(function(f){return/Pay (?:far|high)|Crypto/.test(f.label)});
  if(strict){
    if(age==null)notes.push("Account age is unknown. Check it: Facebook page, About then Page transparency; Instagram, About this account; LinkedIn, About this profile. A new account offering easy money is a strong warning.");
    else if(age<6&&risky)addFlag("New account offering easy or high-paying work","high","This account looks only about "+Math.max(1,Math.round(age))+" month"+(Math.round(age)>1?"s":"")+" old, yet the offer is unusually easy or well paid. That combination is typical of scam accounts.",[],25);
    else if(age<6)addFlag("Recently created account","med","The account looks only about "+Math.max(1,Math.round(age))+" month"+(Math.round(age)>1?"s":"")+" old. New accounts have little history to check.",[],10);
    else if(age<12&&risky)addFlag("Young account with a too-good offer","med","The account is under a year old and the offer is unusually easy or well paid.",[],12);
    else notes.push("The account looks about "+(age>=24?Math.round(age/12)+" years":Math.round(age)+" months")+" old. An older account is a slightly better sign, but accounts can be hacked or sold.");
  }
  /* stricter verdict floor on open platforms when the employer isn't identified */
  if(strict&&!co&&!reg&&!titleHasCo)pts=Math.max(pts,20);
  Object.keys(S.found).forEach(function(k){if(FLOOR[k])pts=Math.max(pts,FLOOR[k])});
  if(platKey)notes.push("You are on "+PLAT[platKey]+". Real platforms can still host scam ads, so a listing here doesn’t prove the employer is real.");
  if(strict)notes.push("You are on "+STRICT[strictKey]+", where anyone can post. Don’t move to a private chat before you have verified the company.");
  if(!emails.length&&!phones.length&&!S.links.length)notes.push("The text has no email, phone number or link, so there is no contact to check.");

  Object.keys(S.found).map(function(k){return S.found[k]}).forEach(function(f){
    var seen=[],q=f.hits.filter(function(x){var k=x.toLowerCase();if(seen.indexOf(k)>-1)return false;seen.push(k);return true}).slice(0,3);
    flags.push({label:f.r.label,sev:f.r.sev,why:f.r.why,spotted:q,w:f.r.w})});
  flags.sort(function(a,b){return(rank[b.sev]-rank[a.sev])||((b.w||0)-(a.w||0))});
  var score=Math.min(100,pts),lv=level_(score);
  var rs=S.ranges.slice().sort(function(a,b){return a.s-b.s||b.e-a.e}),mg=[];
  rs.forEach(function(r){var l=mg[mg.length-1];if(l&&r.s<l.e){l.e=Math.max(l.e,r.e);if(rank[r.sev]>rank[l.sev]){l.sev=r.sev;l.label=r.label}}else mg.push({s:r.s,e:r.e,sev:r.sev,label:r.label})});
  var html="",i=0;mg.forEach(function(r){html+=esc(text.slice(i,r.s))+'<mark class="m-'+r.sev+'" title="'+esc(r.label)+'">'+esc(text.slice(r.s,r.e))+"</mark>";i=r.e});
  html+=esc(text.slice(i));
  return{score:score,lv:lv,html:html,flags:flags,links:S.links,notes:notes,strict:strict,strictName:strict?STRICT[strictKey]:"",mapq:mapq,levelKey:level};
}
function level_(s){return level(s)}
