// Minimal JS: drag/drop, save outfit to gallery, basic filters, localStorage persistence
const closet = document.getElementById('closet');
const slots = document.querySelectorAll('.slot');
const gallery = document.getElementById('gallery');
const newBtn = document.getElementById('new-outfit-btn');
const saveBtn = document.getElementById('save-outfit-btn');

let dragSrc = null;

closet.querySelectorAll('.item').forEach(it=>{
  it.addEventListener('dragstart', e => {
    dragSrc = it;
    e.dataTransfer.setData('text/plain', it.dataset.type);
  });
});

slots.forEach(slot=>{
  slot.addEventListener('dragover', e => { e.preventDefault(); slot.classList.add('dragover');});
  slot.addEventListener('dragleave', ()=> slot.classList.remove('dragover'));
  slot.addEventListener('drop', e => {
    e.preventDefault(); slot.classList.remove('dragover');
    if(!dragSrc) return;
    // accept matching types (or allow any)
    const type = dragSrc.dataset.type;
    // place a cloned image into slot
    slot.innerHTML = '';
    const img = dragSrc.querySelector('img').cloneNode();
    slot.appendChild(img);
    slot.dataset.filled = type;
  });
});

newBtn.addEventListener('click', ()=> {
  slots.forEach(s => { s.innerHTML=''; delete s.dataset.filled; });
});

saveBtn.addEventListener('click', ()=> {
  // compose a small look card: grab first image src from each slot and combine into one thumbnail area
  const imgs = Array.from(slots).map(s => s.querySelector('img') ? s.querySelector('img').src : '');
  const card = document.createElement('div');
  card.className = 'look-card';
  // Simple collage: show top non-empty image
  const imgElem = document.createElement('img');
  imgElem.src = imgs.find(Boolean) || '';
  imgElem.alt = 'Saved look';
  card.appendChild(imgElem);
  gallery.prepend(card);
  saveGallery();
});

// filters (simple show/hide by type in closet)
document.getElementById('show-tops').addEventListener('change', e=> toggleType('top', e.target.checked));
document.getElementById('show-bottoms').addEventListener('change', e=> toggleType('bottom', e.target.checked));
document.getElementById('show-shoes').addEventListener('change', e=> toggleType('shoes', e.target.checked));

function toggleType(type, show){
  closet.querySelectorAll(`.item[data-type="${type}"]`).forEach(el => el.style.display = show ? '' : 'none');
}

// persistence
function saveGallery(){ localStorage.setItem('lookbook_gallery', gallery.innerHTML); }
function loadGallery(){ const html = localStorage.getItem('lookbook_gallery'); if(html) gallery.innerHTML = html; }
loadGallery();
