/* RR Explorer's informational preview. All data is static and fictional.
 * No fetch, sockets, uploads, credential input, file APIs, cookies or persistent storage.
 */
(() => {
  "use strict";
  const tabs = [...document.querySelectorAll('[role="tab"][data-screen]')];
  const screens = [...document.querySelectorAll('[role="tabpanel"].tour-screen')];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  function activate(name, focus = false) {
    const tab = tabs.find(item => item.dataset.screen === name);
    if (!tab) return;
    tabs.forEach(item => {
      const active = item === tab;
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
    });
    screens.forEach(screen => { screen.hidden = screen.id !== tab.getAttribute('aria-controls'); });
    if (focus) {
      tab.focus({preventScroll:true});
      tab.scrollIntoView({behavior:'instant',block:'nearest',inline:'nearest'});
    }
  }
  tabs.forEach(tab => {
    tab.addEventListener('click', () => activate(tab.dataset.screen));
    tab.addEventListener('keydown', event => {
      const i = tabs.indexOf(tab);
      let next;
      if (event.key === 'ArrowRight') next = (i+1)%tabs.length;
      if (event.key === 'ArrowLeft') next = (i-1+tabs.length)%tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length-1;
      if (next !== undefined) { event.preventDefault(); activate(tabs[next].dataset.screen,true); }
    });
  });
  document.querySelectorAll('[data-jump]').forEach(button => button.addEventListener('click', () => activate(button.dataset.jump,true)));
  activate('home');

  const workspace = document.querySelector('#workspace-demo');
  const grid = document.querySelector('#demo-grid');
  const switcher = workspace.querySelector('.pane-switch');
  const summary = document.querySelector('#selection-summary');
  const status = document.querySelector('#demo-operation');
  const properties = document.querySelector('#demo-properties');
  const propertiesContent = document.querySelector('#property-content');
  const confirmBox = document.querySelector('#demo-confirm');
  const confirmHeading = document.querySelector('#confirm-heading');
  const destination = document.querySelector('#demo-destination');
  const fileInputs = [...workspace.querySelectorAll('input[data-file]')];
  const operations = [...workspace.querySelectorAll('[data-operation]')];
  const transferred = new Set();
  const compactLayout = matchMedia('(max-width: 600px)');
  let layoutChosen = false;
  let pending = null;
  const selected = () => fileInputs.filter(input => input.checked && !input.disabled);
  const number = new Intl.NumberFormat('en-US');
  const human = bytes => bytes >= 1e9 ? (bytes/1e9).toFixed(2)+' GB' : (bytes/1e6).toFixed(1)+' MB';

  function closePrompts() {
    pending = null;
    confirmBox.hidden = true;
    properties.hidden = true;
  }
  function refresh() {
    const count = selected().length;
    summary.textContent = count + ' selected · OneDrive → Device';
    operations.forEach(button => { button.disabled = count === 0; });
  }
  function pressGroup(selector, match) {
    workspace.querySelectorAll(selector).forEach(button => button.setAttribute('aria-pressed',String(match(button))));
  }
  function setLayout(layout) {
    grid.dataset.layout = layout;
    switcher.hidden = layout !== 'tabs';
    pressGroup('button[data-layout]', item => item.dataset.layout === layout);
  }
  function defaultLayout() { return compactLayout.matches ? 'tabs' : 'side'; }
  workspace.querySelectorAll('button[data-layout]').forEach(button => {
    button.addEventListener('click', () => {
      layoutChosen = true;
      setLayout(button.dataset.layout);
    });
  });
  setLayout(defaultLayout());
  compactLayout.addEventListener('change', () => {
    if (!layoutChosen) setLayout(defaultLayout());
  });
  workspace.querySelectorAll('button[data-pane]').forEach(button => button.addEventListener('click', () => {
    grid.dataset.pane = button.dataset.pane;
    pressGroup('button[data-pane]', item => item === button);
  }));
  fileInputs.forEach(input => input.addEventListener('change', () => {
    closePrompts();
    status.textContent = 'Selection updated.';
    refresh();
  }));
  function displayProperties() {
    const files = selected();
    if (!files.length) return;
    closePrompts();
    const bytes = files.reduce((sum,file) => sum+Number(file.dataset.size),0);
    const lines = [
      files.length === 1 ? files[0].dataset.file : files.length+' selected files',
      'Location: OneDrive / Demo',
      'Known size: '+human(bytes)+' · '+number.format(bytes)+' bytes',
      'Modified: Dec 28, 2026 (fictional sample)',
      'Checksum: not supplied in this demo'
    ];
    propertiesContent.replaceChildren();
    lines.forEach(line => {
      const p = document.createElement('p');
      p.textContent = line;
      propertiesContent.append(p);
    });
    properties.hidden = false;
    status.textContent = 'Properties preview · No download.';
  }
  operations.forEach(button => button.addEventListener('click', () => {
    if (!selected().length) return;
    if (button.dataset.operation === 'properties') { displayProperties(); return; }
    closePrompts();
    pending = {kind:button.dataset.operation,files:selected()};
    confirmHeading.textContent = (pending.kind==='copy'?'Copy':'Move')+' '+pending.files.length+' sample item(s)';
    confirmBox.hidden = false;
    status.textContent = 'Awaiting demo confirmation.';
  }));
  function appendSample(file) {
    const row = document.createElement('div'); row.className='file-row';
    const icon = document.createElement('i'); icon.className='file-icon'; icon.setAttribute('aria-hidden','true');
    const text = document.createElement('div'); text.append(document.createTextNode(file.dataset.file));
    const size = document.createElement('small'); size.textContent=human(Number(file.dataset.size)); text.append(size);
    row.append(icon,text); destination.append(row);
  }
  workspace.querySelector('[data-confirm]').addEventListener('click', () => {
    if (!pending) return;
    const {kind, files} = pending;
    let completed=0, skipped=0;
    files.forEach(file => {
      const name=file.dataset.file;
      if (transferred.has(name)) { skipped++; file.checked=false; return; }
      transferred.add(name); appendSample(file); completed++;
      file.checked=false;
      if (kind==='move') { file.disabled=true; file.closest('label').hidden=true; }
    });
    closePrompts(); refresh();
    status.textContent = 'Demo: '+completed+' '+(kind==='copy'?'copied':'moved')+(skipped?' · '+skipped+' skipped (name already exists)':'')+'. No real files were changed.';
    if (grid.dataset.layout==='tabs') {
      grid.dataset.pane='device';
      pressGroup('button[data-pane]',item=>item.dataset.pane==='device');
    }
  });
  workspace.querySelector('[data-cancel]').addEventListener('click', () => { closePrompts(); status.textContent='Demo transfer cancelled.'; });
  workspace.querySelector('[data-close-properties]').addEventListener('click', () => { properties.hidden=true; });
  workspace.querySelector('[data-reset]').addEventListener('click', () => {
    closePrompts(); transferred.clear(); destination.replaceChildren();
    fileInputs.forEach((input,i) => { input.disabled=false;input.checked=(i===0); input.closest('label').hidden=false; });
    layoutChosen=false;
    grid.dataset.pane='cloud';
    setLayout(defaultLayout());
    pressGroup('button[data-pane]',item=>item.dataset.pane==='cloud');
    status.textContent='Demo reset.';refresh();
  });
  refresh();

  const appearance = document.querySelector('#appearance-preview');
  const colors={rr:['#ff554d','#070709'],dark:['#ff554d','#19191d'],sapphire:['#78abff','#070709'],emerald:['#60dec1','#070709'],violet:['#bb9aff','#070709']};
  document.querySelectorAll('[data-theme]').forEach(button => button.addEventListener('click', () => {
    const palette=colors[button.dataset.theme];
    if (!palette) return;
    appearance.style.setProperty('--app-accent',palette[0]);appearance.style.setProperty('--app-background',palette[1]);
    document.querySelectorAll('[data-theme]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  }));
  let motion='fluid', animation;
  const motionCard=document.querySelector('#motion-card');
  const speed=document.querySelector('#motion-speed');
  const speedOutput=document.querySelector('#motion-speed-output');
  document.querySelectorAll('[data-motion]').forEach(button=>button.addEventListener('click',()=>{
    motion=button.dataset.motion;
    document.querySelectorAll('[data-motion]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  }));
  speed.addEventListener('input',()=>{speedOutput.textContent=Number(speed.value)+'×';});
  document.querySelector('[data-replay]').addEventListener('click',()=>{
    if(animation) animation.cancel();
    if(motion==='off'||reduceMotion.matches||typeof motionCard.animate!=='function') return;
    const frames={
      fluid:[{transform:'translateY(18px) scale(.93)',opacity:0},{transform:'translateY(0) scale(1)',opacity:1}],
      drift:[{transform:'translateX(-55px) rotate(-6deg)',opacity:0},{transform:'translateX(0) rotate(0)',opacity:1}],
      flip:[{transform:'rotateY(-85deg)',opacity:0},{transform:'rotateY(0)',opacity:1}]
    };
    animation=motionCard.animate(frames[motion],{duration:650/Number(speed.value),easing:'cubic-bezier(.17,.75,.23,1)',fill:'none'});
  });
})();
