const products = [
  { name: "ORAL MAX - Bamboo Toothbrush", badge: "Sold out", badgeClass: "badge-soldout", oldPrice: "Rs.1,350", price: "From Rs.450", stars: 5, reviews: 12, img: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
  { name: "ORAL MAX - Breath Freshener", badge: "Sale", badgeClass: "badge-sale", oldPrice: "Rs.1,500", price: "Rs.1,200", stars: 5, reviews: 21, img: "https://images.unsplash.com/photo-1619623061699-2a91219b10ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
  { name: "ORAL MAX - Care Kit", badge: "Sale", badgeClass: "badge-sale", oldPrice: "Rs.2,000", price: "From Rs.1,599", stars: 5, reviews: 13, img: "https://images.unsplash.com/photo-1629198725804-00d368e7ec07?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
  { name: "ORAL MAX - Flavoured Toothpaste", badge: "Sale", badgeClass: "badge-sale", oldPrice: "Rs.2,500", price: "From Rs.1,999", stars: 5, reviews: 42, img: "https://images.unsplash.com/photo-1626084478311-d0b575ea41bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
  { name: "ORAL MAX - Mild Whitening Foam Toothpaste", badge: "", badgeClass: "", oldPrice: "", price: "Rs.2,500", stars: 5, reviews: 132, img: "https://images.unsplash.com/photo-1596755389378-c31d21128fb9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
  { name: "ORAL MAX - Nano Toothbrush & Tongue Cleaner Bundle", badge: "Sale", badgeClass: "badge-sale", oldPrice: "Rs.1,300", price: "From Rs.1,100", stars: 5, reviews: 28, img: "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
  { name: "ORAL MAX - PAP+ Whitening Powder", badge: "Sale", badgeClass: "badge-sale", oldPrice: "Rs.2,500", price: "Rs.1,999", stars: 5, reviews: 20, img: "https://images.unsplash.com/photo-1591557303867-27040bd4987f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
  { name: "ORAL MAX - PRO TEETH WHITENING BUNDLE", badge: "Sale", badgeClass: "badge-sale", oldPrice: "Rs.5,800", price: "Rs.3,750", stars: 5, reviews: 5, img: "https://images.unsplash.com/photo-1584820927508-ea2442bf5072?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
  { name: "ORAL MAX - Sonic Brush Heads", badge: "", badgeClass: "", oldPrice: "", price: "Rs.750", stars: 5, reviews: 5, img: "https://images.unsplash.com/photo-1551024739-78e9d60c45ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
  { name: "ORAL MAX - Sonic PRO Toothbrush", badge: "Sale", badgeClass: "badge-sale", oldPrice: "Rs.10,000", price: "From Rs.4,999", stars: 5, reviews: 99, img: "https://images.unsplash.com/photo-1629198725804-00d368e7ec07?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
  { name: "ORAL MAX - Tongue Cleaner", badge: "", badgeClass: "", oldPrice: "", price: "From Rs.599", stars: 5, reviews: 628, img: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
  { name: "ORAL MAX - NANO TOOTHBRUSH & TRAVEL CASE", badge: "Sale", badgeClass: "badge-sale", oldPrice: "Rs.700", price: "From Rs.600", stars: 5, reviews: 2408, img: "https://images.unsplash.com/photo-1505670868128-4ce835ebed66?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
  { name: "ORAL MAX - NANO TOOTHBRUSH & TRAVEL CASE 2.0", badge: "", badgeClass: "", oldPrice: "", price: "Rs.800", stars: 5, reviews: 39, img: "https://images.unsplash.com/photo-1559599189-ddbcbc948aff?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
  { name: "ORAL MAX - PREMIUM NATURAL FLOSS", badge: "", badgeClass: "", oldPrice: "", price: "Rs.800", stars: 5, reviews: 96, img: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" }
];

document.addEventListener('DOMContentLoaded', () => {

  // Mobile Menu Logic
  const menuBtn = document.getElementById('menu-btn');
  const closeMenuBtn = document.getElementById('close-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if(menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.add('active');
    });
  }

  if(closeMenuBtn && mobileMenu) {
    closeMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
    });
  }

  // Populate Products Page
  const productList = document.getElementById('product-list');
  if (productList) {
    productList.innerHTML = products.map(p => `
      <a href="pdp.html" class="product-card hover-shadow">
        ${p.badge ? `<span class="badge ${p.badgeClass}">${p.badge}</span>` : ''}
        <div class="product-image-wrap">
          <img src="${p.img}" loading="lazy" alt="${p.name}">
        </div>
        <div class="product-info">
          <h3 class="product-title">${p.name}</h3>
          <div class="product-stars">
            <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
            <span class="review-count">(${p.reviews})</span>
          </div>
          <div class="product-price">
            <span class="${p.badge ? 'price-sale' : 'text-main'}">${p.price}</span>
            ${p.oldPrice ? `<span class="price-old">${p.oldPrice}</span>` : ''}
          </div>
        </div>
      </a>
    `).join('');
  }

  // Header Scroll Effect
  const header = document.getElementById('main-header');
  if(header) {
    window.addEventListener('scroll', () => {
      if(window.scrollY > 20) {
        header.style.boxShadow = 'var(--shadow-md)';
      } else {
        header.style.boxShadow = 'none';
      }
    });
  }
});

// Accordion Logic
function toggleAccordion(button) {
  const content = button.nextElementSibling;
  const icon = button.querySelector('i');
  
  if (content.classList.contains('active')) {
    content.classList.remove('active');
    icon.classList.remove('fa-minus', 'fa-chevron-up');
    icon.classList.add(icon.classList.contains('fa-chevron-down') ? 'fa-chevron-down' : 'fa-plus');
  } else {
    // Optional: close other accordions
    // const allContents = document.querySelectorAll('.accordion-content');
    // allContents.forEach(c => c.classList.remove('active'));

    content.classList.add('active');
    icon.classList.remove('fa-plus', 'fa-chevron-down');
    icon.classList.add(button.innerText.includes('Features') ? 'fa-chevron-up' : 'fa-minus');
  }
}

// PDP Image Gallery
function changeImage(src) {
  const mainImg = document.getElementById('main-product-img');
  if(mainImg) {
    mainImg.src = src;
    
    // Update active thumbnail
    document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
    event.currentTarget.classList.add('active');
  }
}

// Quantity Selector
function increaseQty() {
  const input = document.getElementById('qty-input');
  if(input) {
    input.value = parseInt(input.value) + 1;
  }
}
function decreaseQty() {
  const input = document.getElementById('qty-input');
  if(input && parseInt(input.value) > 1) {
    input.value = parseInt(input.value) - 1;
  }
}
