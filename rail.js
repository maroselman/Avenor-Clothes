// Draggable clothing rail: drag with inertia, pieces sway, tap one to lift it off the rail.
(function(){
var P=window.PRODUCTS,$=function(i){return document.getElementById(i)};
var L=[[101,"cut/n1.webp"],[102,"cut/n2.webp"],[105,"cut/n5.webp"],[107,"cut/n7.webp"],[103,"cut/n3.webp"],[106,"cut/n6.webp"],[104,"cut/n4.webp"],[108,"cut/n8.webp"]];
var tw=$("tw"),tr=$("track"),rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
function pr(id){return P.filter(function(p){return p.id===id})[0]}
var HK='<svg class="hk" viewBox="0 0 46 34" aria-hidden="true"><path d="M23 34V20M23 20c0-9 13-9 13-1 0 4-6 4-6 0" fill="none" stroke="#14110f" stroke-width="2.5" stroke-linecap="round"/></svg>';
var items=L.map(function(l,k){var p=pr(l[0]),b=document.createElement("button");b.className="hg";b.setAttribute("aria-label",p.name+", EGP "+p.price);
 b.innerHTML=HK+'<img src="'+l[1]+'" alt="" draggable="false"><span class="lb">'+p.name+'<small>EGP '+p.price+'</small></span>';tr.appendChild(b);return b});
var x=0,v=0,drag=false,moved=0,lx=0,ang=0,t0=performance.now();
function lim(){return Math.min(0,tw.clientWidth-tr.scrollWidth-24)}
function clamp(){var m=lim();if(x>0){x*=.6;if(x<1)x=0}if(x<m){x=m+(x-m)*.6}}
tw.addEventListener("pointerdown",function(e){drag=true;moved=0;lx=e.clientX;v=0;tw.setPointerCapture(e.pointerId);tw.classList.add("dr")});
tw.addEventListener("pointermove",function(e){if(!drag)return;var d=e.clientX-lx;lx=e.clientX;moved+=Math.abs(d);v=d;x+=d});
function up(){drag=false;tw.classList.remove("dr")}tw.addEventListener("pointerup",up);tw.addEventListener("pointercancel",up);
tw.addEventListener("wheel",function(e){if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){x-=e.deltaX;v=-e.deltaX*.3;e.preventDefault()}},{passive:false});
function step(d){v=0;x=Math.max(lim(),Math.min(0,x+d));}
$("rp").onclick=function(){step(tw.clientWidth*.6)};$("rn").onclick=function(){step(-tw.clientWidth*.6)};
function loop(){requestAnimationFrame(loop);var r=tw.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
 if(!drag){x+=v;v*=.94;if(Math.abs(v)<.05)v=0}clamp();tr.style.transform="translate3d("+x+"px,0,0)";
 ang+=(Math.max(-14,Math.min(14,v*.7))-ang)*.12;var t=(performance.now()-t0)/1000;
 items.forEach(function(b,k){b.style.transform="rotate("+(ang*(1+.18*Math.sin(k*2.1))+(rm?0:Math.sin(t*1.1+k*1.7)*1.1))+"deg)"})}
loop();
// lift a piece off the rail
var clone=null,src=null;
items.forEach(function(b,k){b.addEventListener("click",function(e){if(moved>6||clone||!window.openProduct)return;lift(b,L[k])})});
function lift(b,l){var im=b.querySelector("img"),r=im.getBoundingClientRect();src=im;
 if(innerWidth>800){clone=document.createElement("img");clone.src=l[1];clone.className="lifted";clone.alt="";
  Object.assign(clone.style,{left:r.left+"px",top:r.top+"px",width:r.width+"px",height:r.height+"px"});document.body.appendChild(clone);im.style.visibility="hidden";
  var aw=innerWidth-Math.min(460,innerWidth),h=Math.min(innerHeight*.78,r.height*1.9),w=h*(r.width/r.height);if(w>aw*.8){w=aw*.8;h=w*(r.height/r.width)}
  requestAnimationFrame(function(){requestAnimationFrame(function(){Object.assign(clone.style,{left:(aw-w)/2+"px",top:(innerHeight-h)/2+"px",width:w+"px",height:h+"px"})})})}
 openProduct(l[0])}
new MutationObserver(function(){var d=$("drawer");if(clone&&!d.classList.contains("on")){var c=clone,s=src,r=s.getBoundingClientRect();clone=null;
 Object.assign(c.style,{left:r.left+"px",top:r.top+"px",width:r.width+"px",height:r.height+"px"});setTimeout(function(){s.style.visibility="";c.remove()},750)}}).observe($("drawer"),{attributes:true,attributeFilter:["class"]});
})();
