/* SG HDB Resale - the two charts more than one page draws. Sized in real pixels, so text stays readable on a phone. */
(function(){
var MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function money(v){return '$'+Math.round(v).toLocaleString('en-SG');}
function k(v){return v>=1e6?'$'+(v/1e6).toFixed(2)+'M':'$'+Math.round(v/1e3)+'k';}
function mon(m){return MON[+m.slice(5)-1]+' '+m.slice(0,4);}
function path(p){return 'M'+p.map(function(q){return q[0].toFixed(1)+' '+q[1].toFixed(1);}).join('L');}
function live(el,draw){var w=0;function go(){if(el.clientWidth&&el.clientWidth!==w){w=el.clientWidth;draw(w);}}go();
  if(window.ResizeObserver)new ResizeObserver(go).observe(el);else addEventListener('resize',go);}

/* Spread of one flat type's prices by month. F rows: [month, sales, 19 percentiles 5..95].
   o.notes: [month, text, 'above'|'below']; o.partial: the last month is still filling in. */
function fan(el,F,o){live(el,function(W){
  var nar=W<700,H=nar?290:420,R=nar?0:172,B=30,T=14,n=F.length,s='',all=[];
  F.forEach(function(r){all.push(r[2],r[20]);});
  var lo=Math.min.apply(0,all)*.93,hi=Math.max.apply(0,all)*1.02;
  function x(i){return i*(W-R)/(n-1);}function y(v){return T+(H-B-T)*(1-(v-lo)/(hi-lo));}
  function c(j){return F.map(function(r,i){return [x(i),y(r[j+2])];});}
  [[0,18],[1,17],[3,15],[5,13],[7,11]].forEach(function(a){s+='<path class="spread" d="'+path(c(a[0]).concat(c(a[1]).reverse()))+'Z"/>';});
  for(var j=0;j<19;j++)if(j!==9)s+='<path class="thr" d="'+path(c(j))+'"/>';
  for(var v=Math.ceil(lo/2e5)*2e5;v<hi;v+=2e5)s+='<line class="gl" x1="0" x2="'+(W-R)+'" y1="'+y(v)+'" y2="'+y(v)+'"/><text class="ax hal" x="0" y="'+(y(v)+(Math.abs(y(F[0][11])-y(v)+8)<20?17:-6))+'">'+k(v)+'</text>';
  var m=c(9);
  s+='<path class="medl" d="'+path(o.partial?m.slice(0,-1):m)+'"/>'+(o.partial?'<path class="medl part" d="'+path(m.slice(-2))+'"/>':'');
  F.forEach(function(r,i){if(/-01$/.test(r[0])&&(!nar||(+r[0].slice(0,4)%3===1&&x(i)<W-34)))s+='<text class="ax" x="'+x(i)+'" y="'+(H-8)+'">'+r[0].slice(0,4)+'</text>';});
  (o.notes||[]).forEach(function(q){var i=F.findIndex(function(r){return r[0]===q[0];});if(i<0)return;var far=x(i)>(W-R)*.8,up=q[2]==='above'||(nar&&far);
    s+='<circle class="dot" cx="'+x(i)+'" cy="'+m[i][1]+'" r="5"/><text class="note" x="'+(far?Math.min(x(i)+(nar?0:60),W-R):x(i))+'" y="'+(m[i][1]+(up?(nar?-18:-20):(nar?34:44)))+'" text-anchor="'+(far?'end':'middle')+'">'+q[1]+'</text>';});
  if(!nar){var l=F[o.partial?n-2:n-1],X=W-R+14;s+='<text class="lab" x="'+X+'" y="'+(y(l[19])-26)+'">'+mon(l[0])+'</text>';
    [[17,'9 in 10 sold below'],[9,'Median'],[1,'1 in 10 sold below']].forEach(function(a){var Y=y(l[a[0]+2]);s+='<text class="lab" x="'+X+'" y="'+(Y-3)+'">'+a[1]+'</text><text class="lab b" x="'+X+'" y="'+(Y+17)+'">'+money(l[a[0]+2])+'</text>';});}
  s+='<g class="hov" style="display:none"><line class="hl" y1="'+T+'" y2="'+(H-B)+'"/><circle class="dot" r="5"/></g>';
  el.innerHTML='<svg width="'+W+'" height="'+H+'" role="img" aria-label="'+o.label+'">'+s+'</svg><div class="tip" hidden></div>';
  var g=el.querySelector('.hov'),tip=el.querySelector('.tip');
  el.onpointermove=function(e){var i=Math.max(0,Math.min(n-1,Math.round((e.clientX-el.getBoundingClientRect().left)/(W-R)*(n-1)))),r=F[i];
    g.style.display='';g.firstChild.setAttribute('x1',x(i));g.firstChild.setAttribute('x2',x(i));g.lastChild.setAttribute('cx',x(i));g.lastChild.setAttribute('cy',m[i][1]);
    tip.hidden=false;tip.innerHTML='<b>'+mon(r[0])+(o.partial&&i===n-1?' so far':'')+'</b><br>Median '+money(r[11])+'<br>Middle 80%: '+k(r[3])+' to '+k(r[19])+'<br>'+r[1].toLocaleString('en-SG')+' sales';
    tip.style.left=Math.max(0,Math.min(W-tip.offsetWidth,x(i)+14))+'px';tip.style.top=Math.max(0,m[i][1]-126)+'px';};
  el.onpointerleave=function(){g.style.display='none';tip.hidden=true;};});}

/* Floor premium: all flats against flats of the same town and build period. */
function floors(el,F){live(el,function(W){
  var nar=W<520,H=nar?300:360,L=46,R=nar?96:172,T=18,B=46,s='';
  function x(i){return L+i*(W-L-R)/5;}function y(v){return T+(H-T-B)*(1-v/Math.max(.95,F.raw[5]*1.06));}
  [0,.25,.5,.75,1,1.25].filter(function(v){return v<Math.max(.95,F.raw[5]*1.06);}).forEach(function(v){s+='<line class="gl" x1="'+L+'" x2="'+(W-R)+'" y1="'+y(v)+'" y2="'+y(v)+'"/><text class="ax" x="0" y="'+(y(v)+4)+'">'+(v?'+':'')+v*100+'%</text>';});
  F.b.forEach(function(b,i){s+='<text class="ax" text-anchor="middle" x="'+x(i)+'" y="'+(H-24)+'">'+b+'</text>';});s+='<text class="ax" x="'+L+'" y="'+(H-4)+'">Floor</text>';
  [['raw','All flats','l2','p2'],['like','Like for like','ln','p1']].forEach(function(q){var p=F[q[0]].map(function(v,i){return [x(i),y(v)];});
    s+='<path class="'+q[2]+'" d="'+path(p)+'"/>'+p.map(function(a,i){return '<circle class="'+q[3]+'" cx="'+a[0]+'" cy="'+a[1]+'" r="4.5"><title>Floors '+F.b[i]+': +'+Math.round(F[q[0]][i]*100)+'%, '+F.n[i].toLocaleString('en-SG')+' sales</title></circle>';}).join('')+
    '<text class="lab b" x="'+(x(5)+12)+'" y="'+(p[5][1]+1)+'">+'+Math.round(F[q[0]][5]*100)+'%</text><text class="lab" x="'+(x(5)+12)+'" y="'+(p[5][1]+20)+'">'+q[1]+'</text>';});
  el.innerHTML='<svg width="'+W+'" height="'+H+'" role="img" aria-label="Price premium by floor for 4-room flats in '+F.y+'. Comparing all flats, floors 28 and up sell for '+Math.round(F.raw[5]*100)+'% more than floors 1 to 3. Comparing flats in the same town and build period, the premium is '+Math.round(F.like[5]*100)+'%.">'+s+'</svg>';});}
document.querySelectorAll('[data-floors]').forEach(function(el){floors(el,JSON.parse(el.getAttribute('data-floors')));});
/* dashboards: size an svg in real pixels, pick a round axis step, thin out year labels */
function size(el,h){var W=Math.max(280,el.parentElement.clientWidth);el.setAttribute('viewBox','0 0 '+W+' '+h);el.style.height=h+'px';return W;}
function step(span,n){var p=Math.pow(10,Math.floor(Math.log10(span/n)));return [1,2,2.5,5,10].map(function(m){return m*p;}).find(function(v){return span/v<=n;});}
function every(n,W){return Math.max(1,Math.ceil(n*46/W));}
/* several series over the years. o: x years, lines [{s name, c colour, dash, d values}], fmt, left, h, base (a reference value), empty (text) */
function lines(svg,tip,o){
  var H=o.h||380,W=size(svg,H),n=o.x.length,L=o.left||52,T=18,B=32,all=[],s='',ends=[];
  o.lines.forEach(function(l){l.d.forEach(function(v){if(v!=null)all.push(v);});});
  if(tip)tip.hidden=true;
  if(!all.length||n<2){svg.innerHTML='<text class="lab" x="'+W/2+'" y="'+H/2+'" text-anchor="middle">'+o.empty+'</text>';svg.onpointermove=null;return;}
  var R=Math.max.apply(0,o.lines.map(function(l){return l.s.length;}))*8.4+16,lo=Math.min.apply(0,all),hi=Math.max.apply(0,all),st=step(Math.max(hi-lo,lo*.02),5);
  lo=Math.floor(lo/st)*st;hi=Math.ceil(hi/st)*st;
  function x(i){return L+(W-L-R)*i/(n-1);}function y(v){return T+(H-T-B)*(1-(v-lo)/(hi-lo));}
  for(var v=lo;v<=hi+st/9;v+=st)s+='<line class="gl" x1="'+L+'" x2="'+(W-R)+'" y1="'+y(v)+'" y2="'+y(v)+'"/><text class="ax" x="0" y="'+(y(v)+4.5)+'">'+o.fmt(v)+'</text>';
  if(o.base!=null)s+='<line class="hl" x1="'+L+'" x2="'+(W-R)+'" y1="'+y(o.base)+'" y2="'+y(o.base)+'" stroke-dasharray="4 3"/>';
  var ev=every(n,W-L-R);o.x.forEach(function(q,i){if((n-1-i)%ev===0)s+='<text class="ax" text-anchor="middle" x="'+x(i)+'" y="'+(H-8)+'">'+q+'</text>';});
  o.lines.forEach(function(l){var p=[],last=-1;l.d.forEach(function(v,i){if(v!=null){p.push([x(i),y(v)]);last=i;}});if(last<0)return;
    s+='<path d="'+path(p)+'" fill="none" style="stroke:'+l.c+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'+(l.dash?' stroke-dasharray="7 6"':'')+'/>';ends.push({t:l.s,x:x(last)+9,y:y(l.d[last])+5});});
  ends.sort(function(a,b){return a.y-b.y;});ends.forEach(function(e,i){if(i&&e.y<ends[i-1].y+17)e.y=ends[i-1].y+17;});
  var over=ends.length?ends[ends.length-1].y-(H-B+4):0;if(over>0)ends.forEach(function(e){e.y-=over;});
  ends.forEach(function(e){s+='<text class="lab hal" x="'+e.x+'" y="'+e.y+'">'+e.t+'</text>';});
  svg.innerHTML=s+'<line class="hl hv" y1="'+T+'" y2="'+(H-B)+'" style="display:none"/>';
  var h=svg.querySelector('.hv');
  svg.onpointermove=function(e){var i=Math.max(0,Math.min(n-1,Math.round((e.clientX-svg.getBoundingClientRect().left-L)/(W-L-R)*(n-1))));
    h.style.display='';h.setAttribute('x1',x(i));h.setAttribute('x2',x(i));tip.hidden=false;
    tip.innerHTML='<b>'+o.x[i]+'</b>'+o.lines.map(function(l){return l.d[i]==null?'':'<br><i class="ln-k" style="background:'+l.c+'"></i>'+l.s+' '+o.fmt(l.d[i]);}).join('');
    var a=x(i)+14;tip.style.left=Math.max(0,a+tip.offsetWidth>W?x(i)-tip.offsetWidth-14:a)+'px';tip.style.top=T+'px';};
  svg.onpointerleave=svg.onpointercancel=function(){h.style.display='none';tip.hidden=true;};}
window.HC={fan:fan,floors:floors,lines:lines,money:money,k:k,size:size,step:step,every:every};
})();
