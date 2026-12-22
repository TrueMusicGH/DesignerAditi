// Shared rendering for catalog-only site
function cardHTML(p){
  const media = p.image
    ? `<img src="${p.image}" alt="${p.name}" loading="lazy">`
    : `<div class="swatch">${p.name}</div>`;
  const oldPrice = p.originalPrice
    ? `<span class="price-old">₹${p.originalPrice.toLocaleString('en-IN')}</span>`
    : '';
  return `<a class="card" href="product.html?id=${p.id}">
    <div class="card-media">${media}</div>
    <div class="card-body">
      <div class="card-cat">${p.category}</div>
      <div class="card-name">${p.name}</div>
      <div class="card-meta"><span class="card-price"><span class="price">₹${p.price.toLocaleString('en-IN')}</span>${oldPrice}</span><span class="tag">${p.tag}</span></div>
    </div>
  </a>`;
}
function getParam(n){ return new URLSearchParams(location.search).get(n); }

// Premium = anything whose price (sale or original) is above ₹4,000
const PREMIUM_THRESHOLD = 4000;
function isPremium(p){
  const topPrice = Math.max(p.price || 0, p.originalPrice || 0);
  return topPrice > PREMIUM_THRESHOLD;
}
