/* Florescer · versão Deisy: cabeçalho, rodapé e animações comuns */
(function(){
  const LOTUS='<svg viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M60 6l4 9-4 9-4-9z"/><path d="M60 26c9 9 10 26 0 40-10-14-9-31 0-40z"/><path d="M58 64c-8-14-22-24-36-26 3 15 17 25 36 26z"/><path d="M62 64c8-14 22-24 36-26-3 15-17 25-36 26z"/><path d="M56 66C42 58 22 56 6 60c12 9 32 11 50 6z"/><path d="M64 66c14-8 34-10 50-6-12 9-32 11-50 6z"/><path d="M60 68l3 6-3 5-3-5z"/></svg>';
  window.LOTUS=LOTUS;
  const pag=document.body.dataset.pag||'';
  const L=(h,n,t)=>`<a href="${h}" class="${pag===n?'ativo':''}">${t}</a>`;
  const logo=`<a class="logo" href="index.html">${LOTUS}<b>FLORESCER<sup>®</sup></b><small>Moda · Identidade · Imagem</small></a>`;
  const h=document.createElement('header'); h.className='topo';
  h.innerHTML=`<div class="wrap cab">${logo}
    <nav class="menu">${L('index.html','inicio','Início')}${L('marca.html','marca','A Marca')}${L('loja.html','loja','Loja')}${L('consultoria.html','consultoria','Consultoria')}${L('experiencia.html','experiencia','Experiência Privada')}${L('contactos.html','contactos','Contactos')}</nav>
    <div class="icones"><svg class="lupa" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><svg class="conta" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>
    <a class="saco" href="loja.html"><svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><i>0</i></a>
    <svg class="hamb" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 8h18M3 16h18"/></svg></div></div>`;
  document.body.prepend(h);
  const g=document.createElement('div'); g.className='gaveta';
  g.innerHTML='<button class="fechar">×</button><a href="index.html">Início</a><a href="marca.html">A Marca</a><a href="loja.html">Loja</a><a href="consultoria.html">Consultoria</a><a href="experiencia.html">Experiência Privada</a><a href="contactos.html">Contactos</a>';
  document.body.append(g); h.querySelector('.hamb').onclick=()=>g.classList.add('aberta'); g.querySelector('.fechar').onclick=()=>g.classList.remove('aberta');
  const f=document.querySelector('footer[data-auto]');
  if(f) f.innerHTML=`<div class="wrap"><div class="rod">
    <div>${logo}<p style="margin-top:18px;max-width:320px">FLORESCER — Elegância com identidade, excelência com propósito.</p></div>
    <div><h4>Florescer</h4><ul><li><a href="marca.html">A Marca</a></li><li><a href="loja.html">Loja</a></li><li><a href="consultoria.html">Consultoria</a></li><li><a href="experiencia.html">Experiência Privada</a></li></ul></div>
    <div><h4>Informação</h4><ul><li>Envios</li><li>Trocas e devoluções</li><li>Perguntas frequentes</li><li>Privacidade</li><li>Termos e condições</li></ul></div>
    <div><h4>Contactos</h4><ul><li><a href="contactos.html">WhatsApp</a></li><li><a href="contactos.html">Formulário</a></li><li>Instagram</li><li>Facebook</li></ul></div></div>
    <div class="fim"><span>© 2026 Florescer · Todos os direitos reservados</span><span>Pré-visualização criada por Adiell Digital Services</span></div></div>`;
  const d=document.createElement('div'); d.className='demo'; d.innerHTML='<b>Pré-visualização</b> · versão Deisy · Adiell Digital Services'; document.body.append(d);
  const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('vis');io.unobserve(x.target)}}),{threshold:.12});
  document.querySelectorAll('.rv').forEach(e=>io.observe(e));
  document.querySelectorAll('[data-lotus]').forEach(e=>e.innerHTML=LOTUS);
})();
