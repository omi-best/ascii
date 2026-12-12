// Edit this profile to change what fastfetch prints.
const profile = {
  username: 'omi',
  hostname: 'arch',
  fields: [
    { label: 'OS', value: 'Arch Linux x86_64' },
    { label: 'Kernel', value: 'Linux' },
    { label: 'Uptime', value: '16 years' },
    { label: 'Packages', value: 'bash' },
    { label: 'Shell', value: 'bash' },

    { label: 'Terminal', value: 'ghostty' },
    { label: 'Terminal Font', value: 'Monospace(10pt)' },
    { label: 'Window Manager', value: 'niri (Wayland)' },

    { label: 'GitHub', value: 'omi-best', url: 'https://github.com/omi-best' },
  ],
};

const archLogo = [
  '                   -`',
  '                  .o+`',
  '                 `ooo/',
  '                `+oooo:',
  '               `+oooooo:',
  '               -+oooooo+:',
  '             `/:-:++oooo+:',
  '            `/++++/+++++++:',
  '           `/++++++++++++++:',
  '          `/+++ooooooooooooo/`',
  '         ./ooosssso++osssssso+`',
  '        .oossssso-````/ossssss+`',
  '       -osssssso.      :ssssssso.',
  '      :osssssss/        /osssso+++.',
  '     /ossssssss/        +ssssooo/-',
  '   `/ossssso+/:-        -:/+osssso+-',
  '  `+sso+:-`                 `.-/+oso:',
  ' `++:.                           `-/+/',
  ' .`                                 `/',
].join('\n');



const palette = [
  '#34374b', '#f28b94', '#a6e4a0', '#f1cc91',
  '#81ccff', '#c7b4ff', '#82e0da', '#eeeef8',
];

const output = document.querySelector('#output');
const form = document.querySelector('#shell');
const input = document.querySelector('#command');
const template = document.querySelector('#fetch-template');
const identity = `${profile.username}@${profile.hostname}`;
const history = [];
let historyPosition = 0;
let draft = '';

document.querySelector('#terminal-title').textContent = `${identity}: ~`;
document.querySelector('[data-identity]').textContent = identity;

function renderFetch() {
  const fetch = template.content.cloneNode(true);
  fetch.querySelector('.arch-logo').textContent = archLogo;
  fetch.querySelector('.fetch-title').textContent = identity;
  const fields = fetch.querySelector('.fetch-fields');

  for (const { label, value, url } of profile.fields) {
    const term = document.createElement('dt');
    const detail = document.createElement('dd');
    term.textContent = `${label}:`;
    if (url) {
      const link = document.createElement('a');
      link.href = url;
      link.textContent = value;
      detail.append(link);
    } else {
      detail.textContent = value;
    }
    fields.append(term, detail);
  }

  const colors = fetch.querySelector('.colors');
  for (const color of palette) {
    const swatch = document.createElement('span');
    swatch.style.setProperty('--swatch', color);
    colors.append(swatch);
  }

  return fetch;
}

function printCommand(command) {
  const result = document.createElement('div');
  result.className = 'command-result';

  const line = document.createElement('p');
  line.className = 'command-line';
  const prompt = document.createElement('span');
  prompt.className = 'prompt';
  prompt.textContent = `${identity} ~ $ `;
  line.append(prompt, command);
  result.append(line);
  return result;
}

const commands = new Map([
  ['fastfetch', renderFetch],
  ['help', () => 'Commands: fastfetch, whoami, pwd, clear, help'],
  ['whoami', () => profile.username],
  ['pwd', () => `/home/${profile.username}`],
]);

function run(command, scroll = true) {
  const name = command.toLowerCase();
  if (name === 'clear') {
    output.replaceChildren();
    return;
  }

  const result = printCommand(command);
  const response = commands.get(name)?.() ?? `Command not found: ${command}. Type help for commands.`;
  if (typeof response === 'string') {
    const message = document.createElement('p');
    message.className = 'command-message';
    message.textContent = response;
    result.append(message);
  } else {
    result.append(response);
  }
  output.append(result);

  if (scroll) output.scrollTop = output.scrollHeight;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const command = input.value.trim();
  if (!command) return;

  history.push(command);
  historyPosition = history.length;
  draft = '';
  input.value = '';
  run(command);
});

input.addEventListener('keydown', (event) => {
  if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
  if (history.length === 0) return;
  event.preventDefault();

  if (event.key === 'ArrowUp' && historyPosition === history.length) {
    draft = input.value;
  }

  const direction = event.key === 'ArrowUp' ? -1 : 1;
  historyPosition = Math.max(0, Math.min(history.length, historyPosition + direction));
  input.value = history[historyPosition] ?? draft;
});

run('fastfetch', false);

if (window.matchMedia('(pointer: fine)').matches) {
  input.focus({ preventScroll: true });
}
