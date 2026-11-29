const menuToggle=document.getElementById('menuToggle');
const nav=document.getElementById('nav');
menuToggle.addEventListener('click',()=>nav.classList.toggle('show'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('show')));
document.getElementById('year').textContent=new Date().getFullYear();
const form=document.getElementById('consultForm');
form.addEventListener('submit',e=>{e.preventDefault();document.getElementById('formMessage').textContent='Thank you. This demo has captured the form locally in your browser session only. Connect a secure backend to receive submissions.';form.reset();});
const panel=document.getElementById('chatPanel');
document.getElementById('chatToggle').addEventListener('click',()=>panel.classList.toggle('open'));
document.getElementById('chatClose').addEventListener('click',()=>panel.classList.remove('open'));
const chatBody=document.getElementById('chatBody');
function addMessage(text,cls='bot'){const p=document.createElement('p');p.className=cls;p.textContent=text;p.style.padding='10px';p.style.borderRadius='10px';if(cls==='user'){p.style.background='#dfe9e2';p.style.marginLeft='35px'}else{p.style.background='#f1f3f0';p.style.marginRight='20px'}chatBody.appendChild(p);chatBody.scrollTop=chatBody.scrollHeight;}
function respond(text){const t=text.toLowerCase();if(t.includes('life'))return 'Life insurance may help provide financial support to beneficiaries. Common types include term, whole life and indexed universal life. Policy terms and eligibility vary.';if(t.includes('annuit'))return 'An annuity is an insurance contract that may provide income or accumulation features. Review fees, access, surrender terms and guarantees carefully.';if(t.includes('estate'))return 'Estate planning conversations can include legacy goals, beneficiary considerations and coordination with qualified legal professionals.';if(t.includes('mortgage')||t.includes('home'))return 'Mortgage protection may refer to life insurance intended to help loved ones manage mortgage payments if a covered event occurs. Terms and eligibility vary.';if(t.includes('consult')||t.includes('book'))return 'You can use the consultation form on this page to submit an appointment request. A representative would need to confirm the appointment.';return 'I can provide general information about life insurance, mortgage protection, estate-planning conversations, annuities or consultation requests. Which would you like to explore?';}
document.querySelectorAll('.quick button').forEach(b=>b.addEventListener('click',()=>{const msg=b.dataset.msg;addMessage(msg,'user');addMessage(respond(msg));}));
document.getElementById('chatForm').addEventListener('submit',e=>{e.preventDefault();const input=document.getElementById('chatText');const msg=input.value.trim();if(!msg)return;addMessage(msg,'user');addMessage(respond(msg));input.value='';});
