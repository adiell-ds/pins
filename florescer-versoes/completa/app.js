/* Florescer · comum a todas as páginas: cabeçalho, transições, revelar, cursor, saco */
(function(){
  const LOTUS='<svg viewBox="0 0 60 40"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M30 4c6 7 6 20 0 30-6-10-6-23 0-30z"/><path d="M30 34c-3-9-10-17-19-20 0 11 8 19 19 20z"/><path d="M30 34c3-9 10-17 19-20 0 11-8 19-19 20z"/><path d="M30 34C23 30 12 28 3 30c6 5 17 7 27 4z"/><path d="M30 34c7-4 18-6 27-4-6 5-17 7-27 4z"/></g></svg>';
  const pag=document.body.dataset.pag||'';
  const L=(h,n,t)=>`<a href="${h}" class="${pag===n?'ativo':''}">${t}</a>`;
  const cab=document.createElement('header'); cab.className='topo';
  cab.innerHTML=`<div class="wrap cab">
    <nav class="menu">${L('marca.html','marca','A Marca')}${L('colecoes.html','colecoes','Coleções')}${L('consultoria.html','consultoria','Consultoria')}${L('experiencia.html','experiencia','Experiência Privada')}</nav>
    <svg class="hamb" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 8h18M3 16h18"/></svg>
    <a class="marca" href="index.html"><span class="lotus">${LOTUS}</span><b>FLORESCER</b><small>Moda · Identidade · Imagem</small></a>
    <div class="icones"><a class="marcar" href="experiencia.html#marcar">Marcar</a>
      <svg class="lupa" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <a class="saco" href="colecoes.html"><svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><i>0</i></a></div></div>`;
  document.body.prepend(cab);
  const g=document.createElement('div'); g.className='gaveta';
  g.innerHTML=`<button class="fechar">×</button><a href="index.html">Início</a><a href="marca.html">A <em>Marca</em></a><a href="colecoes.html"><em>Coleções</em></a><a href="consultoria.html">Consultoria</a><a href="experiencia.html">Experiência <em>Privada</em></a><a href="contactos.html">Contactos</a>`;
  document.body.append(g);
  cab.querySelector('.hamb').onclick=()=>g.classList.add('aberta'); g.querySelector('.fechar').onclick=()=>g.classList.remove('aberta');
  const lotusEl=cab.querySelector('.marca .lotus svg'); lotusEl.style.width='32px'; lotusEl.style.height='21px';
  const sol=()=>cab.classList.toggle('solido',scrollY>40||document.body.dataset.solido==='1'); addEventListener('scroll',sol,{passive:true}); sol();

  // saco
  const badge=cab.querySelector('.saco i'); let n=+(sessionStorage.getItem('saco')||0);
  const pinta=()=>{badge.textContent=n;badge.classList.toggle('on',n>0)}; pinta();
  window.addSaco=()=>{n++;try{sessionStorage.setItem('saco',n)}catch(e){};pinta();badge.animate([{transform:'scale(1.8)'},{transform:'scale(1)'}],{duration:500})};

  // cortina de transição
  const c=document.createElement('div'); c.className='cortina'; c.innerHTML=LOTUS; document.body.append(c);
  requestAnimationFrame(()=>setTimeout(()=>c.classList.add('sai'),350));
  document.addEventListener('click',e=>{const a=e.target.closest('a[href]'); if(!a)return; const h=a.getAttribute('href');
    if(!h||h.startsWith('#')||h.startsWith('http')||h.startsWith('mailto')||a.target)return;
    if(h.split('#')[0]===location.pathname.split('/').pop()&&h.includes('#'))return;
    e.preventDefault(); c.classList.remove('sai'); c.classList.add('entra'); void c.offsetWidth; c.classList.remove('entra'); c.classList.add('cobre');
    setTimeout(()=>location.href=h,800)});
  addEventListener('pageshow',e=>{if(e.persisted){c.classList.remove('cobre');c.classList.add('sai')}});

  // revelar
  const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('vis');io.unobserve(x.target)}}),{threshold:.15});
  document.querySelectorAll('.rv,.linha-txt').forEach(el=>io.observe(el));

  // cursor

  // aviso demo
  const d=document.createElement('div'); d.className='demo'; d.innerHTML='<b>Pré-visualização</b> · Florescer · Adiell Digital Services'; document.body.append(d);

  // rodapé
  const f=document.querySelector('footer[data-auto]'); if(f){f.innerHTML=`<div class="gigante">Florescer</div><div class="wrap"><div class="rod">
    <div><a class="marca" href="index.html"><span class="lotus">${LOTUS}</span><b>FLORESCER</b><small>Moda · Identidade · Imagem</small></a><p style="margin-top:18px;max-width:320px">A sua imagem é a sua assinatura. Moda feminina, curadoria especializada e consultoria de imagem premium.</p></div>
    <div><h4>Florescer</h4><ul><li><a href="marca.html">A Marca</a></li><li><a href="colecoes.html">Coleções</a></li><li><a href="consultoria.html">Consultoria</a></li><li><a href="experiencia.html">Experiência Privada</a></li></ul></div>
    <div><h4>Ajuda</h4><ul><li>Envios e prazos</li><li>Trocas e devoluções</li><li>Guia de tamanhos</li><li>Perguntas frequentes</li></ul></div>
    <div><h4>Contactos</h4><ul><li><a href="contactos.html">WhatsApp</a></li><li>Instagram</li><li><a href="contactos.html">Formulário</a></li><li><a href="experiencia.html#marcar">Marcações</a></li></ul></div></div>
    <div class="fim"><span>© 2026 Florescer · Todos os direitos reservados</span><span>Pré-visualização criada por Adiell Digital Services</span></div></div>`;
    f.querySelectorAll('.lotus svg').forEach(s=>{s.style.width='32px';s.style.height='21px'})}
  window.LOTUS=LOTUS;
})();
