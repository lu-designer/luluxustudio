/* ===== EDIT HERE: your products =====
   link:  paste the Stripe Payment Link ('' shows "Coming soon")
   sold:  set to true when a print sells (shows "Sold", disables the button)
   images: first image is the main one; add wall mockups / photoshoot shots after it */
const PRODUCTS = {

    'feeding': {
    name: 'Feeding Original Artwork', type: 'original', 
    blurb: 'Inspired by the vibrant colours of New Zealand’s native birds.',
    images: [
      'images/hero.webp',
      'images/birds.webp', 
      'images/birds_portrait.webp'
    ],
        details: ['Original artwork, hand painted in gouache and watercolour on A4 (210 × 297 mm) 300gsm watercolour paper. Unframed.'],
    sizes: { A4: { price: 220, link: 'https://buy.stripe.com/cNibJ17jQ4gL395eC9fjG0b', sold: false, stock: 1 } }
  },


     'forest-walk': {
    name: 'Forest Walk Original Artwork', type: 'original', 
    blurb: 'Inspired by an evening walk through Aro Valley, Wellington, when the clouds turned pink.',
    images: [
      'images/wellington_sunset1.webp',
      'images/wellington_sunset2.webp', 
      'images/wellington_sunset3.webp'
      
    ],
  details: ['Original artwork, hand painted in gouache and watercolour on A4 (210 × 297 mm) 300gsm watercolour paper. Unframed. '],

    sizes: { A4: { price: 220, link: 'https://buy.stripe.com/8x29AT33A3cH7plcu1fjG0c', sold: false, stock: 2 } }
  },

  'mushroom-cats': {
    name: 'Mushroom Cats Art Print', type: 'print', blurb: '',
    images: [
       'images/mushroom_cats_wallart.webp',
      'images/mushroom_cats.webp'
    ],
    sizes: { A5: { price: 35, link: 'https://buy.stripe.com/5kQ8wPgUqcNh3951PnfjG01', sold: false, stock: 2 }, A4: { price: 45, link: 'https://buy.stripe.com/cNicN51ZwfZt7pl3XvfjG02', sold: false, stock: 2 } }
  },
  'kid-cat-mushroom-snail': {
    name: 'Forest Friends Art Print', type: 'print', blurb: '',
    images: [
      'images/kid_cat_mushroom_snail_wallart_mockup.webp',
      'images/kid_cat_mushroom_snail.webp'
    ],
    sizes: { A5: { price: 35, link: 'https://buy.stripe.com/7sY14nbA600vbFB0LjfjG03', sold: false, stock: 2 }, A4: { price: 45, link: 'https://buy.stripe.com/eVq8wP0Vs00v5hd9hPfjG04', sold: false, stock: 2 } }
  },
  'blue-dream': {
    name: 'Blue Dream Art Print', type: 'print', blurb: '',
    images: [
       'images/blue_dream_wallart_mockup.webp',
      'images/blue_dream.webp'
    ],
    sizes: { A5: { price: 35, link: 'https://buy.stripe.com/7sY4gz5bI4gL7pldy5fjG05', sold: true, stock: 2 }, A4: { price: 45, link: 'https://buy.stripe.com/9B6dR9bA6fZt8tp9hPfjG06', sold: false, stock: 2 } }
  },
  'horse-lady-by-the-lake': {
    name: 'Sunset at Xuan Huong Lake', type: 'print', blurb: '',
    images: [
       'images/horse_lady_lake_wallart_mockup.webp',
      'images/horse_lady_lake.webp'
    ],
    sizes: { A5: { price: 35, link: 'https://buy.stripe.com/bJedR9gUq00vaBxgKhfjG07', sold: false, stock: 2 }, A4: { price: 45, link: 'https://buy.stripe.com/7sYcN5cEacNhaBxbpXfjG08', sold: false, stock: 2 } }
  },

  'mushroom-forest-cats-bookmarks': {
    name: 'Mushroom Forest Cats Bookmark Set', type: 'bookmarks', blurb: '',
    images: ['images/bookmark_mushroom_cats.webp'],
    details: ['A set of 4 bookmarks from the Mushroom Forest Cats series. Printed on 300gsm cotton rag paper. Each bookmark measures 50 × 150 mm.'],
    sizes: { 'Set of 4': { price: 32, link: 'https://buy.stripe.com/bJe3cv6fM9B5cJFcu1fjG09', sold: false } }
  },
  'mystery-bookmark-set': {
    name: 'Mystery Bookmark Set', type: 'bookmarks', blurb: '',
    images: ['images/bookmark_mystery_set.webp'],
    details: ['A set of 4 bookmarks, handpicked by me. You can’t choose the designs, so it’s a surprise. Printed on 300gsm cotton rag paper. Each bookmark measures 50 × 150 mm.'],
    sizes: { 'Set of 4': { price: 32, link: 'https://buy.stripe.com/4gMbJ11ZwdRl7pl9hPfjG0a', sold: false } }
  },

  'fishies': {
    name: 'Fishies Art Print', type: 'print', blurb: '',
    images: ['images/fishies.webp'],
    sizes: { A5: { price: 35, link: 'https://buy.stripe.com/6oUfZhbA6bJdfVR0LjfjG0l', sold: false, stock: 2 } , A4: { price: 45, link: '', sold: true, stock: 0 }}
  },
  'autumn-mushroom-cat': {
    name: 'Autumn Mushroom Cat Art Print', type: 'print', blurb: '',
    images: ['images/cat_mushroom_1.webp',
      'images/autumn-mushroom-cat.webp'
    ],
    sizes: { A5: { price: 35, link: 'https://buy.stripe.com/3cI28r9rY9B5395fGdfjG0n', sold: false, stock: 2 } , A4: { price: 45, link: '', sold: true, stock: 0 }}
  },
  'zebra': {
    name: 'Zebra Art Print', type: 'print', blurb: '',
    images: ['images/zebra.webp'],
    sizes: { A5: { price: 35, link: '', sold: false, stock: 2 } , A4: { price: 45, link: '', sold: true, stock: 0 }}
  },


    'leopard': {
    name: 'Leopard Art Print', type: 'print', blurb: '',
    images: ['images/leopard.webp'],
    sizes: { A5: { price: 35, link: 'https://buy.stripe.com/fZueVdbA6bJd9xt51zfjG0f', sold: false, stock: 2 }, A4: { price: 45, link: '', sold: true, stock: 0 } }
  },
  'sleep-tight': {
    name: 'Sleep Tight Art Print', type: 'print', blurb: '',
    images: ['images/sleep_tight.webp'],
    sizes: { A5: { price: 35, link: 'https://buy.stripe.com/bJe4gz7jQ14zbFB1PnfjG0h', sold: false, stock: 2 }, A4: { price: 45, link: '', sold: true, stock: 0 } }
  },
  'bookworm': {
    name: 'Bookworm Art Print', type: 'print', blurb: '',
    images: ['images/bookworm.webp'],
    sizes: { A5: { price: 35, link: 'https://buy.stripe.com/bJe7sL6fM9B5fVR79HfjG0i', sold: false, stock: 2 }, A4: { price: 45, link: '', sold: true, stock: 0 } }
  },
  'window-view': {
    name: 'Window View Art Print', type: 'print', blurb: '',
    images: ['images/Window_View_Chiangmai.webp',
      'images/Window_View_Chiangmai_2.webp'
    ],
    sizes: { A5: { price: 35, link: 'https://buy.stripe.com/5kQ7sL5bIfZt4d9dy5fjG0k', sold: false, stock: 2 }, A4: { price: 45, link: '', sold: true, stock: 0 } }
  },
  'sunset-with-you': {
    name: 'Sunset with You Art Print', type: 'print', blurb: '',
    images: ['images/sunset_on_XuanHuongLake_Dalat.webp'],
    sizes: { A5: { price: 35, link: 'https://buy.stripe.com/28E9ATeMi6oTaBx9hPfjG0g', sold: false, stock: 2 }, A4: { price: 45, link: '', sold: true, stock: 0 } }
  },
  'chiangmai-university': {
    name: 'Chiangmai University Art Print', type: 'print', blurb: '',
    images: ['images/Qiangmai_University.webp'],
    sizes: { A5: { price: 35, link: 'https://buy.stripe.com/bJe14ngUq3cHcJFbpXfjG0j', sold: false, stock: 2 }, A4: { price: 45, link: '', sold: true, stock: 0 } }
  },
  'summer-mushroom-cat': {
    name: 'Summer Mushroom Cat Art Print', type: 'print', blurb: '',
    images: ['images/cat_mushroom_2.webp'],
    sizes: { A5: { price: 35, link: 'https://buy.stripe.com/8x29AT33AfZtcJF65DfjG0p', sold: false, stock: 2 }, A4: { price: 45, link: '', sold: true, stock: 0 } }
  },
  'barber-shop': {
    name: 'Barber Shop Art Print', type: 'print', blurb: '',
    images: ['images/Barber_shop.webp'],
    sizes: { A5: { price: 35, link: 'https://buy.stripe.com/00w4gzcEafZtfVR79HfjG0q', sold: false, stock: 2 }, A4: { price: 45, link: '', sold: true, stock: 0 } }
  },
  'forest-nap': {
    name: 'Forest Nap Art Print', type: 'print', blurb: '',
    images: ['images/forest_nap.webp'],
    sizes: { A5: { price: 35, link: 'https://buy.stripe.com/dRm28raw27sXdNJ8dLfjG0o', sold: false, stock: 2 }, A4: { price: 45, link: '', sold: true, stock: 0 } }
  },


};

const SHIPPING = 'Flat $6 shipping within NZ (3 to 7 business days) or $10 to Australia (5 to 10 business days)';
const EMAIL = 'luluxustudio@gmail.com';
const DIMENSIONS = { A5: '148 × 210 mm', A4: '210 × 297 mm' };

document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('product');
  const p = PRODUCTS[new URLSearchParams(location.search).get('item')];

  if (!p) {
    root.innerHTML = '<p>We couldn’t find that product. <a href="shop.html"><u>Back to the shop</u></a></p>';
    return;
  }
  document.title = p.name + ' | Luluxu Studio';

  const sizeNames = Object.keys(p.sizes);
  let size = sizeNames.find(s => !p.sizes[s].sold) || sizeNames[0];

  root.innerHTML = `
    <div class="gallery">
      <div class="thumbs"></div>
      <div class="main-image"><img id="main-img" alt=""></div>
    </div>
    <div class="info">
      <h1 class="product-title"></h1>
      <p class="product-price-big" id="price"></p>
      <p class="stock-note" id="stock"></p>
      <p class="size-label">${p.type === 'print' ? 'Size' : 'Option'}</p>
      <div class="size-options" id="sizes"></div>
      <a class="buy-btn product-buy" id="buy" target="_blank" rel="noopener">Buy</a>
      <p class="blurb" id="blurb"></p>
      <ul class="product-details" id="details"></ul>
    </div>`;

  root.querySelector('.product-title').textContent = p.name;
  if (p.blurb) root.querySelector('#blurb').textContent = p.blurb;

  // Gallery
  const main = root.querySelector('#main-img');
  const thumbs = root.querySelector('.thumbs');
  const showImage = i => {
    main.src = p.images[i];
    main.alt = p.name + ' (image ' + (i + 1) + ')';
    thumbs.querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-current', j === i));
  };
  if (p.images.length > 1) {
    p.images.forEach((src, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Show image ' + (i + 1));
      b.innerHTML = '<img alt="">';
      b.firstChild.src = src;
      b.addEventListener('click', () => showImage(i));
      thumbs.appendChild(b);
    });
  } else {
    thumbs.remove();
    root.querySelector('.gallery').style.gridTemplateColumns = '1fr';
  }
  showImage(0);

  // Size buttons
  const sizesEl = root.querySelector('#sizes');
  sizeNames.forEach(s => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = s + ' · $' + p.sizes[s].price;
    b.disabled = p.sizes[s].sold;
    b.addEventListener('click', () => { size = s; paint(); });
    sizesEl.appendChild(b);
  });
  if (sizeNames.length === 1) root.querySelector('.size-label').style.display = 'none';

  function paint() {
    const s = p.sizes[size];
    sizesEl.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', sizeNames[i] === size));
    root.querySelector('#price').textContent = '$' + s.price.toFixed(2) + ' NZD';
    root.querySelector('#stock').textContent = s.sold ? 'Sold' : (s.stock === 1 ? 'Only 1 available' : '');

    const buy = root.querySelector('#buy');
    if (s.sold) { buy.textContent = 'Sold'; buy.removeAttribute('href'); buy.setAttribute('aria-disabled', 'true'); }
    else if (!s.link) { buy.textContent = 'Coming soon'; buy.removeAttribute('href'); buy.setAttribute('aria-disabled', 'true'); }
    else { buy.textContent = 'Buy'; buy.href = s.link; buy.removeAttribute('aria-disabled'); }

    const lines = p.type === 'print'
      ? [
          'Hand painted with gouache, watercolour and coloured pencil.',
          'Printed on 300gsm cotton rag paper.',
          `Size: ${size} (${DIMENSIONS[size]}). Unframed.`,
          'Packed with a thick backing board in a plastic sleeve.'
        ]
      : p.details.slice();
const shipping = p.type === 'original' ? 'Free shipping' : SHIPPING;
lines.push(`${shipping}. Posted within 2 business days; please allow 3 to 10 business days for delivery.`);
      const ul = root.querySelector('#details');
    ul.innerHTML = '';
    lines.forEach(t => { const li = document.createElement('li'); li.textContent = t; ul.appendChild(li); });
    const q = document.createElement('li');
    q.innerHTML = `Any questions? <a href="mailto:${EMAIL}">Email me</a>.`;
    ul.appendChild(q);
  }
  paint();
});
