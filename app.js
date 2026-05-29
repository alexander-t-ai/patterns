const TEMPLATES = [
  {
    id: 'checker',
    name: 'Checker',
    controls: [
      { type: 'range', id: 'size', label: 'Grid size', min: 1, max: 20, default: 10 }
    ],
    render(canvas, { size }) {
      const ctx = canvas.getContext('2d');
      const cell = canvas.width / size;
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          ctx.fillStyle = (r + c) % 2 === 0 ? '#000' : '#fff';
          ctx.fillRect(c * cell, r * cell, cell, cell);
        }
      }
    }
  }
];

const selector = document.getElementById('template-selector');
const controlsEl = document.getElementById('controls');
const canvas = document.getElementById('preview');
let activeTemplate = null;

TEMPLATES.forEach(t => {
  const opt = document.createElement('option');
  opt.value = t.id;
  opt.textContent = t.name;
  selector.appendChild(opt);
});

selector.addEventListener('change', () => {
  loadTemplate(TEMPLATES.find(t => t.id === selector.value));
});

function loadTemplate(template) {
  activeTemplate = template;
  controlsEl.innerHTML = '';

  template.controls.forEach(control => {
    const row = document.createElement('div');
    row.className = 'control-row';

    const label = document.createElement('label');
    label.textContent = control.label;
    label.htmlFor = `ctrl-${control.id}`;

    const input = document.createElement('input');
    input.type = control.type;
    input.id = `ctrl-${control.id}`;
    input.min = control.min;
    input.max = control.max;
    input.value = control.default;

    const valueDisplay = document.createElement('span');
    valueDisplay.className = 'value';
    valueDisplay.textContent = control.default;

    input.addEventListener('input', () => {
      valueDisplay.textContent = input.value;
      render();
    });

    row.appendChild(label);
    row.appendChild(input);
    row.appendChild(valueDisplay);
    controlsEl.appendChild(row);
  });

  render();
}

function render() {
  if (!activeTemplate) return;
  const settings = {};
  activeTemplate.controls.forEach(control => {
    const input = document.getElementById(`ctrl-${control.id}`);
    settings[control.id] = Number(input.value);
  });
  activeTemplate.render(canvas, settings);
}

document.getElementById('save').addEventListener('click', () => {
  canvas.toBlob(blob => {
    const url = URL.createObjectURL(blob);
    const a = Object.assign(document.createElement('a'), { href: url, download: 'texture.png' });
    a.click();
    URL.revokeObjectURL(url);
  }, 'image/png');
});

loadTemplate(TEMPLATES[0]);
