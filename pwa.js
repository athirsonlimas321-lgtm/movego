let installPromptEvent=null;
const installButton=document.getElementById('installAppButton');
const installHelp=document.getElementById('installHelp');
const isStandalone=()=>window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true;
function showInstallStatus(){if(isStandalone()){installButton.textContent='Aplicativo instalado ✓';installButton.classList.add('is-installed');installHelp.textContent='O MoveGo já está na sua tela inicial.'}}
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPromptEvent=event;installButton.disabled=false;installButton.textContent='Instalar Aplicativo';installHelp.textContent='Instalação pronta neste dispositivo.'});
window.addEventListener('appinstalled',()=>{installPromptEvent=null;installButton.textContent='Aplicativo instalado ✓';installButton.classList.add('is-installed');installHelp.textContent='O MoveGo foi instalado com sucesso.'});
installButton.addEventListener('click',async()=>{
  if(isStandalone()){showInstallStatus();return}
  if(installPromptEvent){installPromptEvent.prompt();const choice=await installPromptEvent.userChoice;installHelp.textContent=choice.outcome==='accepted'?'Instalação iniciada.':'Você pode instalar depois pelas configurações do navegador.';installPromptEvent=null;return}
  const ua=navigator.userAgent||'',isIOS=/iPad|iPhone|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  if(isIOS){installHelp.textContent='No Safari, toque em Compartilhar e escolha “Adicionar à Tela de Início”.'}
  else{installHelp.textContent='No menu do navegador, escolha “Instalar aplicativo” ou “Adicionar à tela inicial”.'}
});
showInstallStatus();
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js',{scope:'./'}).then(registration=>console.info('MoveGo PWA ativo',registration.scope)).catch(error=>console.warn('Não foi possível registrar o Service Worker.',error)))}
