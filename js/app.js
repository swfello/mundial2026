fetch('data/partidos.json')
.then(r=>r.json())
.then(data=>{
 const c=document.getElementById('partidos');
 data.forEach(p=>{
   c.innerHTML += `<div class="card"><b>${p.equipo1} vs ${p.equipo2}</b><br>${p.fecha} ${p.hora}<br>TV: ${p.canales.join(', ')}</div>`;
 });
});
if('serviceWorker' in navigator){navigator.serviceWorker.register('service-worker.js');}