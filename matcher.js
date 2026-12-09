/* Answer matcher: forgiving of spelling, titles (Lord/Shree/Maharishi...), script (English/Devanagari) and number words. */
(function(root){
'use strict';
var TL={lord:1,shri:1,shree:1,sri:1,sree:1,shrii:1,sage:1,maharishi:1,maharshi:1,rishi:1,rushi:1,king:1,queen:1,raja:1,rani:1,goddess:1,mata:1,maa:1,devi:1,dev:1,bhagwan:1,bhagavan:1,bhagawan:1,the:1,a:1,an:1,of:1,and:1,ji:1,jee:1,baba:0,
 year:1,years:1,yr:1,yrs:1,day:1,days:1,month:1,months:1,old:1,about:1,around:1,approx:1};
var TD={'भगवान':1,'श्री':1,'श्रीमती':1,'महर्षि':1,'ऋषि':1,'राजा':1,'रानी':1,'माता':1,'देवी':1,'देव':1,'भगवती':1,'महाराज':1,'जी':1,'और':1,'का':1,'की':1,'के':1,'वर्ष':1,'साल':1,'दिन':1,'महीने':1,'महिना':1,'महीना':1,'लगभग':1};
function isDev(s){return /[\u0900-\u097F]/.test(s)}
function norm(s){
  s=String(s||'').replace(/[\u0966-\u096F]/g,function(c){return c.charCodeAt(0)-0x0966});
  if(isDev(s)) return s.normalize('NFC').replace(/[\u200c\u200d]/g,'').replace(/[।॥.,!?;:'"()\-–—\/]/g,' ').replace(/\s+/g,' ').trim();
  return s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[’'`]/g,'').replace(/[^a-z0-9\s]/g,' ').replace(/\s+/g,' ').trim();
}
function lk(w){
  if(/^\d+$/.test(w)) return w;
  w=w.replace(/^(\d+)(st|nd|rd|th)$/,'$1'); if(/^\d+$/.test(w)) return w;
  w=w.replace(/ksh|x/g,'ks').replace(/w/g,'v').replace(/q/g,'k').replace(/z/g,'j').replace(/chh/g,'c').replace(/ch/g,'c').replace(/sh/g,'s').replace(/ph/g,'f')
   .replace(/([bdgjkpt])h/g,'$1').replace(/ee|ii/g,'i').replace(/oo|uu/g,'u').replace(/aa/g,'a').replace(/ai/g,'e').replace(/au/g,'o')
   .replace(/v/g,'b').replace(/y/g,'i').replace(/e/g,'i').replace(/o/g,'u').replace(/(.)h/g,function(m,c){return c==='a'||c==='i'||c==='u'?c:m});
  w=w.replace(/(?!^)h/g,'').replace(/(.)\1+/g,'$1').replace(/a$/,'');
  return w;
}
function dk(w){
  if(/^\d+$/.test(w)) return w;
  w=w.replace(/^(\d+)(वें|वां|वाँ|वीं|वा)$/,'$1'); if(/^\d+$/.test(w)) return w;
  return w.replace(/\u093C/g,'').replace(/[ंँ]/g,'न').replace(/ज्ञ|ग्य/g,'ज').replace(/[णऩङञ]/g,'न').replace(/[शष]/g,'स').replace(/व/g,'ब').replace(/ऋ/g,'र')
   .replace(/[ािीुूृेैोौॅॉः्]/g,'').replace(/[अआइईउऊएऐओऔ]/g,'');
}
function toks(s){
  var n=norm(s), dv=isDev(n), T=dv?TD:TL, a=n?n.split(' '):[], hasNum=a.some(function(t){return /^\d+/.test(t)});
  a=a.map(function(t){return dv?t.replace(/^श्री(?=.)/,''):t});
  var out=a.filter(function(t){return !(T[t]&&(!/^(year|years|yr|yrs|day|days|month|months|old|about|around|approx|वर्ष|साल|दिन|महीने|महिना|महीना|लगभग)$/.test(t)||hasNum||true))});
  if(!out.length) out=a.filter(function(t){return !/^(the|a|an|of|and)$/.test(t)});   /* e.g. answer is only "Devi" */
  return {t:out,dv:dv,k:out.map(dv?dk:lk)};
}
function lev(a,b){var m=a.length,n=b.length;if(!m)return n;if(!n)return m;var p=[],i,j;for(j=0;j<=n;j++)p[j]=j;for(i=1;i<=m;i++){var c=[i];for(j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
function sk(k){ return k.replace(/[aiu]/g,''); }
/* generic words that must not count as a match on their own (e.g. "Kingdom", "Dynasty") */
var WEAK={kingdom:1,dynasty:1,vamsha:1,vamsa:1,vansha:1,vansh:1,lake:1,tal:1,taal:1,river:1,mountain:1,parvat:1,kanda:1,kand:1,avatar:1,avtar:1,forest:1,vana:1,sabha:1,city:1,nagari:1,naga:1,nag:1,astra:1,weapon:1,kshetra:1,ksetra:1,kshetr:1,dham:1,dhaam:1,pilgrimage:1,teerth:1,tirtha:1,'क्षेत्र':1,'धाम':1,'तीर्थ':1,
 'वंश':1,'राज्य':1,'कांड':1,'काण्ड':1,'ताल':1,'झील':1,'नदी':1,'पर्वत':1,'अवतार':1,'वन':1,'सभा':1,'नगर':1,'नाग':1,'अस्त्र':1};
function weak(t,dv){ return !!WEAK[t]; }
function strong(I){ var out=[]; for(var i=0;i<I.t.length;i++){ if(!WEAK[I.t[i]]) out.push(I.k[i]); } return out.length?out:I.k.slice(); }
/* two name-keys "mean the same" when they are equal, share a prefix, or differ by a few letters */
function near(a,b){
  if(a===b) return true; if(/\d/.test(a)||/\d/.test(b)) return false;
  var m=Math.min(a.length,b.length), M=Math.max(a.length,b.length);
  if(m<=3) return false;
  if(m>=4&&m*2>=M&&(a.indexOf(b)===0||b.indexOf(a)===0)) return true;       /* half a name: "vashis" ~ "vashistha" */
  var t=M<=4?1:M<=6?1:M<=9?2:3; if(lev(a,b)<=t) return true;
  var sa=sk(a), sb=sk(b); if(sa.length>=3&&sb.length>=3&&(sa===sb||(Math.min(sa.length,sb.length)>=4&&lev(sa,sb)<=1))) return true;
  return false;
}
var cache=new WeakMap();
function accList(q){ var c=cache.get(q); if(c) return c; c=(q.answer.accepted||[]).concat([q.answer.en,q.answer.ne]).map(toks).filter(function(x){return x.k.length}).map(function(x){ x.s=strong(x); return x; }); cache.set(q,c); return c; }
function matches(input,q){
  var I=toks(input); if(!I.k.length) return false; var list=accList(q), si=[]; for(var z=0;z<I.t.length;z++) if(!WEAK[I.t[z]]) si.push(I.k[z]);
  if(!si.length){ for(var w=0;w<list.length;w++) if(list[w].dv===I.dv&&list[w].k.join(' ')===I.k.join(' ')) return true; return false; }
  for(var i=0;i<list.length;i++){ var A=list[i]; if(A.dv!==I.dv) continue;
    for(var x=0;x<si.length;x++) for(var y=0;y<A.s.length;y++) if(near(si[x],A.s[y])) return true; }
  return false;
}
var api={matches:matches,norm:norm,isDev:isDev,toks:toks};
if(typeof module!=='undefined'&&module.exports) module.exports=api; else root.Matcher=api;
})(this);
