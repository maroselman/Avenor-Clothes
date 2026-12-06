// One big garment on a rich colour field. Scroll swaps pieces; cursor tilts them.
(function(){
var P=window.PRODUCTS,$=function(i){return document.getElementById(i)};
var L=[{id:3,w:"BURGUNDY",c:"#8a1f3a",i:"cut/c3.webp"},{id:4,w:"CAMEL",c:"#c78a3e",i:"cut/c4.webp"},{id:5,w:"SKY",c:"#3f6fd0",i:"cut/c5.webp"},{id:16,w:"ONYX",c:"#2c3a2e",i:"cut/c16.webp"},{id:15,w:"DENIM",c:"#2a4a96",i:"cut/c15.webp"},{id:2,w:"SIGNATURE",c:"#d19a1f",i:"cut/c2.webp"}],N=L.length;
var wrap=$("scene"),stick=$("stick"),sl=$("slides"),dots=$("dots"),rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
function pr(id){return P.filter(function(p){return p.id===id})[0]}
L.forEach(function(x,k){var p=pr(x.id);sl.insertAdjacentHTML("beforeend",'<div class="slide" style="--c:'+x.c+'"><div class="bgl"></div><div class="word">'+x.w+'</div><div class="ring"></div><div class="gar" role="button" aria-label="Open '+p.name+'"><div class="bob"><img src="'+x.i+'" alt="'+p.name+'"></div></div></div>');
 var b=document.createElement("button");b.className="dot";b.setAttribute("aria-label","Piece "+(k+1));b.onclick=function(){go(k)};dots.appendChild(b)});
var S=sl.children,D=dots.children,cur=-1,sm=0,mx=0,my=0;
function go(k){scrollTo({top:wrap.offsetTop+(k+.02)/N*(wrap.offsetHeight-innerHeight),behavior:rm?"auto":"smooth"})}
stick.addEventListener("pointermove",function(e){var r=stick.getBoundingClientRect();mx=(e.clientX-r.left)/r.width-.5;my=(e.clientY-r.top)/r.height-.5});
Array.prototype.forEach.call(S,function(s,k){s.querySelector(".gar").onclick=function(){if(window.openProduct)openProduct(L[k].id)}});
$("hv").onclick=function(){if(window.openProduct)openProduct(L[cur].id)};
function set(k){cur=k;Array.prototype.forEach.call(S,function(s,j){s.classList.toggle("on",j===k);s.classList.toggle("before",j<k);s.classList.toggle("after",j>k);D[j].classList.toggle("on",j===k)});
 var p=pr(L[k].id);$("hn").textContent=p.name;$("hp").textContent="EGP "+p.price+" \u2014 "+p.cat;$("cnt").textContent="0"+(k+1)+" / 0"+N}
function loop(){requestAnimationFrame(loop);var r=wrap.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
 var q=Math.min(.999,Math.max(0,-r.top/(r.height-innerHeight)))*N,k=Math.floor(q),lp=q-k;if(k!==cur){set(k);sm=lp}sm+=(lp-sm)*.12;
 var s=S[k],im=s.querySelector("img"),w=s.querySelector(".word");
 im.style.transform="translate3d("+mx*28+"px,"+((.5-sm)*40)+"px,0) rotateY("+mx*16+"deg) rotateX("+(-my*8)+"deg) rotate("+((sm-.5)*9)+"deg) scale("+(1+sm*.08)+")";
 w.style.transform="translateX("+((.5-sm)*220)+"px)"}
set(0);if(!rm||true)loop();
})();
