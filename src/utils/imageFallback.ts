/**
 * Centralized Category Image Fallback Utility & Publication Date Formatter
 * Provides distinct, high-resolution royalty-free imagery tailored per news desk
 * Used when an external news dispatch has no image or fails to load.
 */

export const CATEGORY_FALLBACK_IMAGES: Record<string, string[]> = {
  'India': [
    'https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=1200&q=80', // India gate
    'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=80', // Taj / Monument
    'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=80', // Delhi
    'https://images.unsplash.com/photo-1506461883276-594a12b11cf3?auto=format&fit=crop&w=1200&q=80'
  ],
  'Telangana': [
    'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80', // Charminar
    'https://images.unsplash.com/photo-1572445271230-a78b5944a659?auto=format&fit=crop&w=1200&q=80', // Hyderabad skyline
    'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=80', // T-Hub tech
    'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80'
  ],
  'Andhra Pradesh': [
    'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80', // Vizag coast
    'https://images.unsplash.com/photo-1588416936097-41850ab3d86d?auto=format&fit=crop&w=1200&q=80', // Amaravati infra
    'https://images.unsplash.com/photo-1606214174585-fe31582dc6ee?auto=format&fit=crop&w=1200&q=80', // Coastal Andhra
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80'
  ],
  'Technology': [
    'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80', // Microchip
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80', // Global data
    'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80', // Code matrix
    'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80'  // Cybersecurity
  ],
  'AI': [
    'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80', // Generative AI
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80', // Neural flow
    'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80', // AI head
    'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=1200&q=80'  // Robot / AI
  ],
  'World': [
    'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80', // World map
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80', // Earth
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80', // Financial skyline
    'https://images.unsplash.com/photo-1444723121867-7a241cacace9?auto=format&fit=crop&w=1200&q=80'
  ],
  'Politics': [
    'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80', // Parliament
    'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1200&q=80', // Capitol / Governance
    'https://images.unsplash.com/photo-1575320181282-9afab399332c?auto=format&fit=crop&w=1200&q=80', // Podium
    'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=1200&q=80'
  ],
  'Business': [
    'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80', // Stock chart
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80', // Skyscrapers
    'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=1200&q=80', // Market terminal
    'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80'
  ],
  'Science': [
    'https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=1200&q=80', // Deep space
    'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80', // Laboratory
    'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80', // Quantum tech
    'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1200&q=80'  // Space station
  ],
  'Sports': [
    'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80', // Stadium
    'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80', // Cricket
    'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80', // Athletics
    'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80'  // Football
  ],
  'Entertainment': [
    'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=80', // Cinema production
    'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80', // Concert stage
    'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80', // Music
    'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?auto=format&fit=crop&w=1200&q=80'  // Streaming
  ],
  'Health': [
    'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1200&q=80', // Stethoscope
    'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80', // Medical consultation
    'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1200&q=80', // Pharmacy research
    'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1200&q=80'  // Surgery / Biotech
  ],
  'Education': [
    'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80', // University campus
    'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80', // Classroom
    'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80', // Research lab
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80'  // Digital learning
  ],
  'Yoga': [
    'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1200&q=80', // Asana pose at sunrise
    'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80', // Meditation in nature
    'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80', // Mindful balance
    'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?auto=format&fit=crop&w=1200&q=80'  // Rishikesh yoga
  ],
  'All': [
    'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80', // Newsroom
    'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=1200&q=80', // Newspaper / Press
    'https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1200&q=80', // Global wire
    'https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?auto=format&fit=crop&w=1200&q=80'
  ]
};

const DEFAULT_GLOBAL_FALLBACK = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80';

/**
 * Returns a high quality category-specific fallback image
 */
export function getCategoryFallbackImage(category?: string, index: number = 0): string {
  if (!category) return DEFAULT_GLOBAL_FALLBACK;
  
  const cleanCat = category.trim();
  const list = CATEGORY_FALLBACK_IMAGES[cleanCat] || 
               CATEGORY_FALLBACK_IMAGES[cleanCat.toLowerCase()] || 
               CATEGORY_FALLBACK_IMAGES['All'];

  if (Array.isArray(list) && list.length > 0) {
    const idx = Math.abs(index) % list.length;
    return list[idx];
  }

  return DEFAULT_GLOBAL_FALLBACK;
}

/**
 * Validates if an image URL string is present and valid HTTP(S) or data URI
 */
export function isValidImageUrl(url?: string | null): boolean {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (trimmed.length < 10) return false;
  if (trimmed.includes('undefined') || trimmed.includes('null')) return false;
  return trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('data:image/');
}

/**
 * Returns safe image URL for an article, choosing article's exact image first,
 * then falling back to category-specific fallback
 */
export function getSafeArticleImageUrl(
  article?: { imageUrl?: string; image?: string; category?: string; secondaryCategory?: string } | null,
  index: number = 0
): string {
  if (!article) return DEFAULT_GLOBAL_FALLBACK;
  if (isValidImageUrl(article.imageUrl)) {
    return article.imageUrl!.trim();
  }
  if (isValidImageUrl(article.image)) {
    return article.image!.trim();
  }
  return getCategoryFallbackImage(article.category || article.secondaryCategory, index);
}

/**
 * Formats publishedAt date/time accurately based on genuine timestamp or ISO string.
 * Never displays "Just now" for old, sample, or cached articles.
 */
export function formatArticlePublishedDate(
  publishedAt?: string,
  publishedTimestamp?: number
): string {
  // 1. If valid numeric timestamp is provided, calculate exact difference
  if (publishedTimestamp && !isNaN(publishedTimestamp) && publishedTimestamp > 0) {
    const diffMs = Date.now() - publishedTimestamp;
    const diffMinutes = Math.floor(diffMs / 60000);

    if (diffMinutes < 0) {
      return '1m ago';
    } else if (diffMinutes <= 2) {
      return 'Just now';
    } else if (diffMinutes < 60) {
      return `${diffMinutes}m ago`;
    } else if (diffMinutes < 60 * 24) {
      const hours = Math.floor(diffMinutes / 60);
      return `${hours}h ago`;
    } else if (diffMinutes < 60 * 24 * 7) {
      const days = Math.floor(diffMinutes / (60 * 24));
      return `${days}d ago`;
    } else if (diffMinutes < 60 * 24 * 30) {
      const weeks = Math.floor(diffMinutes / (60 * 24 * 7));
      return `${weeks}w ago`;
    } else {
      const d = new Date(publishedTimestamp);
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      return `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
    }
  }

  // 2. If string publishedAt is provided
  if (publishedAt) {
    const trimmed = publishedAt.trim();
    if (trimmed === 'Just now') {
      return 'Recently';
    }
    // If it's already a relative format like "15m ago", "2h ago", "3d ago", preserve it
    if (/^\d+\s*(m|h|d|w|mo|y)\s*ago$/i.test(trimmed)) {
      return trimmed;
    }
    const parsed = new Date(trimmed).getTime();
    if (!isNaN(parsed) && parsed > 0) {
      return formatArticlePublishedDate(undefined, parsed);
    }
    return trimmed;
  }

  return 'Recently';
}

