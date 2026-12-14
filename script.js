(function(){
  var n1=document.getElementById('n1'), n2=document.getElementById('n2');
  var slider=document.getElementById('shift'), val=document.getElementById('shiftval'), note=document.getElementById('shiftnote');
  function caesar(s,k){
    return s.replace(/[A-Za-z]/g,function(c){
      var b=c<='Z'?65:97; return String.fromCharCode((c.charCodeAt(0)-b+k)%26+b);
    });
  }
  function render(k){
    n1.textContent=caesar('Dikshant',k); n2.textContent=caesar('Maskare',k);
    val.textContent=k; note.textContent=k===0?'Plain text':'Scrambled';
  }
  slider.addEventListener('input',function(){ render(+slider.value); });
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce){ render(0); return; }
  var k=13; slider.value=k; render(k);
  var touched=false;
  slider.addEventListener('pointerdown',function(){touched=true;});
  var t=setInterval(function(){
    if(touched){clearInterval(t);return;}
    k--; slider.value=k; render(k);
    if(k<=0) clearInterval(t);
  },100);
})();
