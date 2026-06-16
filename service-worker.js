self.addEventListener('install',e=>{
e.waitUntil(caches.open('mundial2026-v1').then(c=>c.addAll(['/'])));
});