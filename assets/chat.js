(function(){
var R=document.currentScript.src.replace(/assets\/chat\.js.*/,''),B="https://calendar.app.google/TQsKKeYtQa5jMcKV7";
var m=document.querySelector('[aria-label="Open menu"]'),n=document.querySelector('header nav');
if(m&&n){m.textContent='\u2630';var d=document.createElement('div');d.id='mm';d.hidden=true;d.innerHTML=n.innerHTML;document.querySelector('header').appendChild(d);m.onclick=function(){d.hidden=!d.hidden;m.setAttribute('aria-expanded',!d.hidden)}}
var w=document.createElement('div');w.id='acb';
w.innerHTML='<div id="acp" hidden><p><b>Ask our AI assistant</b></p><div aria-live="polite"></div><form><input aria-label="Your question" placeholder="Type your question" maxlength="500"></form><p><a href="'+B+'">Book a call</a> or <a href="'+R+'careers/index.html">apply as a VA</a></p></div><button type="button">Chat with us</button>';
document.body.appendChild(w);var p=w.querySelector('#acp'),log=p.children[1],f=p.querySelector('form'),i=f.firstChild,H=[],busy;
w.lastChild.onclick=function(){p.hidden=!p.hidden};
function add(t){var e=document.createElement('p');e.textContent=t;log.appendChild(e);p.scrollTop=p.scrollHeight;return e}
f.onsubmit=function(e){e.preventDefault();var q=i.value.trim();if(!q||busy)return;busy=1;i.value='';add('You: '+q);H.push({role:'user',content:q});var o=add('...');
fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:H.slice(-6)})}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){o.textContent=d.reply;H.push({role:'assistant',content:d.reply})}).catch(function(){o.textContent='The AI chat is offline right now. Please book a call below.'}).then(function(){busy=0})};
})();
document.querySelectorAll('[aria-label="Play AbleCube introduction video"]').forEach(function(b){b.onclick=function(){var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/7fgHuwFcszI?autoplay=1&playsinline=1';f.title='AbleCube introduction video';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.style.cssText='width:100%;height:100%;border:0';b.replaceWith(f)}});
