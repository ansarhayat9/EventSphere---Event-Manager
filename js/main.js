/* ====== EventSphere Main Application ====== */

// ====== DOM Elements ======
const eventsGrid = document.getElementById('eventsGrid');
const searchInput = document.querySelector('.search-input');
const modal = document.getElementById('eventModal');
const modalClose = document.getElementById('modalClose');
const modalTitle = document.getElementById('modalTitle');
const modalMeta = document.getElementById('modalMeta');
const modalDescription = document.getElementById('modalDescription');
const modalImage = document.getElementById('modalImage');
const contactForm = document.getElementById('contactForm');

// ====== State Management ======
let currentEvents = [...EVENTS];
let currentFilter = 'all';
let currentSearch = '';

// ====== Event Listeners ======

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  initializeApp();
  setupEventListeners();
  renderEvents();
  updateStats();
});

// ====== Initialization ======

/**
 * Initialize the application
 */
function initializeApp() {
  console.log('🚀 EventSphere initialized');
  
  // Add loading animation to hero section
  animateHeroElements();
  
  // Add typing effect to hero title
  addTypingEffect();
  
  // Initialize intersection observer for animations
  initializeIntersectionObserver();
  
  // Add parallax effect to hero
  initializeParallax();
  
  // Add hover effects to interactive elements
  addHoverEffects();
  
  // Animate stats cards
  setTimeout(animateStatsCards, 1000);
  
  // Animate features
  setTimeout(animateFeatures, 1500);
}

/**
 * Setup event listeners
 */
function setupEventListeners() {
  // Search functionality
  if (searchInput) {
    searchInput.addEventListener('input', handleSearch);
  }
  
  // Modal functionality
  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }
  
  // Close modal when clicking backdrop
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }
  
  // Close modal with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
    }
  });
  
  // Contact form submission
  if (contactForm) {
    contactForm.addEventListener('submit', handleContactSubmit);
  }
  
  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
  
  // Hero CTA buttons
  const exploreBtn = document.querySelector('.btn-primary');
  if (exploreBtn) {
    exploreBtn.addEventListener('click', () => {
      document.getElementById('events').scrollIntoView({ behavior: 'smooth' });
    });
  }
}

// ====== Event Rendering ======

/**
 * Render events in the grid
 */
function renderEvents() {
  if (!eventsGrid) return;
  
  if (currentEvents.length === 0) {
    eventsGrid.innerHTML = `
      <div class="no-events">
        <h3>No events found</h3>
        <p>Try adjusting your search or filter criteria.</p>
      </div>
    `;
    return;
  }
  
  const eventsHTML = currentEvents.map((event, index) => {
    return createEventCard(event, index);
  }).join('');
  
  eventsGrid.innerHTML = eventsHTML;
  
  // Add click listeners to event cards
  addEventCardListeners();
  
  // Animate cards in
  animateCardsIn();
}

/**
 * Create an event card HTML element
 * @param {Object} event - Event object
 * @param {number} index - Index for animation delay
 * @returns {string} HTML string for event card
 */
function createEventCard(event, index) {
  const status = getEventStatus(event.date);
  const relativeTime = getRelativeTime(event.date);
  const gradient = generateEventGradient(event.id);
  
  return `
    <article class="event-card" data-event-id="${event.id}" style="animation-delay: ${index * 0.1}s">
      <div class="event-card-image" style="background: ${gradient}">
        <div class="event-card-badge">
          ${status === 'today' ? 'Today' : 
            status === 'upcoming' ? 'Soon' : 
            status === 'past' ? 'Past' : 'Upcoming'}
        </div>
      </div>
      <div class="event-card-content">
        <h3 class="event-card-title">${event.name}</h3>
        <div class="event-card-meta">
          <span>📅 ${formatDate(event.date)}</span>
          <span>⏰ ${event.time}</span>
          <span>📍 ${event.venue}</span>
        </div>
        <p class="event-card-description">${event.short}</p>
        <div class="event-card-actions">
          <button class="btn btn-primary btn-sm" onclick="openEventModal('${event.id}')">
            Learn More
          </button>
          <span class="event-price">${formatPrice(event.price)}</span>
        </div>
        <div class="event-tags">
          ${event.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
      </div>
    </article>
  `;
}

// ====== Search & Filtering ======

/**
 * Handle search input
 * @param {Event} e - Input event
 */
function handleSearch(e) {
  const query = e.target.value.trim();
  currentSearch = query;
  
  // Update search results in real-time
  filterAndRenderEvents();
  
  // Add visual feedback
  if (query) {
    searchInput.style.borderColor = 'var(--color-primary)';
    searchInput.style.boxShadow = '0 0 0 3px var(--color-primary-glow)';
  } else {
    searchInput.style.borderColor = 'var(--color-white-20)';
    searchInput.style.boxShadow = 'none';
  }
}

/**
 * Filter and render events based on current state
 */
function filterAndRenderEvents() {
  let filteredEvents = [...EVENTS];
  
  // Apply category filter
  if (currentFilter !== 'all') {
    filteredEvents = filterEventsByCategory(filteredEvents, currentFilter);
  }
  
  // Apply search filter
  if (currentSearch) {
    filteredEvents = filterEventsByQuery(filteredEvents, currentSearch);
  }
  
  // Sort by date
  filteredEvents = sortEventsByDate(filteredEvents, 'asc');
  
  currentEvents = filteredEvents;
  renderEvents();
  
  // Show results count
  showSearchResultsCount(filteredEvents.length);
}

/**
 * Show search results count
 * @param {number} count - Number of results
 */
function showSearchResultsCount(count) {
  let resultsCount = document.querySelector('.search-results-count');
  
  if (!resultsCount) {
    resultsCount = document.createElement('div');
    resultsCount.className = 'search-results-count';
    resultsCount.style.cssText = `
      text-align: center;
      margin: var(--space-4) 0;
      color: var(--color-text-secondary);
      font-size: var(--font-size-sm);
    `;
    
    if (eventsGrid && eventsGrid.parentNode) {
      eventsGrid.parentNode.insertBefore(resultsCount, eventsGrid);
    }
  }
  
  if (currentSearch) {
    resultsCount.textContent = `Found ${count} event${count !== 1 ? 's' : ''}`;
    resultsCount.style.display = 'block';
  } else {
    resultsCount.style.display = 'none';
  }
}

// ====== Modal Management ======

/**
 * Open event modal
 * @param {string} eventId - Event ID to display
 */
function openEventModal(eventId) {
  const event = EVENTS.find(e => e.id === eventId);
  if (!event) return;
  
  // Update modal content
  modalTitle.textContent = event.name;
  modalMeta.textContent = `${formatDate(event.date)} • ${event.time} • ${event.venue}`;
  modalDescription.textContent = event.full;
  
  // Update modal image with gradient
  if (modalImage) {
    modalImage.style.background = generateEventGradient(event.id);
  }
  
  // Show modal
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
  
  // Focus close button for accessibility
  modalClose.focus();
  
  // Prevent body scroll
  document.body.style.overflow = 'hidden';
  
  // Add entrance animation
  animateModalIn();
}

/**
 * Close event modal
 */
function closeModal() {
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
  
  // Restore body scroll
  document.body.style.overflow = '';
  
  // Add exit animation
  animateModalOut();
}

// ====== Form Handling ======

/**
 * Handle contact form submission
 * @param {Event} e - Form submit event
 */
function handleContactSubmit(e) {
  e.preventDefault();
  
  const formData = new FormData(e.target);
  const data = Object.fromEntries(formData);
  
  // Basic validation
  if (!data.name || !data.email || !data.message) {
    showNotification('Please fill in all required fields.', 'error');
    return;
  }
  
  // Simulate form submission
  showNotification('Thank you! Your message has been sent.', 'success');
  
  // Reset form
  e.target.reset();
  
  // Remove focus from form elements
  e.target.querySelectorAll('input, textarea, select').forEach(input => {
    input.blur();
  });
}

// ====== Animations ======

/**
 * Animate hero elements
 */
function animateHeroElements() {
  const heroElements = document.querySelectorAll('.floating-element, .geometric-shape');
  
  heroElements.forEach((element, index) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    
    setTimeout(() => {
      element.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
      element.style.opacity = '1';
      element.style.transform = 'translateY(0)';
    }, index * 200);
  });
}

/**
 * Animate cards in
 */
function animateCardsIn() {
  const cards = document.querySelectorAll('.event-card');
  
  cards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    
    setTimeout(() => {
      card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, index * 100);
  });
}

/**
 * Animate modal in
 */
function animateModalIn() {
  const modalContainer = modal.querySelector('.modal-container');
  if (modalContainer) {
    modalContainer.style.transform = 'scale(0.9) translateY(20px)';
    modalContainer.style.opacity = '0';
    
    setTimeout(() => {
      modalContainer.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
      modalContainer.style.transform = 'scale(1) translateY(0)';
      modalContainer.style.opacity = '1';
    }, 100);
  }
}

/**
 * Animate modal out
 */
function animateModalOut() {
  const modalContainer = modal.querySelector('.modal-container');
  if (modalContainer) {
    modalContainer.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    modalContainer.style.transform = 'scale(0.9) translateY(20px)';
    modalContainer.style.opacity = '0';
  }
}

/**
 * Animate stats cards
 */
function animateStatsCards() {
  const statCards = document.querySelectorAll('.stat-card');
  
  statCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px) scale(0.9)';
    
    setTimeout(() => {
      card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0) scale(1)';
    }, index * 150);
  });
}

/**
 * Animate features
 */
function animateFeatures() {
  const features = document.querySelectorAll('.feature');
  
  features.forEach((feature, index) => {
    feature.style.opacity = '0';
    feature.style.transform = 'translateX(-30px)';
    
    setTimeout(() => {
      feature.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
      feature.style.opacity = '1';
      feature.style.transform = 'translateX(0)';
    }, index * 200);
  });
}

/**
 * Add hover effects to interactive elements
 */
function addHoverEffects() {
  // Add hover effects to buttons
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach(button => {
    button.addEventListener('mouseenter', () => {
      button.style.transform = 'translateY(-2px) scale(1.02)';
      button.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.3)';
    });
    
    button.addEventListener('mouseleave', () => {
      button.style.transform = 'translateY(0) scale(1)';
      button.style.boxShadow = '';
    });
  });
  
  // Add hover effects to cards
  const cards = document.querySelectorAll('.card, .event-card');
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-5px) scale(1.02)';
      card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0) scale(1)';
      card.style.boxShadow = '';
    });
  });
}

/**
 * Add typing effect to hero title
 */
function addTypingEffect() {
  const heroTitle = document.querySelector('.hero-title');
  if (!heroTitle) return;
  
  const titleLines = heroTitle.querySelectorAll('.title-line');
  
  titleLines.forEach((line, lineIndex) => {
    const text = line.textContent;
    line.textContent = '';
    line.style.opacity = '0';
    
    setTimeout(() => {
      line.style.transition = 'opacity 0.5s ease-in-out';
      line.style.opacity = '1';
      
      let charIndex = 0;
      const typeInterval = setInterval(() => {
        if (charIndex < text.length) {
          line.textContent += text[charIndex];
          charIndex++;
        } else {
          clearInterval(typeInterval);
          // Add cursor blink effect
          line.style.borderRight = '2px solid var(--color-primary)';
          setTimeout(() => {
            line.style.borderRight = 'none';
          }, 1000);
        }
      }, 100);
    }, lineIndex * 1000);
  });
}

// ====== Intersection Observer ======

/**
 * Initialize intersection observer for animations
 */
function initializeIntersectionObserver() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
      }
    });
  }, observerOptions);
  
  // Observe elements for animation
  document.querySelectorAll('.stat-card, .feature, .about-graphic').forEach(el => {
    observer.observe(el);
  });
}

// ====== Parallax Effect ======

/**
 * Initialize parallax effect for hero section
 */
function initializeParallax() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    
    if (hero) {
      hero.style.transform = `translateY(${rate}px)`;
    }
  });
}

// ====== Statistics ======

/**
 * Update statistics display
 */
function updateStats() {
  const stats = getEventStats();
  
  // Update stats in the stats section
  const statElements = document.querySelectorAll('.stat-number');
  if (statElements.length >= 4) {
    statElements[0].textContent = stats.totalEvents + '+';
    statElements[1].textContent = stats.upcomingEvents + '+';
    statElements[2].textContent = stats.categories;
    statElements[3].textContent = (stats.totalAttendees / 1000).toFixed(1) + 'K+';
  }
}

// ====== Utility Functions ======

/**
 * Add event card click listeners
 */
function addEventCardListeners() {
  const eventCards = document.querySelectorAll('.event-card');
  
  eventCards.forEach(card => {
    card.addEventListener('click', () => {
      const eventId = card.dataset.eventId;
      if (eventId) {
        openEventModal(eventId);
      }
    });
    
    // Add keyboard support
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const eventId = card.dataset.eventId;
        if (eventId) {
          openEventModal(eventId);
        }
      }
    });
  });
}

/**
 * Show notification
 * @param {string} message - Notification message
 * @param {string} type - Notification type ('success', 'error', 'info')
 */
function showNotification(message, type = 'info') {
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.style.cssText = `
    position: fixed;
    top: var(--space-4);
    right: var(--space-4);
    background: var(--color-surface);
    border: 1px solid var(--color-white-20);
    border-radius: var(--radius-lg);
    padding: var(--space-4) var(--space-6);
    color: var(--color-text-primary);
    backdrop-filter: blur(20px);
    box-shadow: var(--shadow-lg);
    z-index: var(--z-toast);
    transform: translateX(100%);
    transition: transform var(--transition-normal);
    max-width: 300px;
  `;
  
  notification.textContent = message;
  
  // Add to DOM
  document.body.appendChild(notification);
  
  // Animate in
  setTimeout(() => {
    notification.style.transform = 'translateX(0)';
  }, 100);
  
  // Remove after delay
  setTimeout(() => {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }, 3000);
}

// ====== Performance Optimizations ======

/**
 * Debounce function for search
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Debounce search for better performance
const debouncedSearch = debounce(handleSearch, 300);

// ====== Error Handling ======

/**
 * Global error handler
 */
window.addEventListener('error', (e) => {
  console.error('Global error:', e.error);
  showNotification('An error occurred. Please try again.', 'error');
});

/**
 * Handle unhandled promise rejections
 */
window.addEventListener('unhandledrejection', (e) => {
  console.error('Unhandled promise rejection:', e.reason);
  showNotification('An error occurred. Please try again.', 'error');
});

// ====== Accessibility ======

/**
 * Enhance keyboard navigation
 */
document.addEventListener('keydown', (e) => {
  // Tab key navigation
  if (e.key === 'Tab') {
    document.body.classList.add('keyboard-navigation');
  }
});

/**
 * Remove keyboard navigation class on mouse use
 */
document.addEventListener('mousedown', () => {
  document.body.classList.remove('keyboard-navigation');
});

// ====== Service Worker Registration ======

/**
 * Register service worker for PWA capabilities
 */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((registration) => {
        console.log('SW registered: ', registration);
      })
      .catch((registrationError) => {
        console.log('SW registration failed: ', registrationError);
      });
  });
}

// ====== Export for Testing ======
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    initializeApp,
    renderEvents,
    handleSearch,
    openEventModal,
    closeModal,
    handleContactSubmit
  };
}
