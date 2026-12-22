const $=sel=>document.querySelector(sel), all=sel=>[...document.querySelectorAll(sel)],menu=$('.menu'),nav=$('nav');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
const phone=matchMedia('(max-width:760px)'),items=all('.scenario'),answers=all('.reply'),list=$('.scenarios');
function measure(){let a=$('.reply:not([hidden])');list.style.setProperty('--height',a?a.offsetHeight+'px':'0px')}
function select(i,scroll=false){
 const hide=phone.matches&&!scroll&&!answers[i].hidden;
 items.forEach((item,j)=>{let on=i===j&&!hide;answers[j].hidden=!on;item.querySelector('button').setAttribute('aria-expanded',on)});
 measure();
 if(scroll){items[i].querySelector('button').focus({preventScroll:true});(phone.matches?items[i]:$('.consult')).scrollIntoView({block:'start'})}
}
items.forEach((item,i)=>{let b=item.querySelector('button');b.onclick=()=>select(i);let subject=b.innerText.trim();answers[i].querySelector('a').href='mailto:rafal@myrta.me?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent('Hello,\n\n'+subject+'\nHere is what is happening: ')});
all('.pack').forEach(p=>p.onclick=()=>select(+p.dataset.problem,true));
phone.onchange=()=>{toggle(false);if(!phone.matches&&!$('.reply:not([hidden])'))select(0)};
const observer=new ResizeObserver(measure);answers.forEach(a=>observer.observe(a));measure();
const box=$('.box'),turn=$('.turn');let face=0,x=0,origin=0,active=false;
function rotate(angle){box.style.setProperty('--rot',angle+'deg')}
function settle(){let back=Math.abs(face%2)===1;box.style.transition='';$('.stage').classList.toggle('readingBox',back);rotate(face*180+(back?0:-23));turn.lastElementChild.textContent=back?'Show front':'Turn the box';turn.setAttribute('aria-pressed',back);turn.setAttribute('aria-label',back?'Show the front of the box':'Turn the Substance box to read the ingredients')}
turn.onclick=()=>{face--;settle()};
box.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;x=e.clientX;active=true;box.setPointerCapture(e.pointerId);origin=face*180+(face%2?0:-23);box.style.transition='none'};
box.onpointermove=e=>{if(active&&e.isPrimary)rotate(origin+Math.max(-180,Math.min(180,(e.clientX-x)*180/box.offsetWidth)))};
box.onpointerup=e=>{if(!active||!e.isPrimary)return;active=false;let dx=e.clientX-x;face+=Math.abs(dx)<6?-1:Math.abs(dx)>box.offsetWidth*.16?Math.sign(dx):0;settle()};
box.onlostpointercapture=box.onpointercancel=()=>{if(active){active=false;settle()}};
$('.copyEmail').onclick=async()=>{try{await navigator.clipboard.writeText('rafal@myrta.me');$('#copied').textContent='Address copied.'}catch{let r=document.createRange();r.selectNodeContents($('.email'));getSelection().removeAllRanges();getSelection().addRange(r);$('#copied').textContent='Address selected. Choose Copy.'}};
const picks=all('.picker'),sheets=all('.slip'),record=$('#wyniki');
function outputCase(id,scroll){
 if(!picks.some(p=>p.dataset.id===id))return;
 picks.forEach((p,i)=>{let yes=p.dataset.id===id;p.setAttribute('aria-current',yes?'true':'false');sheets[i].hidden=!yes});
 if(scroll) (phone.matches?$('.printer'):record).scrollIntoView({block:'start'});
}
if(location.hash==='#artykuly')location.replace('articles.html');
const aliases={wspolpraca:'praca',about:'omnie',kompetencje:'praca',projekty:'wyniki',standardy:'orpr',standard:'orpr'};
const hashID=()=>location.hash.slice(1);
function legacy(){const target=aliases[hashID()];if(typeof target==='string')location.replace('#'+target)}
legacy(); window.addEventListener('hashchange',legacy);
all('.stats a,.picker').forEach(p=>p.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
 e.preventDefault();let id=p.hash.slice(1);
 if(id!==hashID())history.pushState(null,'',p.hash);
 outputCase(id,p.classList.contains('picker')?phone.matches:true);
}));
window.addEventListener('hashchange',()=>outputCase(hashID(),true));
outputCase('marza',false);outputCase(hashID(),true);
