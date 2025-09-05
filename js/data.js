/* ====== EventSphere Data & Utilities ====== */

// ====== Events Data ======
const EVENTS = [
  {
    id: 'techfest-2025',
    name: 'TechFest 2025',
    date: '2025-09-15',
    time: '09:00 - 18:00',
    venue: 'San Francisco Convention Center',
    category: 'Technology',
    short: 'Annual technology festival featuring startups, AI talks, and networking opportunities.',
    full: 'TechFest 2025 brings together innovators, entrepreneurs, and researchers for a day of talks, panels, and networking. Expect hands-on demos, startup showcases, and deep-dive workshops on AI and emerging technologies. Join industry leaders and discover the next big thing in tech.',
    image: 'techfest',
    attendees: 2500,
    price: 'Free',
    tags: ['AI', 'Startups', 'Networking', 'Innovation']
  },
  {
    id: 'music-vibes-night',
    name: 'Music Vibes Night',
    date: '2025-09-25',
    time: '19:00 - 23:30',
    venue: 'Madison Square Garden, New York',
    category: 'Music',
    short: 'A live concert night with global artists and DJs.',
    full: 'Experience an unforgettable night with top global artists and DJs. Expect immersive lightshows, exclusive performances, and VIP lounges. This is the biggest music event of the year, bringing together fans from around the world.',
    image: 'music',
    attendees: 18000,
    price: '$89 - $299',
    tags: ['Live Music', 'DJs', 'Lightshow', 'VIP']
  },
  {
    id: 'global-art-expo',
    name: 'Global Art Expo',
    date: '2025-10-05',
    time: '10:00 - 17:00',
    venue: 'Berlin Art Hall',
    category: 'Art',
    short: 'Contemporary art exhibits, live installations, and artist talks.',
    full: 'A curated exhibition of modern and contemporary art from around the world. Features interactive installations, artist talks, and pop-up galleries. Discover emerging artists and experience art in new and innovative ways.',
    image: 'art',
    attendees: 800,
    price: '$25',
    tags: ['Contemporary Art', 'Installations', 'Artist Talks', 'Exhibition']
  },
  {
    id: 'startup-pitch-night',
    name: 'Startup Pitch Night',
    date: '2025-10-12',
    time: '18:00 - 22:00',
    venue: 'Silicon Valley Startup Hub',
    category: 'Business',
    short: 'Early-stage startups pitch to investors and mentors.',
    full: 'Early-stage startups present to an audience of VCs, angels, and industry mentors. Includes networking sessions and mentorship breakout sessions. This is your chance to discover the next unicorn or get funding for your idea.',
    image: 'startup',
    attendees: 300,
    price: '$150',
    tags: ['Startups', 'Pitching', 'Investors', 'Networking']
  },
  {
    id: 'health-wellness-expo',
    name: 'Health & Wellness Expo',
    date: '2025-11-02',
    time: '09:00 - 16:00',
    venue: 'Dubai World Trade Centre',
    category: 'Health',
    short: 'Workshops on wellness, fitness, and holistic health.',
    full: 'Workshops, product demos, and sessions with health experts focusing on holistic wellbeing and fitness trends. Learn about the latest in health technology, nutrition, and wellness practices from world-renowned experts.',
    image: 'health',
    attendees: 1200,
    price: '$45',
    tags: ['Wellness', 'Fitness', 'Health Tech', 'Nutrition']
  },
  {
    id: 'film-premiere-night',
    name: 'Film Premiere Night',
    date: '2025-11-20',
    time: '20:00 - 23:00',
    venue: 'Odeon Cinema, London',
    category: 'Entertainment',
    short: 'Red-carpet premiere and after-party for an indie film.',
    full: 'Join the red-carpet premiere, Q&A with the director, and an exclusive after-party with cast and crew. Experience the magic of cinema and meet the creative minds behind this groundbreaking indie film.',
    image: 'film',
    attendees: 500,
    price: '$75',
    tags: ['Film', 'Premiere', 'Red Carpet', 'After Party']
  },
  {
    id: 'ai-innovation-summit',
    name: 'AI Innovation Summit',
    date: '2025-12-10',
    time: '08:00 - 17:00',
    venue: 'Singapore Marina Bay Sands',
    category: 'Technology',
    short: 'Global AI leaders discuss the future of artificial intelligence.',
    full: 'Join the world\'s leading AI researchers, entrepreneurs, and policymakers for a comprehensive discussion on the future of artificial intelligence. Explore cutting-edge AI applications, ethical considerations, and industry transformations.',
    image: 'ai',
    attendees: 1500,
    price: '$299',
    tags: ['AI', 'Innovation', 'Research', 'Future Tech']
  },
  {
    id: 'sustainable-future-conference',
    name: 'Sustainable Future Conference',
    date: '2025-12-15',
    time: '09:00 - 18:00',
    venue: 'Stockholm Conference Center',
    category: 'Environment',
    short: 'Solutions for climate change and sustainable development.',
    full: 'Explore innovative solutions for climate change and sustainable development. Learn from environmental experts, discover green technologies, and network with sustainability leaders. Help shape a better future for our planet.',
    image: 'sustainability',
    attendees: 600,
    price: '$120',
    tags: ['Sustainability', 'Climate Change', 'Green Tech', 'Environment']
  }
];

// ====== Categories ======
const CATEGORIES = [
  { id: 'all', name: 'All Events', icon: '🎯' },
  { id: 'technology', name: 'Technology', icon: '💻' },
  { id: 'music', name: 'Music', icon: '🎵' },
  { id: 'art', name: 'Art', icon: '🎨' },
  { id: 'business', name: 'Business', icon: '💼' },
  { id: 'health', name: 'Health', icon: '🏥' },
  { id: 'entertainment', name: 'Entertainment', icon: '🎬' },
  { id: 'environment', name: 'Environment', icon: '🌱' }
];

// ====== Utility Functions ======

/**
 * Format date from YYYY-MM-DD to readable format
 * @param {string} dateString - Date in YYYY-MM-DD format
 * @returns {string} Formatted date string
 */
function formatDate(dateString) {
  try {
    const date = new Date(dateString);
    const options = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return date.toLocaleDateString('en-US', options);
  } catch (error) {
    console.error('Error formatting date:', error);
    return dateString;
  }
}

/**
 * Format time for display
 * @param {string} timeString - Time string
 * @returns {string} Formatted time
 */
function formatTime(timeString) {
  return timeString;
}

/**
 * Get relative time (e.g., "in 2 days", "yesterday")
 * @param {string} dateString - Date in YYYY-MM-DD format
 * @returns {string} Relative time string
 */
function getRelativeTime(dateString) {
  try {
    const eventDate = new Date(dateString);
    const now = new Date();
    const diffTime = eventDate - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      return 'Past';
    } else if (diffDays === 0) {
      return 'Today';
    } else if (diffDays === 1) {
      return 'Tomorrow';
    } else if (diffDays < 7) {
      return `in ${diffDays} days`;
    } else if (diffDays < 30) {
      const weeks = Math.ceil(diffDays / 7);
      return `in ${weeks} week${weeks > 1 ? 's' : ''}`;
    } else {
      const months = Math.ceil(diffDays / 30);
      return `in ${months} month${months > 1 ? 's' : ''}`;
    }
  } catch (error) {
    console.error('Error calculating relative time:', error);
    return '';
  }
}

/**
 * Get event status based on date
 * @param {string} dateString - Date in YYYY-MM-DD format
 * @returns {string} Event status
 */
function getEventStatus(dateString) {
  try {
    const eventDate = new Date(dateString);
    const now = new Date();
    const diffTime = eventDate - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      return 'past';
    } else if (diffDays === 0) {
      return 'today';
    } else if (diffDays <= 7) {
      return 'upcoming';
    } else {
      return 'future';
    }
  } catch (error) {
    console.error('Error calculating event status:', error);
    return 'unknown';
  }
}

/**
 * Filter events by search query
 * @param {Array} events - Array of events
 * @param {string} query - Search query
 * @returns {Array} Filtered events
 */
function filterEventsByQuery(events, query) {
  if (!query || query.trim() === '') {
    return events;
  }
  
  const searchTerm = query.toLowerCase().trim();
  
  return events.filter(event => {
    return (
      event.name.toLowerCase().includes(searchTerm) ||
      event.short.toLowerCase().includes(searchTerm) ||
      event.venue.toLowerCase().includes(searchTerm) ||
      event.category.toLowerCase().includes(searchTerm) ||
      event.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );
  });
}

/**
 * Filter events by category
 * @param {Array} events - Array of events
 * @param {string} category - Category to filter by
 * @returns {Array} Filtered events
 */
function filterEventsByCategory(events, category) {
  if (!category || category === 'all') {
    return events;
  }
  
  return events.filter(event => 
    event.category.toLowerCase() === category.toLowerCase()
  );
}

/**
 * Sort events by date
 * @param {Array} events - Array of events
 * @param {string} order - Sort order ('asc' or 'desc')
 * @returns {Array} Sorted events
 */
function sortEventsByDate(events, order = 'asc') {
  return [...events].sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    
    if (order === 'asc') {
      return dateA - dateB;
    } else {
      return dateB - dateA;
    }
  });
}

/**
 * Get upcoming events (next 30 days)
 * @param {Array} events - Array of events
 * @returns {Array} Upcoming events
 */
function getUpcomingEvents(events) {
  const now = new Date();
  const thirtyDaysFromNow = new Date();
  thirtyDaysFromNow.setDate(now.getDate() + 30);
  
  return events.filter(event => {
    const eventDate = new Date(event.date);
    return eventDate >= now && eventDate <= thirtyDaysFromNow;
  });
}

/**
 * Get featured events (random selection)
 * @param {Array} events - Array of events
 * @param {number} count - Number of featured events to return
 * @returns {Array} Featured events
 */
function getFeaturedEvents(events, count = 3) {
  const shuffled = [...events].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

/**
 * Generate gradient for event card
 * @param {string} eventId - Event ID
 * @returns {string} CSS gradient string
 */
function generateEventGradient(eventId) {
  const gradients = [
    'linear-gradient(135deg, #6366f1, #8b5cf6)',
    'linear-gradient(135deg, #8b5cf6, #06b6d4)',
    'linear-gradient(135deg, #06b6d4, #f59e0b)',
    'linear-gradient(135deg, #f59e0b, #ef4444)',
    'linear-gradient(135deg, #ef4444, #10b981)',
    'linear-gradient(135deg, #10b981, #3b82f6)',
    'linear-gradient(135deg, #3b82f6, #8b5cf6)',
    'linear-gradient(135deg, #8b5cf6, #06b6d4)'
  ];
  
  // Use event ID to consistently assign gradients
  const index = eventId.charCodeAt(0) % gradients.length;
  return gradients[index];
}

/**
 * Format price for display
 * @param {string} price - Price string
 * @returns {string} Formatted price
 */
function formatPrice(price) {
  if (price === 'Free') {
    return 'Free';
  }
  
  // Handle price ranges
  if (price.includes('-')) {
    const [min, max] = price.split('-').map(p => p.trim());
    return `${min} - ${max}`;
  }
  
  return price;
}

/**
 * Get event statistics
 * @returns {Object} Event statistics
 */
function getEventStats() {
  const totalEvents = EVENTS.length;
  const upcomingEvents = getUpcomingEvents(EVENTS).length;
  const categories = [...new Set(EVENTS.map(event => event.category))].length;
  const totalAttendees = EVENTS.reduce((sum, event) => sum + event.attendees, 0);
  
  return {
    totalEvents,
    upcomingEvents,
    categories,
    totalAttendees
  };
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    EVENTS,
    CATEGORIES,
    formatDate,
    formatTime,
    getRelativeTime,
    getEventStatus,
    filterEventsByQuery,
    filterEventsByCategory,
    sortEventsByDate,
    getUpcomingEvents,
    getFeaturedEvents,
    generateEventGradient,
    formatPrice,
    getEventStats
  };
}
