const color1 = document.getElementById('color1');
const color2 = document.getElementById('color2');
const direction = document.getElementById('direction');
const preview = document.getElementById('preview');
const cssCode = document.getElementById('cssCode');
const code1 = document.getElementById('code1');
const code2 = document.getElementById('code2');
const toast = document.getElementById('toast');

function updateGradient() {
  const c1 = color1.value;
  const c2 = color2.value;
  const dir = direction.value;
  const gradient = `linear-gradient(${dir}, ${c1}, ${c2})`;

  preview.style.background = gradient;
  cssCode.textContent = `background: ${gradient};`;
  code1.textContent = c1;
  code2.textContent = c2;
}

function randomColor() {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

function randomGradient() {
  color1.value = randomColor();
  color2.value = randomColor();
  updateGradient();
}

function reverseGradient() {
  const temp = color1.value;
  color1.value = color2.value;
  color2.value = temp;
  updateGradient();
}

function setPreset(c1, c2) {
  color1.value = c1;
  color2.value = c2;
  updateGradient();
}

function copyCSS() {
  navigator.clipboard.writeText(cssCode.textContent).then(() => {
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
  });
}

color1.addEventListener('input', updateGradient);
color2.addEventListener('input', updateGradient);
direction.addEventListener('change', updateGradient);