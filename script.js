// Deseneaza bujori cu patru straturi de petale, pentru un aspect bogat si voluminos.
const flowers = document.querySelectorAll('.flower');

const petalRings = [
  { name: 'outer', count: 18, orbit: -35, width: 39, height: 78, offset: 0, scale: 1 },
  { name: 'middle', count: 15, orbit: -25, width: 36, height: 68, offset: 12, scale: 0.96 },
  { name: 'inner', count: 12, orbit: -15, width: 30, height: 55, offset: 3, scale: 0.92 },
  { name: 'heart', count: 9, orbit: -7, width: 23, height: 42, offset: 18, scale: 0.88 }
];

flowers.forEach((flower) => {
  petalRings.forEach((ring) => {
    const layer = document.createElement('div');
    layer.className = `petal-layer ${ring.name}`;

    for (let i = 0; i < ring.count; i += 1) {
      const petal = document.createElement('span');
      const angle = (360 / ring.count) * i + ring.offset;
      const slightCurl = (i % 2 === 0 ? -1 : 1) * (2 + (i % 3));
      petal.className = 'petal';
      petal.style.setProperty('--angle', `${angle}deg`);
      petal.style.setProperty('--orbit', `${ring.orbit}px`);
      petal.style.setProperty('--petal-width', `${ring.width + (i % 3 === 0 ? 2 : 0)}px`);
      petal.style.setProperty('--petal-height', `${ring.height + (i % 4 === 0 ? 3 : 0)}px`);
      petal.style.setProperty('--curl', `${slightCurl}deg`);
      petal.style.setProperty('--petal-scale', `${ring.scale}`);
      layer.appendChild(petal);
    }

    flower.appendChild(layer);
  });

  const stamens = document.createElement('div');
  stamens.className = 'flower-stamens';
  for (let i = 0; i < 8; i += 1) {
    const stamen = document.createElement('i');
    stamen.style.setProperty('--stamen-angle', `${i * 45}deg`);
    stamens.appendChild(stamen);
  }

  const center = document.createElement('div');
  center.className = 'flower-center';
  center.setAttribute('aria-hidden', 'true');
  flower.append(stamens, center);
});

// Ecranele cadoului: GIF -> PIN -> scrisoare.
const welcomeScreen = document.getElementById('welcomeScreen');
const pinScreen = document.getElementById('pinScreen');
const giftScreen = document.getElementById('giftScreen');
const continueButton = document.getElementById('continueButton');
const backToWelcomeButton = document.getElementById('backToWelcomeButton');
const pinDots = document.querySelectorAll('.pin-dot');
const pinError = document.getElementById('pinError');
const unlockButton = document.getElementById('unlockButton');
const correctPin = '0909';
let enteredPin = '';

function showScreen(screenToShow) {
  welcomeScreen.hidden = screenToShow !== welcomeScreen;
  pinScreen.hidden = screenToShow !== pinScreen;
  giftScreen.hidden = screenToShow !== giftScreen;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updatePinDisplay() {
  pinDots.forEach((dot, index) => {
    dot.classList.toggle('filled', index < enteredPin.length);
    dot.textContent = index < enteredPin.length ? '♥' : '';
  });
  unlockButton.disabled = enteredPin.length !== 4;
}

function addPinDigit(digit) {
  if (enteredPin.length >= 4) return;
  enteredPin += digit;
  pinError.textContent = '';
  updatePinDisplay();
}

function clearPin() {
  enteredPin = '';
  pinError.textContent = '';
  updatePinDisplay();
}

continueButton.addEventListener('click', () => {
  clearPin();
  showScreen(pinScreen);
});

backToWelcomeButton.addEventListener('click', () => showScreen(welcomeScreen));

document.querySelectorAll('[data-digit]').forEach((button) => {
  button.addEventListener('click', () => addPinDigit(button.dataset.digit));
});

document.getElementById('clearPinButton').addEventListener('click', clearPin);
document.getElementById('backspacePinButton').addEventListener('click', () => {
  enteredPin = enteredPin.slice(0, -1);
  pinError.textContent = '';
  updatePinDisplay();
});

// Biletelul este deschis inca de la intrarea in scena, dupa PIN-ul corect.
const messageButton = document.getElementById('messageButton');
const hiddenMessage = document.getElementById('hiddenMessage');
const buttonText = document.getElementById('buttonText');

function unlockGift() {
  if (enteredPin !== correctPin) {
    pinError.textContent = 'Codul nu este corect. Mai încearcă o dată. ♡';
    const dots = document.getElementById('pinDots');
    dots.classList.remove('pin-shake');
    void dots.offsetWidth;
    dots.classList.add('pin-shake');
    enteredPin = '';
    updatePinDisplay();
    return;
  }

  showScreen(giftScreen);
  giftScreen.classList.remove('gift-revealed');
  void giftScreen.offsetWidth;
  giftScreen.classList.add('gift-revealed');
  hiddenMessage.hidden = false;
  messageButton.setAttribute('aria-expanded', 'true');
  buttonText.textContent = 'Ascunde bilețelul';
  window.setTimeout(() => releasePetals(42), 350);
}

unlockButton.addEventListener('click', unlockGift);

// Permite introducerea codului si de la tastatura calculatorului.
document.addEventListener('keydown', (event) => {
  if (pinScreen.hidden) return;
  if (/^[0-9]$/.test(event.key)) addPinDigit(event.key);
  if (event.key === 'Backspace') {
    enteredPin = enteredPin.slice(0, -1);
    pinError.textContent = '';
    updatePinDisplay();
  }
  if (event.key === 'Enter' && enteredPin.length === 4) unlockGift();
  if (event.key === 'Escape') showScreen(welcomeScreen);
});

messageButton.addEventListener('click', () => {
  const isOpening = hiddenMessage.hidden;
  hiddenMessage.hidden = !isOpening;
  messageButton.setAttribute('aria-expanded', String(isOpening));
  buttonText.textContent = isOpening ? 'Ascunde bilețelul' : 'Deschide bilețelul';

  if (isOpening) {
    releasePetals(18);
    hiddenMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
});

// Petale plutitoare pentru un efect delicat.
function releasePetals(count) {
  const colors = [
    'linear-gradient(145deg, #ffe4e9, #e987a5)',
    'linear-gradient(145deg, #ffe8d9, #ef9b87)',
    'linear-gradient(145deg, #f9d8e6, #cf7093)',
    'linear-gradient(145deg, #fff0d4, #e9b879)'
  ];

  for (let i = 0; i < count; i += 1) {
    const petal = document.createElement('span');
    petal.className = 'falling-petal';
    petal.style.left = `${Math.random() * 100}vw`;
    petal.style.setProperty('--drift', `${Math.random() * 180 - 90}px`);
    petal.style.setProperty('--duration', `${4 + Math.random() * 4}s`);
    petal.style.animationDelay = `${Math.random() * 1.6}s`;
    petal.style.background = colors[Math.floor(Math.random() * colors.length)];
    petal.style.scale = `${0.65 + Math.random() * 0.8}`;
    document.body.appendChild(petal);
    petal.addEventListener('animationend', () => petal.remove(), { once: true });
  }
}

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReducedMotion) {
  window.setTimeout(() => releasePetals(9), 650);
}
