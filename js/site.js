(function(){
var mb=document.querySelector('.hamburger'),nl=document.getElementById('nav-menu');
if(mb&&nl){mb.addEventListener('click',function(){var o=nl.classList.toggle('open');mb.setAttribute('aria-expanded',o?'true':'false');mb.innerHTML=o?'&#10005;':'&#9776;';});}
var items=document.querySelectorAll('.navitem>button');
for(var i=0;i<items.length;i++){items[i].addEventListener('click',function(e){var p=e.currentTarget.parentNode;p.classList.toggle('open');});}
})();
