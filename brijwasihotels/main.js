// Brijwasi Sweets - Main JavaScript Logic

document.addEventListener("DOMContentLoaded", () => {
  initCart();
  initHeader();
  initScrollAnimations();
  initSparkles();
  initWhatsAppQuickOrder();
});

// ==========================================
// 1. CART STATE & STORAGE
// ==========================================
let cart = [];

function initCart() {
  const storedCart = localStorage.getItem("brijwasi_cart");
  if (storedCart) {
    try {
      cart = JSON.parse(storedCart);
    } catch (e) {
      cart = [];
    }
  }
  updateCartBadge();
  
  // Custom event dispatch for cart update
  window.dispatchEvent(new CustomEvent("cartUpdated"));
}

function saveCart() {
  localStorage.setItem("brijwasi_cart", JSON.stringify(cart));
  updateCartBadge();
  window.dispatchEvent(new CustomEvent("cartUpdated"));
}

window.addToCart = function(productId, weight, price, quantity = 1) {
  // Find product details
  const product = window.BrijwasiData.products.find(p => p.id === productId);
  if (!product) return;
  
  // Check if item with same product ID and weight variant is already in cart
  const existingItemIndex = cart.findIndex(item => item.id === productId && item.weight === weight);
  
  if (existingItemIndex > -1) {
    cart[existingItemIndex].quantity += quantity;
  } else {
    cart.push({
      id: productId,
      name: product.name,
      image: product.image,
      weight: weight,
      price: price,
      quantity: quantity
    });
  }
  
  saveCart();
  showToast(`${product.name} (${weight}) added to Cart!`);
};

window.removeFromCart = function(productId, weight) {
  cart = cart.filter(item => !(item.id === productId && item.weight === weight));
  saveCart();
};

window.updateCartQuantity = function(productId, weight, quantity) {
  const itemIndex = cart.findIndex(item => item.id === productId && item.weight === weight);
  if (itemIndex > -1) {
    cart[itemIndex].quantity = parseInt(quantity) || 1;
    if (cart[itemIndex].quantity <= 0) {
      window.removeFromCart(productId, weight);
    } else {
      saveCart();
    }
  }
};

window.clearCart = function() {
  cart = [];
  saveCart();
};

window.getCartItems = function() {
  return cart;
};

window.getCartCount = function() {
  return cart.reduce((total, item) => total + item.quantity, 0);
};

window.getCartSubtotal = function() {
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
};

function updateCartBadge() {
  const badge = document.querySelector(".cart-count");
  if (badge) {
    const count = window.getCartCount();
    badge.textContent = count;
    badge.style.display = count > 0 ? "flex" : "none";
  }
}

// ==========================================
// 2. HEADER & NAVIGATION BEHAVIORS
// ==========================================
function initHeader() {
  const header = document.querySelector("header");
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("nav");
  
  // Sticky header on scroll
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
  
  // Initial check in case page starts scrolled
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  }
  
  // Mobile menu toggle
  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      nav.classList.toggle("active");
      const icon = menuToggle.querySelector("i");
      if (icon) {
        if (nav.classList.contains("active")) {
          icon.className = "fas fa-times";
        } else {
          icon.className = "fas fa-bars";
        }
      }
    });
  }
}

// ==========================================
// 3. SCROLL INTERSECTION ANIMATIONS
// ==========================================
function initScrollAnimations() {
  const scrollElements = document.querySelectorAll("[data-scroll]");
  
  const elementInView = (el, dividend = 1) => {
    const elementTop = el.getBoundingClientRect().top;
    return (
      elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend
    );
  };
  
  const displayScrollElement = (element) => {
    element.classList.add("in-view");
  };
  
  const handleScrollAnimation = () => {
    scrollElements.forEach((el) => {
      if (elementInView(el, 1.15)) {
        displayScrollElement(el);
      }
    });
  };
  
  // Run on load and scroll
  window.addEventListener("scroll", handleScrollAnimation);
  // Small delay to ensure render is complete
  setTimeout(handleScrollAnimation, 150);
}

// ==========================================
// 4. HERO FLOATING SPARKLES ANIMATION
// ==========================================
function initSparkles() {
  const hero = document.querySelector(".hero");
  if (!hero) return;
  
  const sparklesContainer = document.createElement("div");
  sparklesContainer.className = "sparkles-container";
  hero.appendChild(sparklesContainer);
  
  const sparkleCount = 25;
  for (let i = 0; i < sparkleCount; i++) {
    createSparkle(sparklesContainer);
  }
}

function createSparkle(container) {
  const sparkle = document.createElement("div");
  sparkle.className = "sparkle";
  
  // Random sizes, positions, animations
  const size = Math.random() * 5 + 3;
  sparkle.style.width = `${size}px`;
  sparkle.style.height = `${size}px`;
  
  sparkle.style.left = `${Math.random() * 100}%`;
  sparkle.style.top = `${Math.random() * 80 + 10}%`;
  
  const delay = Math.random() * 5;
  const duration = Math.random() * 4 + 4;
  sparkle.style.animationDelay = `${delay}s`;
  sparkle.style.animationDuration = `${duration}s`;
  
  container.appendChild(sparkle);
}

// ==========================================
// 5. WHATSAPP QUICK ORDER SYSTEM
// ==========================================
function initWhatsAppQuickOrder() {
  const whatsappButton = document.querySelector(".whatsapp-float");
  if (!whatsappButton) return;
  
  whatsappButton.addEventListener("click", (e) => {
    e.preventDefault();
    
    const phoneNumber = "+918171960038"; // Real Brijwasi sweets order phone
    let message = "";
    
    const cartCount = window.getCartCount();
    
    if (cartCount > 0) {
      // Format current cart items for ordering
      message = "Hello Brijwasi Sweets! I would like to quickly order the following:\n\n";
      
      const items = window.getCartItems();
      items.forEach((item, index) => {
        message += `${index + 1}. ${item.name} (${item.weight}) x ${item.quantity} - ₹${item.price * item.quantity}\n`;
      });
      
      message += `\n*Subtotal: ₹${window.getCartSubtotal()}*\n`;
      message += "Please confirm my order and share payment details.";
    } else {
      // General inquiry message
      message = "Hello Brijwasi Sweets! I am visiting your online store and want to inquire about ordering handcrafted sweets and gift hampers.";
    }
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, "_blank");
  });
}

// Global helper for WhatsApp Checkout
window.checkoutViaWhatsApp = function(shippingInfo) {
  const phoneNumber = "+918171960038";
  const items = window.getCartItems();
  
  let message = `*NEW ORDER FROM BRIJWASI SWEETS WEBSITE*\n`;
  message += `------------------------------------\n\n`;
  message += `*Customer Details:*\n`;
  message += `Name: ${shippingInfo.name}\n`;
  message += `Phone: ${shippingInfo.phone}\n`;
  message += `Email: ${shippingInfo.email}\n`;
  message += `Address: ${shippingInfo.address}, ${shippingInfo.city}, ${shippingInfo.state} - ${shippingInfo.pincode}\n\n`;
  
  message += `*Items Ordered:*\n`;
  items.forEach((item, index) => {
    message += `• ${item.name} [${item.weight}] x ${item.quantity} - ₹${item.price * item.quantity}\n`;
  });
  
  const subtotal = window.getCartSubtotal();
  const delivery = subtotal >= 999 ? 0 : 100;
  const gst = Math.round(subtotal * 0.05); // 5% GST on sweets
  const total = subtotal + delivery + gst;
  
  message += `\n------------------------------------\n`;
  message += `*Order Subtotal:* ₹${subtotal}\n`;
  message += `*GST (5%):* ₹${gst}\n`;
  message += `*Delivery Fee:* ${delivery === 0 ? "FREE" : "₹" + delivery}\n`;
  message += `*GRAND TOTAL:* ₹${total}\n\n`;
  message += `Payment Method: ${shippingInfo.paymentMethod}\n\n`;
  message += `Please confirm my order and share details. Thank you!`;
  
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  
  window.open(whatsappUrl, "_blank");
};

// ==========================================
// 6. TOAST NOTIFICATION UTILITY
// ==========================================
function showToast(message) {
  // Check if style already contains toast CSS, if not add it dynamically
  if (!document.getElementById("toast-styles")) {
    const style = document.createElement("style");
    style.id = "toast-styles";
    style.innerHTML = `
      .brijwasi-toast {
        position: fixed;
        bottom: 100px;
        left: 50%;
        transform: translateX(-50%) translateY(20px);
        background: linear-gradient(135deg, var(--color-maroon), var(--color-navy));
        color: var(--color-cream);
        padding: 12px 30px;
        border-radius: 30px;
        box-shadow: var(--shadow-lg), 0 0 15px rgba(184, 134, 11, 0.3);
        border: 1px solid var(--color-gold);
        font-weight: 700;
        z-index: 10000;
        opacity: 0;
        transition: opacity 0.3s ease, transform 0.3s ease;
        pointer-events: none;
        text-align: center;
        font-size: 0.9rem;
      }
      .brijwasi-toast.show {
        opacity: 1;
        transform: translateX(-50%) translateY(0);
      }
    `;
    document.head.appendChild(style);
  }
  
  // Remove existing toast if any
  const oldToast = document.querySelector(".brijwasi-toast");
  if (oldToast) oldToast.remove();
  
  // Create new toast
  const toast = document.createElement("div");
  toast.className = "brijwasi-toast";
  toast.textContent = message;
  document.body.appendChild(toast);
  
  // Fade in
  setTimeout(() => toast.classList.add("show"), 10);
  
  // Fade out and remove
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
