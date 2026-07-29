window.addEventListener('scroll',()=>{const h=document.documentElement.scrollHeight-window.innerHeight;document.getElementById('bar').style.width=(h>0?(window.scrollY/h)*100:0)+'%';});
