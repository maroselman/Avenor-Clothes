(function(){
var $=function(i){return document.getElementById(i)},P=window.PRODUCTS,cat="All",cart=[];
try{cart=JSON.parse(localStorage.getItem("avenor-cart")||"[]")}catch(e){}
function find(id){return P.filter(function(p){return p.id===id})[0]}
function count(){return cart.reduce(function(s,c){return s+c.qty},0)}
function total(){return cart.reduce(function(s,c){return s+find(c.id).price*c.qty},0)}
function save(){try{localStorage.setItem("avenor-cart",JSON.stringify(cart))}catch(e){}$("bagN").textContent=count()}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
document.querySelectorAll(".pt").forEach(function(e){e.innerHTML='<img src="'+e.dataset.s+'" alt="">'});
function tabs(){$("tabs").innerHTML="";["All","Men","Women","Kids"].forEach(function(c){var b=document.createElement("button");b.className="tab";b.textContent=c;b.setAttribute("aria-pressed",c===cat);b.onclick=function(){cat=c;tabs();grid()};$("tabs").appendChild(b)})}
function pic(p){return '<div class="ph im" style="--p:'+p.color+'"><img src="'+p.image+'" alt="'+esc(p.name)+'"></div>'}
function grid(){$("grid").innerHTML=P.filter(function(p){return cat==="All"||p.cat===cat}).map(function(p){return '<button class="card" data-id="'+p.id+'">'+pic(p)+'<b>'+esc(p.name)+'<span>EGP '+p.price+'</span></b></button>'}).join("");
 document.querySelectorAll(".card").forEach(function(c){c.onclick=function(){product(+c.dataset.id)}})}
document.querySelectorAll(".panel").forEach(function(a){a.addEventListener("click",function(){cat=a.dataset.cat;tabs();grid()})});
function open(h){$("drawer").innerHTML='<button class="x" aria-label="Close">\u00d7</button>'+h;$("drawer").classList.add("on");$("shade").classList.add("on");$("drawer").querySelector(".x").onclick=close;$("drawer").scrollTop=0}
function close(){$("drawer").classList.remove("on");$("shade").classList.remove("on")}
$("shade").onclick=close;document.addEventListener("keydown",function(e){if(e.key==="Escape")close()});
function toast(t){var e=$("toast");e.textContent=t;e.classList.add("on");setTimeout(function(){e.classList.remove("on")},1800)}
function qtyHtml(q,id){return '<div class="qty"><button data-a="-" aria-label="Less">\u2212</button><span>'+q+'</span><button data-a="+" aria-label="More">+</button></div>'}
// product
function product(id){var p=find(id),sz=p.sizes||(p.cat==="Kids"?["4Y","6Y","8Y","10Y"]:["S","M","L","XL"]),size=sz[1],q=1;
 function draw(){open(pic(p)+'<h3>'+esc(p.name)+'</h3><p>EGP '+p.price+' \u2014 '+esc(p.note)+'</p><div class="opts" id="sz">'+sz.map(function(s){return '<button class="opt" aria-pressed="'+(s===size)+'">'+s+'</button>'}).join("")+'</div><div class="row" style="border:0;align-items:center"><span>Quantity</span>'+qtyHtml(q)+'</div><button class="cta" id="add">Add to bag \u2014 EGP '+p.price*q+'</button>');
  document.querySelectorAll("#sz .opt").forEach(function(o){o.onclick=function(){size=o.textContent;draw()}});
  document.querySelectorAll(".qty button").forEach(function(b){b.onclick=function(){q=Math.max(1,Math.min(9,q+(b.dataset.a==="+"?1:-1)));draw()}});
  $("add").onclick=function(){var m=cart.filter(function(c){return c.id===id&&c.size===size})[0];if(m)m.qty=Math.min(9,m.qty+q);else cart.push({id:id,size:size,qty:q});save();close();toast("Added to bag")}}
 draw()}
window.openProduct=product;
// bag
function bag(){var h='<h3>Your bag</h3>';
 if(!cart.length)h+='<p>Your bag is empty.</p>';
 cart.forEach(function(c,i){var p=find(c.id);h+='<div class="row" style="align-items:center"><span>'+esc(p.name)+'<br><small>Size '+c.size+' \u2022 EGP '+p.price+'</small></span><span style="display:flex;gap:10px;align-items:center"><span class="qty" data-i="'+i+'"><button data-a="-" aria-label="Less">\u2212</button><span>'+c.qty+'</span><button data-a="+" aria-label="More">+</button></span><button class="x" data-r="'+i+'" aria-label="Remove" style="font-size:22px">\u00d7</button></span></div>'});
 if(cart.length){var left=1500-total();h+='<p class="note">'+(left>0?'You are EGP '+left+' away from free delivery':'Free delivery unlocked')+'</p><div class="bar"><i style="width:'+Math.min(100,total()/15)+'%"></i></div>'}
 if(cart.length)h+='<div class="tot"><span>Total</span><span>EGP '+total()+'</span></div><button class="cta" id="go">Checkout</button>';
 open(h);
 document.querySelectorAll(".qty").forEach(function(w){var i=+w.dataset.i;w.querySelectorAll("button").forEach(function(b){b.onclick=function(){cart[i].qty=Math.max(1,Math.min(9,cart[i].qty+(b.dataset.a==="+"?1:-1)));save();bag()}})});
 document.querySelectorAll("[data-r]").forEach(function(b){b.onclick=function(){cart.splice(+b.dataset.r,1);save();bag()}});
 if($("go"))$("go").onclick=checkout}
$("bagBtn").onclick=bag;
// checkout
var F={name:"",phone:"",address:"",method:"cash",num:"",cname:"",exp:"",cvv:"",proof:""};
function luhn(n){var s=0,d=false;for(var i=n.length-1;i>=0;i--){var x=+n[i];if(d){x*=2;if(x>9)x-=9}s+=x;d=!d}return s%10===0}
function validate(){var t=F.method,ph=F.phone.replace(/\s/g,"");
 if(!F.name.trim())return"Please enter your name.";
 if(!/^01[0125]\d{8}$/.test(ph))return"Enter a valid Egyptian mobile number (11 digits).";
 if(F.address.trim().length<8)return"Please enter your full delivery address.";
 if(t==="card"){var n=F.num.replace(/\s/g,"");
  if(n.length!==16||!luhn(n))return"Card number is not valid.";if(!F.cname.trim())return"Enter the name on the card.";
  var m=/^(\d\d)\/(\d\d)$/.exec(F.exp);if(!m||+m[1]<1||+m[1]>12)return"Expiry should look like MM/YY.";
  var now=new Date(),y=2000+ +m[2];if(y<now.getFullYear()||(y===now.getFullYear()&&+m[1]<now.getMonth()+1))return"This card has expired.";
  if(F.cvv.length!==3)return"CVV must be 3 digits."}
 if((t==="instapay"||t==="wallet")&&!F.proof)return"Please upload the transfer screenshot.";return""}
function checkout(){var T=total(),M={cash:"Cash on delivery",card:"Card",instapay:"InstaPay",wallet:"Wallet"};
 var h='<h3>Checkout</h3><label class="field">Full name<input id="f_name" autocomplete="name" value="'+esc(F.name)+'"></label><label class="field">Phone<input id="f_phone" inputmode="tel" autocomplete="tel" placeholder="01XXXXXXXXX" value="'+esc(F.phone)+'"></label><label class="field">Address<textarea id="f_address" rows="2" autocomplete="street-address">'+esc(F.address)+'</textarea></label><div class="pm" role="group" aria-label="Payment method">';
 Object.keys(M).forEach(function(k){h+='<button data-m="'+k+'" aria-pressed="'+(F.method===k)+'">'+M[k]+'</button>'});h+='</div>';
 if(F.method==="cash")h+='<p class="note">You pay EGP '+T+' to the courier when your order arrives.</p>';
 if(F.method==="card")h+='<div class="box"><label class="field">Card number<input id="f_num" inputmode="numeric" autocomplete="cc-number" placeholder="0000 0000 0000 0000" value="'+esc(F.num)+'"></label><label class="field">Name on card<input id="f_cname" autocomplete="cc-name" value="'+esc(F.cname)+'"></label><div class="two"><label class="field">Expiry<input id="f_exp" inputmode="numeric" autocomplete="cc-exp" placeholder="MM/YY" value="'+esc(F.exp)+'"></label><label class="field">CVV<input id="f_cvv" inputmode="numeric" autocomplete="cc-csc" placeholder="123" type="password" value="'+esc(F.cvv)+'"></label></div><p class="note">A one-time code is sent to the phone number registered with your card.</p></div>';
 if(F.method==="instapay"||F.method==="wallet")h+='<div class="box"><p class="note">Transfer <b>EGP '+T+'</b> to '+(F.method==="instapay"?'InstaPay address <b>avenor@instapay</b>':'wallet number <b>01X XXXX XXXX</b>')+', then upload the screenshot of the transfer.</p><label class="field">Transfer screenshot<input id="f_proof" type="file" accept="image/*"></label>'+(F.proof?'<img class="proof" src="'+F.proof+'" alt="Screenshot preview">':'')+'</div>';
 h+='<div class="tot"><span>Total</span><span>EGP '+T+'</span></div><div class="err" id="err" role="alert"></div><button class="cta" id="pay">'+(F.method==="cash"?"Confirm order":F.method==="card"?"Pay EGP "+T:"Submit transfer")+'</button>';
 open(h);
 [["f_name","name"],["f_phone","phone"],["f_address","address"],["f_cname","cname"]].forEach(function(a){var e=$(a[0]);if(e)e.oninput=function(){F[a[1]]=e.value}});
 if($("f_num"))$("f_num").oninput=function(){this.value=F.num=this.value.replace(/\D/g,"").slice(0,16).replace(/(.{4})/g,"$1 ").trim()};
 if($("f_exp"))$("f_exp").oninput=function(){var d=this.value.replace(/\D/g,"").slice(0,4);this.value=F.exp=d.length>2?d.slice(0,2)+"/"+d.slice(2):d};
 if($("f_cvv"))$("f_cvv").oninput=function(){this.value=F.cvv=this.value.replace(/\D/g,"").slice(0,3)};
 if($("f_proof"))$("f_proof").onchange=function(){var f=this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var s=Math.min(1,900/im.width),c=document.createElement("canvas");c.width=im.width*s;c.height=im.height*s;c.getContext("2d").drawImage(im,0,0,c.width,c.height);F.proof=c.toDataURL("image/jpeg",.7);checkout()};im.src=r.result};r.readAsDataURL(f)};
 document.querySelectorAll("[data-m]").forEach(function(b){b.onclick=function(){F.method=b.dataset.m;checkout()}});
 $("pay").onclick=function(){var e=validate();if(e){$("err").textContent=e;return}if(F.method==="card")otp();else finish()}}
function otp(){var ph=F.phone.slice(0,3)+"\u2022\u2022\u2022\u2022\u2022\u2022"+F.phone.slice(-2);
 open('<h3>Verify payment</h3><p>Enter the 6-digit code sent to the phone registered with your card.</p><label class="field">Code<input id="f_otp" inputmode="numeric" maxlength="6" autocomplete="one-time-code"></label><p class="note">Preview only: use code 123456. On the live site the bank sends this code through the payment gateway (3-D Secure), and card details never reach our server.</p><div class="err" id="err" role="alert"></div><button class="cta" id="ok">Confirm payment \u2014 EGP '+total()+'</button><button class="opt" id="back">Back</button>');
 $("back").onclick=checkout;$("ok").onclick=function(){if($("f_otp").value==="123456"){F.num=F.cname=F.exp=F.cvv="";finish(true)}else $("err").textContent="That code is not correct."}}
function submit(o){return fetch("/api/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(o)}).then(function(r){if(!r.ok)throw 0}).catch(function(){try{var a=JSON.parse(localStorage.getItem("avenor-orders")||"[]");a.push(o);localStorage.setItem("avenor-orders",JSON.stringify(a))}catch(e){}})}
function finish(paid){var m=F.method,o={id:"AV-"+Date.now().toString(36).toUpperCase(),createdAt:new Date().toISOString(),total:total(),
 items:cart.map(function(c){var p=find(c.id);return{id:c.id,name:p.name,size:c.size,qty:c.qty,price:p.price}}),customer:{name:F.name.trim(),phone:F.phone.replace(/\s/g,""),address:F.address.trim()},method:m,
 status:m==="cash"?"pending_cod":m==="card"?"paid":"awaiting_review",proof:(m==="instapay"||m==="wallet")?F.proof:undefined};
 submit(o).then(function(){cart=[];F.proof="";save();var msg={cash:"Pay the courier when it arrives.",card:"Your payment was confirmed.",instapay:"We will check your transfer and confirm shortly.",wallet:"We will check your transfer and confirm shortly."}[m];
  open('<h3>Thank you.</h3><p>Order <b>'+o.id+'</b> is in. '+msg+'</p><p class="note">Demo store: the order was saved in this browser. On the live site it appears in your dashboard.</p><button class="cta" id="done">Keep browsing</button>');$("done").onclick=close})}
document.querySelectorAll("[data-p]").forEach(function(b){b.onclick=function(){product(+b.dataset.p)}});
if($("nf"))$("nf").onsubmit=function(e){e.preventDefault();var v=$("ne").value;$("nm").textContent=/^\S+@\S+\.\S+$/.test(v)?"Thank you. You are on the list.":"Please enter a valid email."};
tabs();grid();save();
})();
