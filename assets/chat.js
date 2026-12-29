(function(){
var R=document.currentScript.src.replace(/assets\/chat\.js.*/,''),B="https://calendar.app.google/TQsKKeYtQa5jMcKV7";
var m=document.querySelector('[aria-label="Open menu"]'),n=document.querySelector('header nav');
if(m&&n){m.textContent='\u2630';var d=document.createElement('div');d.id='mm';d.hidden=true;d.innerHTML=n.innerHTML;document.querySelector('header').appendChild(d);m.onclick=function(){d.hidden=!d.hidden;m.setAttribute('aria-expanded',!d.hidden)}}
var w=document.createElement('div');w.id='acb';
w.innerHTML='<div id="acp" hidden><p><b>Ask our AI assistant</b></p><div aria-live="polite"></div><form><input aria-label="Your question" placeholder="Type your question" maxlength="500"></form><p><a href="'+B+'">Book a call</a> or <a href="'+R+'careers/index.html">apply as a VA</a></p></div><button type="button"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V4M9 13v1M15 13v1M2 13v2M22 13v2"/></svg>Chat with us</button>';
document.body.appendChild(w);var p=w.querySelector('#acp'),log=p.children[1],f=p.querySelector('form'),i=f.firstChild,H=[],busy;
w.lastChild.onclick=function(){p.hidden=!p.hidden};
function faq(q){q=q.toLowerCase();
if(/apply|job|career|hiring me|work for/.test(q))return 'Applicants go through application review, a skills test and placement. Use the "apply as a VA" link below.';
if(/price|cost|fee|rate|pay/.test(q))return 'There is a one-time placement fee. We share the amount by email: contact@ablecube.co.';
if(/replace|probation|guarantee|refund/.test(q))return 'Placements include a 2-week probation with one free replacement. Terms apply.';
if(/service|va|assistant|automation|content|executive/.test(q))return 'We match Executive, Content and Automation VAs.';
return 'For that, please book a call below or email contact@ablecube.co.'}
function add(t){var e=document.createElement('p');e.textContent=t;log.appendChild(e);p.scrollTop=p.scrollHeight;return e}
f.onsubmit=function(e){e.preventDefault();var q=i.value.trim();if(!q||busy)return;busy=1;i.value='';add('You: '+q);H.push({role:'user',content:q});var o=add('...');
fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:H.slice(-6)})}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){o.textContent=d.reply;H.push({role:'assistant',content:d.reply})}).catch(function(){o.textContent=faq(q)}).then(function(){busy=0})};
})();
document.querySelectorAll('[aria-label="Play AbleCube introduction video"]').forEach(function(b){b.onclick=function(){var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/7fgHuwFcszI?autoplay=1&playsinline=1';f.title='AbleCube introduction video';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.style.cssText='width:100%;height:100%;border:0';b.replaceWith(f)}});
