// The collection assembles itself: 150 garment tiles fly between formations as you scroll.
(function(){
if(!window.THREE||!window.PRODUCTS)return;
var T=THREE,P=PRODUCTS,$=function(i){return document.getElementById(i)},N=150,M=4;
var wrap=$("scene"),cv=$("gl"),stick=$("stick"),rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
var R;try{R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true})}catch(e){stick.classList.add("nogl");return}
R.outputEncoding=T.sRGBEncoding;R.setPixelRatio(Math.min(devicePixelRatio,2));
var sc=new T.Scene(),cam=new T.PerspectiveCamera(40,1,.1,100),ld=new T.TextureLoader(),grp=new T.Group();sc.add(grp);
var geo=new T.PlaneGeometry(.62,.83);
var mats=P.map(function(p){var m=new T.MeshBasicMaterial({color:0x888888,side:T.DoubleSide});
 ld.load(p.image,function(t){t.encoding=T.sRGBEncoding;t.anisotropy=4;m.map=t;m.color.set(0xffffff);m.needsUpdate=true});return m});
var seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
var tiles=[],i;for(i=0;i<N;i++){var m=new T.Mesh(geo,mats[i%P.length]);m.userData={i:i,off:new T.Vector3(),h:rnd(),s:1};grp.add(m);tiles.push(m)}
var dm=new T.Object3D(),F=[[],[],[],[]];
function cloud(){return{p:new T.Vector3((rnd()*2-1)*11,(rnd()*2-1)*6.5,(rnd()*2-1)*5),q:new T.Quaternion().setFromEuler(new T.Euler(rnd()*1.2-.6,rnd()*1.6-.8,rnd()*1.2-.6))}}
for(i=0;i<N;i++)F[0].push(cloud());
(function(){var c=document.createElement("canvas");c.width=600;c.height=170;var x=c.getContext("2d");x.fillStyle="#fff";x.font='900 150px "Arial Black",Impact,sans-serif';x.textAlign="center";x.textBaseline="middle";x.fillText("AVENOR",300,88);
 var d=x.getImageData(0,0,600,170).data,pts=[];for(var y=0;y<170;y+=7)for(var xx=0;xx<600;xx+=7)if(d[(y*600+xx)*4+3]>128)pts.push([xx,y]);
 var st=Math.max(1,pts.length/N);for(var k=0;k<N;k++){var pt=pts[Math.floor(k*st)];
  F[1].push(pt&&k*st<pts.length?{p:new T.Vector3((pt[0]/600-.5)*17,-(pt[1]/170-.5)*4.8,0),q:new T.Quaternion()}:cloud())}})();
for(i=0;i<N;i++){var y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),th=i*2.39996,p=new T.Vector3(Math.cos(th)*r,y,Math.sin(th)*r).multiplyScalar(5.2);
 dm.position.copy(p);dm.lookAt(p.clone().multiplyScalar(2));F[2].push({p:p,q:dm.quaternion.clone()});
 F[3].push({p:new T.Vector3((i%15-7)*.78,(4.5-Math.floor(i/15))*1,0),q:new T.Quaternion()})}
var TXT=[["Wear what moves you.","One restless wardrobe. Scroll and watch it assemble."],["Built from the pieces.","Every tile is a real garment from the collection."],["Choose your world.","Move the cursor and the pieces part around it."],["Take it home.","Tap any tile to open the piece."]],
 BG=["#14110f","#4a1a26","#16261f","#14203a"];
var mx=0,my=0,pw=new T.Vector3(),ray=new T.Raycaster(),v2=new T.Vector2(),hov=-1,stg=-1,tag=$("tag"),sx=1;
function size(){var w=stick.clientWidth,h=stick.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.position.z=cam.aspect<1?27:15;cam.updateProjectionMatrix();sx=Math.min(1,cam.aspect/1.5)}
addEventListener("resize",size);size();
stick.addEventListener("pointermove",function(e){var r=stick.getBoundingClientRect();mx=(e.clientX-r.left)/r.width*2-1;my=-((e.clientY-r.top)/r.height)*2+1;
 v2.set(mx,my);ray.setFromCamera(v2,cam);var h=ray.intersectObjects(tiles)[0];hov=h?h.object.userData.i:-1;cv.style.cursor=h?"pointer":"default";
 if(h){tag.textContent=P[hov%P.length].name+" \u2022 EGP "+P[hov%P.length].price;tag.style.transform="translate("+(e.clientX+16)+"px,"+(e.clientY+16)+"px)";tag.classList.add("on")}else tag.classList.remove("on")});
stick.addEventListener("pointerleave",function(){hov=-1;tag.classList.remove("on")});
cv.addEventListener("click",function(){if(hov>=0&&window.openProduct)openProduct(P[hov%P.length].id)});
$("hv").onclick=function(){var s=$("shop");if(s)s.scrollIntoView({behavior:rm?"auto":"smooth"})};
function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function setS(s){stg=s;$("hn").textContent=TXT[s][0];$("hp").textContent=TXT[s][1];$("cnt").textContent="0"+(s+1)+" / 04";stick.style.setProperty("--bg",BG[s])}
var q=new T.Quaternion(),t0=performance.now(),dir=new T.Vector3();
function loop(){requestAnimationFrame(loop);var rc=wrap.getBoundingClientRect();if(rc.bottom<0||rc.top>innerHeight)return;
 var pr=Math.min(1,Math.max(0,-rc.top/(rc.height-innerHeight))),f=pr*(M-1),a=Math.min(M-2,Math.floor(f)),loc=f-a,s=Math.round(f);if(s!==stg)setS(s);
 var t=(performance.now()-t0)/1000;
 dir.set(mx,my,.5).unproject(cam).sub(cam.position).normalize();pw.copy(cam.position).addScaledVector(dir,-cam.position.z/dir.z);
 for(var k=0;k<N;k++){var m=tiles[k],u=m.userData,A=F[a][k],B=F[a+1][k],tt=ease(Math.min(1,Math.max(0,(loc-(k/N)*.42)/.58)));
  m.position.lerpVectors(A.p,B.p,tt);m.position.x*=sx;m.position.z+=Math.sin(tt*Math.PI)*(u.h-.5)*9;
  m.quaternion.copy(A.q).slerp(B.q,tt);
  if(!rm){m.position.y+=Math.sin(t*.9+k)*.08;m.rotation.z+=Math.sin(t*.7+k*1.3)*.0006}
  var dx=m.position.x-pw.x,dy=m.position.y-pw.y,d=Math.sqrt(dx*dx+dy*dy)+1e-4,pu=d<2.4?Math.pow(1-d/2.4,2)*1.8:0;
  u.off.x+=(dx/d*pu-u.off.x)*.12;u.off.y+=(dy/d*pu-u.off.y)*.12;m.position.add(u.off);
  u.s+=((hov===k?1.5:1)-u.s)*.15;m.scale.setScalar(u.s)}
 grp.rotation.y+=(mx*.25-grp.rotation.y)*.05;grp.rotation.x+=(-my*.12-grp.rotation.x)*.05;R.render(sc,cam)}
setS(0);loop();
})();
