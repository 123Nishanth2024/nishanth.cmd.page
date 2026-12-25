(() => {
  'use strict';
  const terminal = document.getElementById('terminal');
  const log = terminal.querySelector('.terminal-log');
  const input = document.getElementById('command');
  const commands = ['about','skills','interests','help','clear','exit','whoami','hello'];
  const history = [];
  const finePointer = matchMedia('(hover:hover) and (pointer:fine)');
  let historyIndex = 0;
  let draft = '';

  function open() {
    if (terminal.open) return;
    terminal.showModal();
    if (finePointer.matches) input.focus({preventScroll:true});
  }
  document.querySelectorAll('[data-terminal]').forEach(button => button.addEventListener('click',open));
  terminal.querySelector('.close-terminal').addEventListener('click', () => terminal.close());
  terminal.addEventListener('click', event => {
    if (event.target === terminal) terminal.close();
  });
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (terminal.open) terminal.close();
      else open();
    }
  });
  const textOf = selector => [...document.querySelectorAll(selector)].map(el => el.textContent.trim());
  function line(content, className = '') {
    const p = document.createElement('p');
    p.className = className;
    p.textContent = content;
    log.append(p);
    return p;
  }
  function item(title, content) {
    const label = document.createElement('b');
    label.textContent = title + '  ';
    line(content).prepend(label);
  }
  function link(section) {
    const a = document.createElement('a');
    a.href = '#' + section;
    a.textContent = 'View ' + section + ' ↗';
    a.addEventListener('click', () => terminal.close());
    log.append(a);
  }
  function run(raw) {
    const value = raw.trim();
    if (!value) { input.focus(); return; }
    const command = value.toLowerCase();
    input.value = '';
    draft = '';
    if (value !== history.at(-1)) history.push(value);
    if (history.length > 50) history.shift();
    historyIndex = history.length;
    if (command === 'exit' || command === 'close') { terminal.close(); return; }
    if (command === 'clear') log.replaceChildren();
    else {
      line('~ $ ' + value, 'entered');
      switch(command) {
        case 'about':
          textOf('.bio p').forEach(p => line(p));
          link('about');
          break;
        case 'skills':
          document.querySelectorAll('.skill-list details').forEach(group => {
            const tags = Array.from(group.querySelectorAll('li'), li => li.textContent);
            item(group.querySelector('h3').textContent + ':', tags.join(' · '));
          });
          link('skills');
          break;
        case 'interests':
          textOf('.topics button').forEach((topic,i) => item('0'+(i+1), topic));
          link('interests');
          break;
        case 'help':
          item('about', 'A little about me');
          item('skills', 'My languages, tools, and skills');
          item('interests', 'What I like to explore');
          item('whoami', 'My name and introduction');
          item('clear', 'Clear this screen');
          item('exit', 'Close the terminal');
          line('↑ ↓ history · Tab complete · Ctrl/⌘ + K toggle', 'muted');
          break;
        case 'whoami':
          line('Nishanth Elango Rajan');
          line(document.querySelector('.roles').textContent.trim());
          break;
        case 'hi': case 'hello':
          line('Hello back! Try “whoami” to get to know me.');
          break;
        default:
          line('Unknown command. Type “help” to see what’s available.', 'muted');
      }
    }
    while (log.childElementCount > 160) log.firstElementChild.remove();
    log.scrollTop = log.scrollHeight;
    if (finePointer.matches) input.focus({preventScroll:true});
  }
  terminal.querySelector('form').addEventListener('submit', e => {
    e.preventDefault();
    run(input.value);
  });
  terminal.querySelectorAll('[data-cmd]').forEach(button => {
    button.addEventListener('click', () => run(button.dataset.cmd));
  });
  input.addEventListener('keydown', event => {
    if (event.isComposing) return;
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyIndex === history.length) draft = input.value;
      historyIndex = Math.min(history.length, Math.max(0,
        historyIndex + (event.key === 'ArrowUp' ? -1 : 1)));
      input.value = history[historyIndex] ?? draft;
    }
    if (event.key === 'Tab' && input.value && !event.shiftKey) {
      const prefix = input.value.trim().toLowerCase();
      const matches = commands.filter(c => c.startsWith(prefix));
      if (matches.length === 1 && matches[0] !== input.value) {
        event.preventDefault();
        input.value = matches[0];
      }
    }
  });
})();
