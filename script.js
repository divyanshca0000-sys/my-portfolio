document.documentElement.classList.add('js-ready');

const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 8);
}, { passive: true });

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  siteNav.classList.toggle('open', !isOpen);
});

siteNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    siteNav.classList.remove('open');
  });
});

if ('IntersectionObserver' in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((item) => revealObserver.observe(item));
} else {
  document.querySelectorAll('.reveal').forEach((item) => item.classList.add('is-visible'));
}

const roles = ['developer', 'designer', 'learner', 'problem solver'];
const roleText = document.querySelector('#role-text');
let roleIndex = 0;
if (!prefersReducedMotion) {
  window.setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleText.animate([{ opacity: 0, transform: 'translateY(5px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 260, easing: 'ease-out' });
    roleText.textContent = roles[roleIndex];
  }, 2400);
}

document.querySelector('#year').textContent = new Date().getFullYear();

const terminal = document.querySelector('#terminal-output');
const terminalInput = document.querySelector('#terminal-input');
const terminalForm = document.querySelector('#terminal-form');
const commands = {
  help: '<strong>Available commands</strong><br>about · a little about Divyansh<br>skills · what I’m exploring<br>projects · the project section<br>contact · add real contact details before publishing<br>clear · clear this terminal',
  about: 'I’m a student exploring programming, design, and practical problem-solving. I learn by building and improving one step at a time.',
  skills: 'Currently exploring Java, JavaScript, Python, HTML, CSS, Bootstrap, OOP, DSA fundamentals, Git, and GitHub.',
  projects: 'Three project slots are ready. Replace each clearly marked placeholder with a real project, your contribution, and working links.',
  contact: 'Email, GitHub, LinkedIn, and optional Instagram details are placeholders. Add only the contact details you want to make public.',
  whoami: 'Divyansh — student, aspiring developer, designer, and lifelong learner.'
};

function addTerminalLine(command, response) {
  const commandLine = document.createElement('p');
  commandLine.className = 'terminal-line';
  commandLine.textContent = `❯ ${command}`;
  terminal.append(commandLine);
  if (response) {
    const responseLine = document.createElement('p');
    responseLine.className = 'terminal-response';
    responseLine.innerHTML = response;
    terminal.append(responseLine);
  }
  terminal.scrollTop = terminal.scrollHeight;
}

function runCommand(rawCommand) {
  const command = rawCommand.trim().toLowerCase();
  if (!command) return;
  if (command === 'clear') {
    terminal.replaceChildren();
    return;
  }
  const response = commands[command] || 'I don’t know that command yet. Try <code>help</code>.';
  addTerminalLine(command, response);
}

terminalForm.addEventListener('submit', (event) => {
  event.preventDefault();
  runCommand(terminalInput.value);
  terminalInput.value = '';
});

document.querySelectorAll('[data-command]').forEach((button) => {
  button.addEventListener('click', () => {
    runCommand(button.dataset.command);
    terminalInput.focus();
  });
});

document.querySelector('.terminal-clear').addEventListener('click', () => {
  terminal.replaceChildren();
  terminalInput.focus();
});
