document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. Sticky Navigation & Active Section Links
  // ==========================================
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    // Update active link on scroll
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.pageYOffset >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').substring(1) === current) {
        link.classList.add('active');
      }
    });
  });

  // ==========================================
  // 2. Mobile Menu Toggle
  // ==========================================
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');

  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('open');
    navMenu.classList.toggle('open');
  });

  // Close mobile menu when a link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('open');
      navMenu.classList.remove('open');
    });
  });

  // ==========================================
  // 3. Modal Booking Actions
  // ==========================================
  const bookingModal = document.getElementById('booking-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const bookTriggers = document.querySelectorAll('.btn-book-trigger');
  
  // Open Modal
  bookTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      bookingModal.classList.add('open');
      document.body.style.overflow = 'hidden'; // prevent page scroll
    });
  });

  // Close Modal (click close button or click overlay)
  const closeModal = () => {
    bookingModal.classList.remove('open');
    document.body.style.overflow = '';
    // Reset modal success state if visible
    document.getElementById('modal-booking-form').style.display = 'block';
    document.getElementById('modal-booking-success').style.display = 'none';
  };

  modalCloseBtn.addEventListener('click', closeModal);
  bookingModal.querySelector('.modal-overlay').addEventListener('click', closeModal);

  // ==========================================
  // 4. Booking Form Submissions (Main & Modal)
  // ==========================================
  
  // Section Booking Form
  const bookingForm = document.getElementById('booking-form');
  const bookingSuccess = document.getElementById('booking-success');
  const bookAnotherBtn = document.getElementById('book-another-btn');

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    bookingForm.style.display = 'none';
    bookingSuccess.style.display = 'block';
  });

  bookAnotherBtn.addEventListener('click', () => {
    bookingForm.reset();
    bookingForm.style.display = 'flex';
    bookingSuccess.style.display = 'none';
  });

  // Modal Booking Form
  const modalBookingForm = document.getElementById('modal-booking-form');
  const modalBookingSuccess = document.getElementById('modal-booking-success');

  modalBookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    modalBookingForm.style.display = 'none';
    modalBookingSuccess.style.display = 'block';
    
    // Auto-close modal after 2.5 seconds
    setTimeout(() => {
      closeModal();
    }, 2500);
  });

  // Set default date to today for date picker
  const today = new Date().toISOString().split('T')[0];
  const dateInput = document.getElementById('book-date');
  const modalDateInput = document.getElementById('modal-book-date');
  if (dateInput) dateInput.value = today;
  if (modalDateInput) modalDateInput.value = today;

  // ==========================================
  // 5. Testimonial Reviews Slider
  // ==========================================
  const reviewCards = document.querySelectorAll('.review-card');
  const dots = document.querySelectorAll('.dot');
  let currentReview = 0;
  let sliderInterval;

  const showReview = (index) => {
    reviewCards.forEach(card => card.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    reviewCards[index].classList.add('active');
    dots[index].classList.add('active');
    currentReview = index;
  };

  const startSlider = () => {
    sliderInterval = setInterval(() => {
      let nextReview = (currentReview + 1) % reviewCards.length;
      showReview(nextReview);
    }, 5000);
  };

  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      clearInterval(sliderInterval);
      const index = parseInt(e.target.getAttribute('data-index'));
      showReview(index);
      startSlider();
    });
  });

  // Start slider initially
  startSlider();

  // ==========================================
  // 6. Interactive Cart System (Special Offers)
  // ==========================================
  const cartItemsContainer = document.getElementById('cart-items');
  const cartTotalContainer = document.getElementById('cart-total');
  const totalPriceElement = document.getElementById('total-price');
  const addCartButtons = document.querySelectorAll('.btn-add-cart');

  let orderCart = [];

  const updateCartUI = () => {
    if (orderCart.length === 0) {
      cartItemsContainer.innerHTML = '<li class="empty-cart-msg">No items added yet. Click \'Add to Order\' below!</li>';
      cartTotalContainer.style.display = 'none';
      return;
    }

    cartItemsContainer.innerHTML = '';
    cartTotalContainer.style.display = 'flex';

    let total = 0;
    orderCart.forEach((item, index) => {
      total += item.price;
      
      const li = document.createElement('li');
      li.className = 'cart-item';
      li.innerHTML = `
        <span>${item.name} ($${item.price.toFixed(2)})</span>
        <button class="btn-remove-item" data-index="${index}" aria-label="Remove item">&times;</button>
      `;
      cartItemsContainer.appendChild(li);
    });

    totalPriceElement.textContent = `$${total.toFixed(2)}`;

    // Add remove triggers
    const removeButtons = document.querySelectorAll('.btn-remove-item');
    removeButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const index = parseInt(e.target.getAttribute('data-index'));
        orderCart.splice(index, 1);
        updateCartUI();
      });
    });
  };

  addCartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      const offerCard = e.target.closest('.offer-item');
      const name = offerCard.getAttribute('data-name');
      const price = parseFloat(offerCard.getAttribute('data-price'));

      // Check if item already in cart to limit duplicates or just add it
      orderCart.push({ name, price });
      updateCartUI();
      
      // Visual feedback on button
      const originalText = button.textContent;
      button.textContent = 'Added! ✓';
      button.style.backgroundColor = 'var(--primary)';
      button.style.color = 'var(--text-light)';
      
      setTimeout(() => {
        button.textContent = originalText;
        button.style.backgroundColor = '';
        button.style.color = '';
      }, 1000);
    });
  });

  // ==========================================
  // 7. Newsletter Subscription Form
  // ==========================================
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterSuccess = document.getElementById('newsletter-success');

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('newsletter-email').style.display = 'none';
    document.getElementById('newsletter-btn').style.display = 'none';
    newsletterSuccess.style.display = 'block';
  });

});
