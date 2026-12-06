/* SemakKerja scan engine. Runs locally; nothing is sent anywhere. */
var esc=function(s){return s.replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var TR=[
{id:"fee",label:"Asks for payment",w:35,sev:"high",src:"registration fee|processing fee|training fee|admin fee|uniform fee|security deposit|(?:medical|work ?permit|work pass|visa|interview|equipment|starter kit|insurance|agent|document(?:ation)?) (?:fees?|charges?|check-?up|payment)|pay (?:for )?(?:your |the )?(?:medical|visa|ticket|flight|work ?permit)|(?:transfer|send|bayar) (?:the )?(?:RM ?\\d+|money|fee)|\\bdeposit\\b|top-?up|yuran pendaftaran|pay (?:first|upfront)|advance payment|bayaran pendahuluan|(?:RM|\\$) ?\\d+[^.\\n]{0,25}(?:fee|deposit)",why:"A real employer never charges you to get a job. Police say victims are told to pay before the job is secured."},
{id:"sens",label:"Asks for codes or a selfie with ID",w:30,sev:"high",src:"password|selfie (?:with|holding)|kad bank|card number",cs:"\\bOTP\\b|\\bTAC\\b|\\bPIN\\b|\\bCVV\\b",why:"Codes, passwords and ID selfies are what identity thieves want. No genuine employer needs them."},
{id:"ids",label:"Mentions IC or bank details",w:30,wa:8,sev:"high",src:"IC (?:copy|number|no)|MyKad|salinan IC|bank (?:account|details)|akaun bank|passport (?:copy|number)",why:"Genuine employers collect these only after a real offer, through official channels. Asked early, it is a common data-theft step."},
{id:"abroad",label:"Job or travel abroad",w:35,sev:"high",src:"myanmar|cambodia|kemboja|laos|sihanoukville|poipet|myawaddy|golden triangle|free (?:flight|ticket|visa|accommodation)|tiket percuma|visa (?:provided|sponsored)|call ?cent(?:re|er) (?:in|at) (?:thailand|cambodia|myanmar|laos|dubai|philippines)",why:"Hundreds of Malaysians have been lured abroad by fake job offers and forced into scam work. Be very careful with any job abroad that offers a free flight, visa or housing, or pays far above normal."},
{id:"abroadsoft",label:"Mentions work abroad",w:10,sev:"med",src:"overseas|luar negara|abroad",why:"Jobs abroad can be genuine, but this is also how many scam offers start. Check the employer and who arranges the visa before agreeing."},
{id:"mule",label:"Asks you to move money",w:35,sev:"high",src:"receive (?:the )?(?:money|payment|funds)|(?:transfer|forward|pass on|channel) (?:the )?(?:money|payment|funds)|payment (?:processing )?agent|your (?:own )?(?:bank )?account to (?:receive|process|transfer)|terima wang|pindah wang|komisen (?:kerana )?terima",why:"Being asked to receive or forward money through your own account is how money mules are recruited. You can be held legally responsible for the money, even if you were deceived."},
{id:"task",label:"“Easy task” job pattern",w:25,sev:"high",src:"like and share|likes?, ?shares?|follow(?:ing)? accounts|boost(?:ing)? (?:sales|ratings?)|rating tasks?|online tasks?|simple tasks?|tugasan mudah|daily commission|komisen harian",why:"Police report that easy “like, share or order” jobs are now a top scam tactic, usually followed by requests for top-up payments."},
{id:"easy",label:"Too easy or too good",w:20,sev:"med",src:"no experience(?: needed| required)?|tiada pengalaman|tanpa pengalaman|no interview|tanpa temuduga|hired immediately|immediate start|guaranteed (?:income|salary)|(?:earn (?:up to )?)?RM ?\\d[\\d,]*\\s*(?:\\/|per |a )?(?:day|daily|hari|harian|week)|work from home|kerja dari rumah|limited slots|urgent|segera",why:"High pay for little skill, no interview, or pressure to start now are classic bait."},
{id:"chat",label:"Contact through chat apps",w:10,sev:"med",src:"whatsapp|telegram|t\\.me|wechat|wa\\.me",why:"Police say offers made only through WhatsApp or Telegram, without a company email or job portal, are suspicious. Real employers sometimes use WhatsApp to book interviews, so look at the other signs too."},
{id:"proxy",label:"Claims to act for another company",w:12,sev:"med",src:"on behalf of|authori[sz]ed agent|wakil rasmi|official (?:recruiter|partner)",why:"Scammers borrow a famous company’s name. Confirm with the company directly, using contact details you found yourself."}];
/* hard-stop signals: one match alone lifts the score to at least this, so it can't read as a mild verdict */
var FLOOR={fee:40,sens:40,mule:70,abroad:70};
var SHORT=["bit.ly","tinyurl.com","t.co","s.id","cutt.ly","rebrand.ly","is.gd","shorturl.at","rb.gy"];
var BADTLD=["xyz","top","click","icu","vip","cfd","buzz","work","shop","live","site","online","info","cc","link"];
var FREE=["gmail.com","yahoo.com","hotmail.com","outlook.com","icloud.com","proton.me","qq.com","163.com","live.com"];
var LINKRE="(?:https?:\\/\\/|www\\.)[^\\s<>\"]+|\\b[a-z0-9][a-z0-9-]*(?:\\.[a-z0-9-]+)*\\.(?:com|net|org|my|xyz|top|info|cc|click|link|site|online|vip|shop|live|icu|cfd|buzz|work|app|co|me|ly|gl|to|id)(?:\\/[^\\s<>\"]*)?";
var rank={low:0,med:1,high:2};
function hostOf(s){return(s||"").trim().toLowerCase().replace(/^https?:\/\//,"").split("@").pop().replace(/^www\./,"").split(/[\/?#\s]/)[0]}
function toks(s){return(s||"").toLowerCase().replace(/\b(sdn|bhd|berhad|plt|enterprise|trading|resources|holdings|group|the|and)\b/g," ").replace(/[^a-z0-9 ]/g," ").split(/\s+/).filter(Boolean)}
function sim(a,b){var x=toks(a),y=toks(b);if(!x.length||!y.length)return 0;var i=x.filter(function(t){return y.indexOf(t)>-1}).length;return i/(x.length+y.length-i)}
function checkLink(raw,site,ct){
  var u,host,why=[],pts=0;
  try{u=new URL(/^https?:/i.test(raw)?raw:"http://"+raw);host=u.hostname.toLowerCase()}catch(e){return{host:raw,why:["Address looks malformed."],pts:10,sev:"med"}}
  var p=host.split("."),tld=p[p.length-1];
  if(SHORT.indexOf(host)>-1){why.push("Shortened link hides the real destination.");pts+=20}
  if(/^\d{1,3}(\.\d{1,3}){3}$/.test(host)){why.push("Uses a number address, not a name.");pts+=25}
  if(host.indexOf("xn--")>-1){why.push("Contains lookalike characters.");pts+=25}
  if(BADTLD.indexOf(tld)>-1){why.push("Ends in “."+tld+"”, common on throwaway scam sites.");pts+=15}
  if((p[p.length-2]||"").split("-").length>2){why.push("Many hyphens, typical of lookalike addresses.");pts+=8}
  if(/^http:/i.test(raw)){why.push("Not encrypted (http).");pts+=8}
  var own=site&&(host===site||host.slice(-site.length-1)==="."+site);
  var hit=ct.some(function(t){return t.length>=4&&host.indexOf(t)>-1});
  if(hit&&site&&!own){why.push("Uses the company’s name but isn’t the official website you gave.");pts+=35}
  else if(hit&&!site)why.push("Contains the company’s name. Confirm it’s their real website.");
  return{host:host,why:why,pts:pts,sev:pts>=35?"high":pts>=15?"med":"low"};
}
function scanText(t,site,ct,after){
  var orig=t;t=t.replace(/\s/g," ");
  var ranges=[],found={},links=[],m;
  TR.forEach(function(r){[new RegExp(r.src,"gi")].concat(r.cs?[new RegExp(r.cs,"g")]:[]).forEach(function(re){while((m=re.exec(t))){if(!m[0]){re.lastIndex++;continue}ranges.push({s:m.index,e:m.index+m[0].length,sev:r.sev,label:r.label});(found[r.id]=found[r.id]||{r:r,hits:[]}).hits.push(m[0])}})});
  var lre=new RegExp(LINKRE,"gi");
  while((m=lre.exec(t))){var raw=m[0].replace(/[.,;:!?)\]]+$/,"");if(!raw)continue;var L=checkLink(raw,site,ct);links.push(L);ranges.push({s:m.index,e:m.index+raw.length,sev:L.sev,label:"Link"})}
  var pts=0;Object.keys(found).forEach(function(k){var r=found[k].r;pts+=(after&&r.wa!=null)?r.wa:r.w});
  if(found.fee&&(found.sens||(found.ids&&!after)))pts+=15;
  pts+=Math.min(40,Math.max.apply(null,[0].concat(links.map(function(l){return l.pts}))));
  return{ranges:ranges,found:found,links:links,pts:pts};
}
function level(s){return s>=70?["High risk","Matches common scam patterns. Don’t pay, reply or share any details until verified.","var(--high)"]:s>=40?["Suspicious","Several warning signs. Verify it another way before you pay or reply.","var(--med)"]:s>=15?["Some warning signs","Not clear-cut. Verify before doing anything it asks.","var(--med)"]:["No obvious red flags","That isn’t a guarantee. Complete the verification steps first.","var(--low)"]}


