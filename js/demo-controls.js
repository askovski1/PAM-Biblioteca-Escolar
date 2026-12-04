(() => {
  const roleButton=document.getElementById('demoRoleToggle');
  roleButton?.addEventListener('click',()=>{
    const admin=document.body.dataset.tipo!=='bibliotecario';
    document.body.dataset.tipo=admin?'bibliotecario':'aluno';
    document.body.dataset.nome=admin?'Bibliotecária (demonstração)':'Estudante de demonstração';
    roleButton.textContent=`Alternar visualização: ${admin?'Aluno':'Bibliotecário'}`;
    state.tab='catalogo';
    load();
  });
  document.addEventListener('submit',event=>{
    if(event.target.matches('.logout-form')){event.preventDefault();location.href='index.html';}
  },true);
  const normalize=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('pt-BR').replace(/\s+/g,' ').trim();
  document.addEventListener('click',event=>{
    const button=event.target.closest('[data-action="read-online"]');
    if(!button)return;
    const card=button.closest('.book-card-rich');
    const modal=button.closest('.book-modal');
    const title=(card?.querySelector('.titulo')?.textContent||modal?.querySelector('.book-modal-top h3')?.textContent||'').trim();
    const match=Object.values(window.PamObras||{}).find(name=>normalize(name)===normalize(title));
    if(!match)return;
    event.preventDefault();
    event.stopImmediatePropagation();
    location.href=`leituras/reader.html?obra=${encodeURIComponent(match)}&ui=20261204-reader-v2`;
  },true);
})();


