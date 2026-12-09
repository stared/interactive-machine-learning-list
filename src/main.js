particlesJS.load('particles-js', 'src/particlesjs-config.json');

const catalog = document.querySelector('.catalog');
const cardTemplate = document.querySelector('#website-card');
const filterBar = document.querySelector('#filters');
const selection = document.querySelector('#selection');
const selectionStatus = selection.querySelector('[role="status"]');
const clearButton = selection.querySelector('button');

function makeTagButton(tag) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'tag';
  button.dataset.tag = tag;
  button.textContent = tag;
  return button;
}

function makeCard(website, tags) {
  const card = cardTemplate.content.firstElementChild.cloneNode(true);
  const title = card.querySelector('h2 a');
  title.textContent = website.name;
  title.href = website.url;

  const preview = card.querySelector('.card-preview');
  if (website.img) {
    preview.style.backgroundImage = 'url(' + JSON.stringify(website.img) + ')';
  }
  const authors = website.authors.slice(0, 3).join(', ');
  preview.querySelector('p').textContent = 'by ' + authors + (website.authors.length >= 3 ? ' et al.' : '');

  const buttons = tags.map(makeTagButton);
  preview.querySelector('.tags').append(...buttons);

  const details = card.querySelector('.card-details');
  details.hidden = !(website.desc || website.repo || website.writeup);
  const description = details.querySelector('p');
  description.textContent = website.desc || '';
  description.hidden = !website.desc;
  const source = details.querySelector('.source');
  source.hidden = !website.repo;
  if (website.repo) source.href = website.repo;
  const writeup = details.querySelector('.writeup');
  writeup.hidden = !website.writeup;
  if (website.writeup) writeup.href = website.writeup;

  return { card, tags, buttons };
}

async function loadCatalog() {
  const response = await fetch('websites.yaml');
  if (!response.ok) throw new Error('Catalog request failed with status ' + response.status);
  const websites = jsyaml.load(await response.text());
  const selected = new Set();
  const cards = websites.map(website => {
    const tags = [...new Set([...(website.tags || []), ...(website.uses || []), website.license].filter(Boolean))];
    return makeCard(website, tags);
  });
  const allTags = [...new Set(cards.flatMap(({ tags }) => tags))]
    .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }));
  const filters = allTags.map(tag => {
    const button = makeTagButton(tag);
    const count = document.createElement('small');
    button.append(' ', count);
    return { tag, button, count };
  });

  function updateFilters() {
    const counts = new Map();
    for (const { card, tags, buttons } of cards) {
      card.hidden = ![...selected].every(tag => tags.includes(tag));
      for (const button of buttons) {
        const tag = button.dataset.tag;
        button.setAttribute('aria-pressed', selected.has(tag));
        if (!card.hidden) counts.set(tag, (counts.get(tag) || 0) + 1);
      }
    }
    for (const { tag, button, count } of filters) {
      const total = counts.get(tag) || 0;
      count.textContent = total;
      button.hidden = total === 0;
      button.setAttribute('aria-pressed', selected.has(tag));
    }
    selection.hidden = selected.size === 0;
    selectionStatus.textContent = selected.size === 1 ? '1 filter selected' : selected.size + ' filters selected';
  }

  document.querySelector('#app').addEventListener('click', event => {
    const button = event.target.closest('button[data-tag]');
    if (!button) return;
    const tag = button.dataset.tag;
    if (selected.has(tag)) selected.delete(tag);
    else selected.add(tag);
    updateFilters();
  });
  clearButton.addEventListener('click', () => {
    selected.clear();
    updateFilters();
    filterBar.querySelector('button')?.focus();
  });

  catalog.append(...cards.map(({ card }) => card));
  filterBar.append(...filters.map(({ button }) => button));
  updateFilters();
}

loadCatalog().catch(error => {
  document.querySelector('#catalog-error').hidden = false;
  console.error(error);
});
