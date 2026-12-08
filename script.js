const btn=document.querySelector('.menu-btn');
if(btn)btn.addEventListener('click',()=>document.querySelector('nav ul').classList.toggle('open'));
document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.filters button').forEach(x=>x.classList.remove('on'));
  b.classList.add('on');const f=b.dataset.f;
  document.querySelectorAll('.item').forEach(i=>i.style.display=(f==='all'||i.dataset.c===f)?'block':'none');
}));
const form=document.getElementById('contactForm');
if(form)form.addEventListener('submit',e=>{
  e.preventDefault();let ok=true;
  const set=(id,m)=>{document.getElementById(id+'Err').textContent=m;if(m)ok=false};
  const n=form.name.value.trim(),em=form.email.value.trim(),ph=form.phone.value.trim(),m=form.message.value.trim();
  set('name',n.length<2?'Please enter your name.':'');
  set('email',/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)?'':'Enter a valid email.');
  set('phone',ph&&!/^[0-9+\s-]{8,15}$/.test(ph)?'Enter a valid phone number.':'');
  set('message',m.length<5?'Please write a short message.':'');
  if(ok){document.getElementById('msg').style.display='block';form.reset();}
});
