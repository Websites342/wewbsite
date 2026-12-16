
(function(){
var b=document.querySelector('.menu-btn'),m=document.getElementById('menu');

if(b){
    b.addEventListener('click',function(){
        var o=m.classList.toggle('aberto');
        b.setAttribute('aria-expanded',o);
    });
}

var f=document.getElementById('form');
if(!f)return;

function chk(id,ok,msg){
    var el=document.getElementById(id),
        e=document.getElementById('e-'+id);

    el.classList.toggle('inv',!ok);
    e.textContent=ok?'':msg;
    return ok;
}

f.addEventListener('submit',function(ev){
    ev.preventDefault();

    var n=f.nome.value.trim(),
        em=f.email.value.trim();


    var a=chk('nome',n.length>=3,'Informe seu nome completo.');
    var c=chk('email',/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em),'Informe um e-mail válido.');
    var d=chk('interesse',f.interesse.value!=='','Escolha uma área.');

    if(a&&c&&d){

        // Exibe a mensagem de sucesso
        document.getElementById('ok').hidden=false;

        // Inicia o download do guia
        var link=document.createElement('a');
        link.href='docs/guia-de-profissoes.pdf';
        link.download='guia-de-profissoes.pdf';

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        // Limpa o formulário
        f.reset();

    }else{
        document.getElementById('ok').hidden=true;
        
    }
});

})();
