const inventory = [
  { category: 'milk', label: 'Молоко', volume: '1 л', names: ['Молоко 2,5%', 'Молоко 3,2%', 'Молоко 3,5%', 'Молоко для капучино'] },
  { category: 'cream', label: 'Сливки', volume: '1 л', names: ['Сливки 10%', 'Сливки 20%', 'Сливки 30%', 'Сливки 33%'] },
  { category: 'syrup', label: 'Сироп', volume: '0,7 л', names: ['Сироп «Ваниль»', 'Сироп «Карамель»', 'Сироп «Лесной орех»', 'Сироп «Шоколад»'] },
];

const products = document.querySelector('#products');
const form = document.querySelector('#request');
const filters = [...document.querySelectorAll('[data-filter]')];
const catalogStatus = document.querySelector('#catalog-status');
const status = document.querySelector('#form-status');
const privacy = document.querySelector('#privacy');

const cards = inventory.flatMap(({ category, label, volume, names }) => names.map((name) => {
  const card = document.createElement('article');
  card.className = 'product';
  card.dataset.category = category;
  card.innerHTML = '<div class="product-art" aria-hidden="true"><span class="pack"></span></div><div class="product-copy"><h3></h3><p class="muted"></p><div class="product-action"><span>Цена по запросу</span><a class="button outline" href="#request">Заказать</a></div></div>';
  card.querySelector('.pack').textContent = label;
  card.querySelector('h3').textContent = name;
  card.querySelector('.muted').textContent = `Бренд уточняется · ${volume}`;
  const order = card.querySelector('a');
  order.setAttribute('aria-label', `Заказать: ${name}`);
  order.addEventListener('click', (event) => {
    event.preventDefault();
    const message = form.elements.message;
    const previous = message.dataset.productLine;
    const line = `Интересует: ${name}.`;
    const existing = previous && message.value.startsWith(previous)
      ? message.value.slice(previous.length).trimStart()
      : message.value.trim();
    message.value = existing ? `${line}\n${existing}` : line;
    message.dataset.productLine = line;
    form.scrollIntoView({ block: 'start' });
    form.elements.name.focus({ preventScroll: true });
  });
  return card;
}));
products.append(...cards);

for (const button of filters) {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;
    for (const filter of filters) filter.setAttribute('aria-pressed', String(filter === button));
    for (const card of cards) card.hidden = category !== 'all' && card.dataset.category !== category;
    catalogStatus.textContent = `Позиций в выбранной категории: ${cards.filter((card) => !card.hidden).length}`;
  });
}

const phone = form.elements.phone;
function validatePhone() {
  const value = phone.value.trim();
  const digits = value.replace(/\D/g, '');
  const valid = /^\+?[\d\s().-]+$/.test(value) && digits.length >= 10 && digits.length <= 15;
  phone.setCustomValidity(value && !valid ? 'Введите корректный номер телефона.' : '');
}
phone.addEventListener('input', validatePhone);
form.elements.name.addEventListener('input', () => {
  const name = form.elements.name;
  name.setCustomValidity(name.value && !name.value.trim() ? 'Введите имя.' : '');
});
form.addEventListener('input', () => { status.textContent = ''; });
form.addEventListener('submit', (event) => {
  event.preventDefault();
  validatePhone();
  if (!form.reportValidity()) return;
  form.reset();
  delete form.elements.message.dataset.productLine;
  status.textContent = 'Проверка пройдена. В демоверсии заявка не отправляется.';
});
form.querySelector('[type="submit"]').disabled = false;
document.querySelector('#privacy-link').addEventListener('click', () => privacy.showModal());
