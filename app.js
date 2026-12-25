/**
 * Переключатель новогоднего оформления.
 * После праздников поменяйте на false: исчезнут гирлянда, строка о дате
 * приёма заказов до Нового года и глубокий хвойный оттенок.
 */
const NEW_YEAR_MODE = true;
const MAX_PHONE_DISPLAY = '+7 927 476-65-37';
const MAX_CHANNEL_URL = 'https://max.ru/channel_suvenior';
// При наличии личной ссылки профиля магазина (https://max.ru/u/...) вставьте её ниже.
const MAX_DIRECT_CHAT_URL = '';

const PRODUCTS = [
  {
    id: 'tatar-bears',
    category: 'city',
    title: 'Авторские татарские медвежата',
    description: 'Пара в бархатных камзолах с золотой вышивкой и татарскими песнями.',
    price: 2100,
    priceType: 'exact',
    image: 'assets/hero-bears.jpg',
    alt: 'Пара авторских татарских медвежат в изумрудных бархатных нарядах с золотой вышивкой'
  },
  {
    id: 'train-snow',
    category: 'new-year',
    title: 'Музыкальный паровоз со снеговиками',
    description: 'Настольная зимняя композиция со снежной кабиной и подсветкой.',
    price: 6200,
    priceType: 'exact',
    image: 'assets/train-snow.jpg',
    alt: 'Зелёный и красный декоративный паровоз со снеговиками внутри'
  },
  {
    id: 'santa-staff',
    category: 'new-year',
    title: 'Дед Мороз под ёлку с золотым посохом',
    description: 'Фигурка в красной шубе с белым мехом и золотой отделкой.',
    price: 2100,
    priceType: 'exact',
    image: 'assets/santa-staff.jpg',
    alt: 'Фигурка Деда Мороза в красной шубе с золотым посохом'
  },
  {
    id: 'santa-tree',
    category: 'new-year',
    title: 'Новогодняя композиция с Дедом Морозом и ёлкой',
    description: 'Настольный декор с заснеженной елью, ягодами и тёплой гирляндой.',
    price: 1400,
    priceType: 'exact',
    image: 'assets/santa-tree.jpg',
    alt: 'Композиция с Дедом Морозом, мини-ёлкой и гирляндой'
  },
  {
    id: 'santa-gold',
    category: 'new-year',
    title: 'Фигурка Деда Мороза в золотой шубе',
    description: 'Небольшой настольный сувенир к празднику с зелёной ёлочкой.',
    price: 540,
    priceType: 'exact',
    image: 'assets/santa-gold.jpg',
    alt: 'Небольшая фигурка Деда Мороза в золотой шубе с мешком'
  },
  {
    id: 'snow-trees',
    category: 'new-year',
    title: 'Заснеженные ёлочки с подсветкой',
    description: 'Декоративные ели в инее с тёплыми лампочками. Уточним наличие и размер.',
    price: null,
    priceType: 'inquiry',
    image: 'assets/snow-trees.jpg',
    alt: 'Заснеженные декоративные ёлочки с тёплой подсветкой'
  },
  {
    id: 'plates-chelny',
    category: 'city',
    title: 'Сувенирные тарелки «Набережные Челны» и КАМАЗ',
    description: 'Настенные и настольные тарелки с видами города и грузовиками КАМАЗ.',
    price: 350,
    priceType: 'from',
    image: 'assets/plates-chelny.jpg',
    alt: 'Полка с сувенирными тарелками Набережные Челны и КАМАЗ'
  },
  {
    id: 'magnets-chelny',
    category: 'city',
    title: 'Магниты с видами Набережных Челнов',
    description: 'Знаковые места города, мечети, башня «Тюбетейка» и команда «КАМАЗ-мастер».',
    price: 150,
    priceType: 'from',
    image: 'assets/magnets-chelny.jpg',
    alt: 'Стенд с магнитами Набережные Челны, КАМАЗ-мастер и Альметьевск'
  },
  {
    id: 'muslim-plates',
    category: 'muslim',
    title: 'Мусульманские панно и тарелки «Аятель Курси»',
    description: 'Декоративные тарелки с орнаментом, панно в золотой раме и календари.',
    price: 1400,
    priceType: 'from',
    image: 'assets/muslim-plates.jpg',
    alt: 'Золотое панно Аятель Курси, орнаментальные тарелки и мусульманские календари'
  },
  {
    id: 'muslim-clocks',
    category: 'muslim',
    title: 'Позолоченные сувениры и часы с каллиграфией',
    description: 'Настольные композиции, часы и рамки с арабской каллиграфией.',
    price: 1600,
    priceType: 'from',
    image: 'assets/muslim-clocks.jpg',
    alt: 'Настольные часы, полумесяцы и рамки с каллиграфией на полке магазина'
  }
];

const cart = new Map();
let activeFilter = 'all';

const header = document.getElementById('site-header');
const productGrid = document.getElementById('product-grid');
const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));
const orderBarCount = document.getElementById('order-bar-count');
const orderBarTotal = document.getElementById('order-bar-total');
const orderDialog = document.getElementById('order-dialog');
const orderCloseBtn = document.getElementById('order-close');
const orderItemsBlock = document.getElementById('order-items-block');
const orderForm = document.getElementById('order-form');
const orderResult = document.getElementById('order-result');
const orderResultText = document.getElementById('order-result-text');
const orderFallbackLink = document.getElementById('order-fallback-link');
const orderCopyBtn = document.getElementById('order-copy-btn');
const openOrderButtons = Array.from(document.querySelectorAll('[data-open-order]'));
let lastOrderMessage = '';

function applySeasonMode() {
  if (NEW_YEAR_MODE) {
    document.documentElement.dataset.season = 'new-year';
  } else {
    delete document.documentElement.dataset.season;
  }
}

function formatNumber(value) {
  return new Intl.NumberFormat('ru-RU').format(value);
}

function formatProductPrice(product) {
  if (product.priceType === 'exact') {
    return `${formatNumber(product.price)} ₽`;
  }
  if (product.priceType === 'from') {
    return `от ${formatNumber(product.price)} ₽`;
  }
  return 'Цена по запросу';
}

function pluralizeItems(count) {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) {
    return `${count} товар`;
  }
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${count} товара`;
  }
  return `${count} товаров`;
}

function calculateCart() {
  let totalCount = 0;
  let estimatedSum = 0;
  let hasFromPrice = false;
  let hasInquiry = false;

  cart.forEach((qty, id) => {
    const product = PRODUCTS.find((item) => item.id === id);
    if (!product || qty <= 0) {
      return;
    }
    totalCount += qty;
    if (product.priceType === 'exact') {
      estimatedSum += product.price * qty;
    } else if (product.priceType === 'from') {
      estimatedSum += product.price * qty;
      hasFromPrice = true;
    } else {
      hasInquiry = true;
    }
  });

  return { totalCount, estimatedSum, hasFromPrice, hasInquiry };
}

function formatTotalLabel(summary) {
  if (summary.totalCount === 0) {
    return '';
  }
  if (summary.estimatedSum === 0 && summary.hasInquiry) {
    return 'Цена по запросу';
  }
  const prefix = summary.hasFromPrice ? 'от ' : '';
  return `${prefix}${formatNumber(summary.estimatedSum)} ₽`;
}

function updateQuantity(productId, delta) {
  const current = cart.get(productId) || 0;
  const next = current + delta;
  if (next <= 0) {
    cart.delete(productId);
  } else {
    cart.set(productId, next);
  }
  orderResult.hidden = true;
  renderProducts();
  updateOrderBar();
  if (orderDialog.open) {
    renderOrderItems();
  }
}

function createQuantityControl(productId, qty) {
  const wrap = document.createElement('div');
  wrap.className = 'qty-control';

  const minus = document.createElement('button');
  minus.type = 'button';
  minus.className = 'qty-btn';
  minus.setAttribute('aria-label', 'Уменьшить количество');
  minus.textContent = '-';
  minus.addEventListener('click', () => updateQuantity(productId, -1));

  const value = document.createElement('span');
  value.className = 'qty-value';
  value.textContent = String(qty);

  const plus = document.createElement('button');
  plus.type = 'button';
  plus.className = 'qty-btn';
  plus.setAttribute('aria-label', 'Увеличить количество');
  plus.textContent = '+';
  plus.addEventListener('click', () => updateQuantity(productId, 1));

  wrap.append(minus, value, plus);
  return wrap;
}

function renderProducts() {
  const visible = activeFilter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter((product) => product.category === activeFilter);

  const fragment = document.createDocumentFragment();

  visible.forEach((product) => {
    const qty = cart.get(product.id) || 0;

    const card = document.createElement('article');
    card.className = 'product-item';

    const photoWrap = document.createElement('div');
    photoWrap.className = 'product-photo-wrap';

    const img = document.createElement('img');
    img.className = 'product-photo';
    img.src = product.image;
    img.alt = product.alt;
    img.loading = 'lazy';
    img.decoding = 'async';
    photoWrap.appendChild(img);

    const title = document.createElement('h3');
    title.className = 'product-title';
    title.textContent = product.title;

    const desc = document.createElement('p');
    desc.className = 'product-desc';
    desc.textContent = product.description;

    const footer = document.createElement('div');
    footer.className = 'product-footer';

    const price = document.createElement('span');
    price.className = product.priceType === 'inquiry'
      ? 'product-price product-price--inquiry'
      : 'product-price';
    price.textContent = formatProductPrice(product);

    footer.appendChild(price);

    if (qty > 0) {
      footer.appendChild(createQuantityControl(product.id, qty));
    } else {
      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'btn-add';
      addBtn.textContent = 'В заказ';
      addBtn.addEventListener('click', () => updateQuantity(product.id, 1));
      footer.appendChild(addBtn);
    }

    card.append(photoWrap, title, desc, footer);
    fragment.appendChild(card);
  });

  productGrid.innerHTML = '';
  productGrid.appendChild(fragment);
}

function updateOrderBar() {
  const summary = calculateCart();
  if (summary.totalCount === 0) {
    orderBarCount.textContent = 'Заказ в MAX';
    orderBarTotal.textContent = '';
    return;
  }
  orderBarCount.textContent = `В заказе: ${pluralizeItems(summary.totalCount)}`;
  orderBarTotal.textContent = formatTotalLabel(summary);
}

function renderOrderItems() {
  orderItemsBlock.innerHTML = '';
  const summary = calculateCart();

  if (summary.totalCount === 0) {
    const empty = document.createElement('p');
    empty.className = 'order-empty-text';
    empty.textContent = 'Товары пока не выбраны. Можно закрыть окно и добавить их из каталога или просто написать в комментарии, что ищете.';
    orderItemsBlock.appendChild(empty);
    return;
  }

  cart.forEach((qty, id) => {
    const product = PRODUCTS.find((item) => item.id === id);
    if (!product || qty <= 0) {
      return;
    }

    const row = document.createElement('div');
    row.className = 'order-item-row';

    const info = document.createElement('div');
    const name = document.createElement('p');
    name.className = 'order-item-title';
    name.textContent = product.title;

    const unitPrice = document.createElement('p');
    unitPrice.className = 'order-item-price';
    if (product.priceType === 'exact') {
      unitPrice.textContent = `${formatNumber(product.price * qty)} ₽ (${formatNumber(product.price)} ₽ × ${qty})`;
    } else if (product.priceType === 'from') {
      unitPrice.textContent = `от ${formatNumber(product.price * qty)} ₽ (уточним вариант)`;
    } else {
      unitPrice.textContent = `Цена по запросу (× ${qty})`;
    }

    info.append(name, unitPrice);

    const controls = document.createElement('div');
    controls.className = 'order-item-controls';
    controls.appendChild(createQuantityControl(product.id, qty));

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'order-remove-btn';
    removeBtn.textContent = 'Убрать';
    removeBtn.addEventListener('click', () => updateQuantity(product.id, -qty));
    controls.appendChild(removeBtn);

    row.append(info, controls);
    orderItemsBlock.appendChild(row);
  });

  const summaryLine = document.createElement('div');
  summaryLine.className = 'order-summary-line';
  const label = document.createElement('span');
  label.textContent = 'Примерная сумма';
  const value = document.createElement('span');
  value.className = 'tabular';
  value.textContent = formatTotalLabel(summary);
  summaryLine.append(label, value);
  orderItemsBlock.appendChild(summaryLine);

  if (summary.hasFromPrice || summary.hasInquiry) {
    const note = document.createElement('p');
    note.className = 'order-summary-note';
    note.textContent = 'Точную стоимость позиций «от» и «по запросу» подтвердим в переписке перед оплатой.';
    orderItemsBlock.appendChild(note);
  }
}

function openOrderDialog() {
  orderResult.hidden = true;
  renderOrderItems();
  if (typeof orderDialog.showModal === 'function') {
    orderDialog.showModal();
  } else {
    orderDialog.setAttribute('open', '');
  }
}

function closeOrderDialog() {
  if (typeof orderDialog.close === 'function') {
    orderDialog.close();
  } else {
    orderDialog.removeAttribute('open');
  }
}

function setFieldError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  if (message) {
    input.classList.add('is-invalid');
    error.textContent = message;
  } else {
    input.classList.remove('is-invalid');
    error.textContent = '';
  }
}

function buildOrderMessage(name, phone, address, comment) {
  const lines = ['Здравствуйте! Заказ с сайта Suvenior:'];
  const summary = calculateCart();

  lines.push('');
  if (summary.totalCount > 0) {
    lines.push('Товары:');
    cart.forEach((qty, id) => {
      const product = PRODUCTS.find((item) => item.id === id);
      if (!product || qty <= 0) {
        return;
      }
      if (product.priceType === 'exact') {
        lines.push(`- ${product.title} x ${qty} (${formatNumber(product.price * qty)} ₽)`);
      } else if (product.priceType === 'from') {
        lines.push(`- ${product.title} x ${qty} (от ${formatNumber(product.price * qty)} ₽)`);
      } else {
        lines.push(`- ${product.title} x ${qty} (цена по запросу)`);
      }
    });
    if (summary.estimatedSum > 0) {
      const suffix = summary.hasInquiry ? ' (без учёта позиций по запросу)' : '';
      lines.push(`Примерная сумма: ${formatTotalLabel(summary)}${suffix}`);
    }
  } else {
    lines.push('Товары: подбор по комментарию ниже');
  }

  lines.push('');
  lines.push(`Имя: ${name}`);
  lines.push(`Телефон: ${phone}`);
  lines.push(`Адрес доставки: ${address}`);

  if (comment) {
    lines.push(`Комментарий: ${comment}`);
  }

  return lines.join('\n');
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      // Переходим к запасному способу копирования ниже.
    }
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch (err) {
    return false;
  }
}

function buildMaxUrl(message) {
  if (MAX_DIRECT_CHAT_URL) {
    return MAX_DIRECT_CHAT_URL;
  }
  return `https://max.ru/:share?text=${encodeURIComponent(message)}`;
}

async function handleOrderSubmit(event) {
  event.preventDefault();

  const name = document.getElementById('customer-name').value.trim();
  const phone = document.getElementById('customer-phone').value.trim();
  const address = document.getElementById('customer-address').value.trim();
  const comment = document.getElementById('customer-comment').value.trim();

  let isValid = true;

  if (!name) {
    setFieldError('customer-name', 'error-name', 'Напишите, как к вам обращаться.');
    isValid = false;
  } else {
    setFieldError('customer-name', 'error-name', '');
  }

  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10) {
    setFieldError('customer-phone', 'error-phone', 'Укажите номер телефона для связи.');
    isValid = false;
  } else {
    setFieldError('customer-phone', 'error-phone', '');
  }

  if (!address) {
    setFieldError('customer-address', 'error-address', 'Укажите адрес доставки.');
    isValid = false;
  } else {
    setFieldError('customer-address', 'error-address', '');
  }

  if (!isValid) {
    return;
  }

  const message = buildOrderMessage(name, phone, address, comment);
  lastOrderMessage = message;
  const maxUrl = buildMaxUrl(message);

  orderFallbackLink.href = maxUrl;
  orderFallbackLink.textContent = MAX_DIRECT_CHAT_URL
    ? 'Открыть чат магазина в MAX'
    : 'Открыть MAX с готовым текстом';
  orderCopyBtn.textContent = 'Скопировать текст ещё раз';

  const copied = await copyTextToClipboard(message);
  orderResultText.textContent = copied
    ? `Текст заказа скопирован. Выберите контакт магазина в MAX (${MAX_PHONE_DISPLAY}) или вставьте готовый текст в переписку.`
    : `Текст заказа готов. Нажмите «Скопировать текст ещё раз» и вставьте его в переписку с магазином в MAX (${MAX_PHONE_DISPLAY}).`;
  orderResult.hidden = false;

  try {
    window.open(maxUrl, '_blank', 'noopener,noreferrer');
  } catch (err) {
    // Ссылка для ручного перехода в MAX уже показана в блоке order-result.
  }
}

function initHeaderScroll() {
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function initFilters() {
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeFilter = tab.dataset.filter || 'all';
      filterTabs.forEach((btn) => {
        const selected = btn === tab;
        btn.classList.toggle('is-active', selected);
        btn.setAttribute('aria-selected', String(selected));
      });
      renderProducts();
    });
  });
}

function initOrderDialog() {
  openOrderButtons.forEach((btn) => {
    btn.addEventListener('click', openOrderDialog);
  });
  orderCloseBtn.addEventListener('click', closeOrderDialog);
  orderCopyBtn.addEventListener('click', async () => {
    if (!lastOrderMessage) {
      return;
    }
    const ok = await copyTextToClipboard(lastOrderMessage);
    orderCopyBtn.textContent = ok ? 'Скопировано' : 'Не удалось скопировать';
    window.setTimeout(() => {
      orderCopyBtn.textContent = 'Скопировать текст ещё раз';
    }, 2200);
  });
  orderDialog.addEventListener('click', (event) => {
    if (event.target === orderDialog) {
      closeOrderDialog();
    }
  });
  orderForm.addEventListener('submit', handleOrderSubmit);

  ['customer-name', 'customer-phone', 'customer-address'].forEach((id) => {
    const input = document.getElementById(id);
    input.addEventListener('input', () => {
      const errorId = id.replace('customer-', 'error-');
      setFieldError(id, errorId, '');
    });
  });
}

applySeasonMode();
initHeaderScroll();
initFilters();
initOrderDialog();
renderProducts();
updateOrderBar();
