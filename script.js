// ----- Pages -----
const pages = Array.from(document.querySelectorAll('.page'));
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const dotsBox = document.getElementById('dots');
const burst   = document.getElementById('burst');
let current = 0;
let busy = false;

// Points de progression
pages.forEach(() => {
  const d = document.createElement('span');
  d.className = 'dot';
  dotsBox.appendChild(d);
});

function updateControls() {
  dotsBox.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('on', i === current));
  btnPrev.classList.toggle('invisible', current === 0);
  const last = current === pages.length - 1;
  btnNext.textContent = current === 0 ? 'Ouvrir ❤' : last ? 'Revoir depuis le début ↺' : 'Suivant ❤';
}

// ----- Pluie de cœurs -----
function heartsBurst(count = 36) {
  const symbols = ['❤', '💗', '💖', '💕', '♥'];
  for (let i = 0; i < count; i++) {
    const h = document.createElement('span');
    h.className = 'heart-fly';
    h.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    h.style.left = Math.random() * 100 + 'vw';
    h.style.fontSize = 18 + Math.random() * 40 + 'px';
    h.style.animationDuration = 1.1 + Math.random() * 0.9 + 's';
    h.style.animationDelay = Math.random() * 0.35 + 's';
    h.style.setProperty('--rot', (Math.random() * 60 - 30) + 'deg');
    burst.appendChild(h);
    setTimeout(() => h.remove(), 2600);
  }
}

// ----- Changement de page -----
function goTo(n) {
  if (busy || n === current || n < 0 || n >= pages.length) return;
  busy = true;
  heartsBurst(n === pages.length - 1 ? 60 : 36);

  pages[current].classList.add('leaving');
  setTimeout(() => {
    pages[current].classList.remove('active', 'leaving');
    current = n;
    pages[current].classList.add('active');
    const card = pages[current].querySelector('.letter-card');
    if (card) card.scrollTop = 0;
    updateControls();
  }, 450);

  setTimeout(() => { busy = false; }, 900);
}

btnNext.addEventListener('click', () => {
  // Sur la couverture, on passe d'abord par la barrière (une seule fois)
  if (current === 0 && !unlocked) { openGate(); return; }
  goTo(current === pages.length - 1 ? 0 : current + 1);
});
btnPrev.addEventListener('click', () => goTo(current - 1));


// ----- Barrière : mot de passe + questions -----
// ⚠️ CHANGE ICI : la date de votre mise en couple, au format JJMMAAAA (sans slash)
const MOT_DE_PASSE = '08122025';

const gate = document.getElementById('gate');
const gateInput = document.getElementById('gate-input');
const gateError = document.getElementById('gate-error');
const gateBox = document.querySelector('.gate-box');
let unlocked = false;

function showStep(name) {
  gate.querySelectorAll('.gate-step').forEach(st => { st.hidden = st.dataset.step !== name; });
}

function openGate() {
  showStep('password');
  gateInput.value = '';
  gateError.textContent = '';
  gate.hidden = false;
  gateInput.focus();
}

// Met les / tout seul pendant qu'elle tape : 14/02/2025
gateInput.addEventListener('input', () => {
  const d = gateInput.value.replace(/\D/g, '').slice(0, 8);
  let out = d;
  if (d.length > 4) out = d.slice(0, 2) + '/' + d.slice(2, 4) + '/' + d.slice(4);
  else if (d.length > 2) out = d.slice(0, 2) + '/' + d.slice(2);
  gateInput.value = out;
});

function checkPassword() {
  const saisie = gateInput.value.replace(/\D/g, '');
  if (saisie === MOT_DE_PASSE) {
    gateError.textContent = '';
    showStep('continue');
  } else {
    gateError.textContent = 'Ce n’est pas ça… réessaie 💔';
    gateBox.classList.remove('shake');
    void gateBox.offsetWidth; // relance l'animation
    gateBox.classList.add('shake');
  }
}

document.getElementById('gate-ok').addEventListener('click', checkPassword);
gateInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') checkPassword(); });

// "Veux-tu continuer ?" -> seule réponse possible : Non
document.getElementById('btn-non-1').addEventListener('click', () => showStep('sure'));

// "Tu es sûre ?" -> Oui ou Non, ça donne la même chose
gate.querySelectorAll('.gate-choice').forEach(b => {
  b.addEventListener('click', () => showStep('nochoice'));
});

// "Tu n'avais pas le choix, azy lis" -> on ouvre la lettre
document.getElementById('gate-read').addEventListener('click', () => {
  unlocked = true;
  gate.hidden = true;
  goTo(1);
});

// Clavier
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') btnNext.click();
  if (e.key === 'ArrowLeft') btnPrev.click();
});

// ----- Cœurs de fond -----
const bg = document.querySelector('.bg-hearts');
for (let i = 0; i < 18; i++) {
  const s = document.createElement('span');
  s.textContent = '❤';
  s.style.left = Math.random() * 100 + 'vw';
  s.style.fontSize = 12 + Math.random() * 26 + 'px';
  s.style.animationDuration = 9 + Math.random() * 10 + 's';
  s.style.animationDelay = -Math.random() * 15 + 's';
  bg.appendChild(s);
}

updateControls();