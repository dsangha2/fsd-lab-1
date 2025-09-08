document.addEventListener('DOMContentLoaded', () => {
  // Insert current year in footer
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  // Read external data
  if (!window.EMPLOYEES || typeof window.EMPLOYEES !== 'object') {
    console.error('EMPLOYEES not found. Did you include data/employees.js before script.js?');
    return;
  }

  // Inject a NEW <section> into <main> with departments and names
  renderDirectory(window.EMPLOYEES);
});

/**
 * @param {Record<string, string[]>} data
 */
function renderDirectory(data) {
  const main = document.getElementById('main-content');
  if (!main) return;

  const section = document.createElement('section');
  section.className = 'directory';
  section.setAttribute('aria-label', 'Employee directory by department');

  Object.entries(data).forEach(([dept, people]) => {
    const card = document.createElement('article');
    card.className = 'dept-card';

    const h4 = document.createElement('h4');
    h4.textContent = dept;
    card.appendChild(h4);

    const box = document.createElement('div');
    box.className = 'dept-box';

    const ul = document.createElement('ul');
    people.forEach(name => {
      const li = document.createElement('li');
      li.textContent = name;
      ul.appendChild(li);
    });
    card.appendChild(ul);

    section.appendChild(card);
  });

  main.appendChild(section);
}