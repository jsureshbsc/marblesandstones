const CACHE_NAME = 'sri-krishna-stones-v2';
const RUNTIME_CACHE = 'runtime-cache';

// Assets to cache immediately on install
const PRECACHE_ASSETS = [
  '/',
  '/index.html',
  '/about.html',
  '/gallery.html',
  '/contact.html',
  '/style.css',
  '/script.js',
  '/manifest.json',
  '/service-worker.js',
  
  // Images
  '/images/products/italian-marble.jpg',
  '/images/products/granite.jpg',
  '/images/products/floor-tiles.jpg',
  '/images/products/wall-tiles.jpg',
  '/images/products/bathroom-tiles.jpg',
  '/images/products/outdoor-tiles.jpg',
  
  // Icons
  '/images/icons/icon-72x72.png',
  '/images/icons/icon-192x192.png',
  '/images/icons/icon-512x512.png',
  
  // External resources
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
  'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600&display=swap',
  'https://fonts.googleapis.com/css2?family=Hind+Madurai:wght@300;400;500;600;700&display=swap'
];

// Install event - cache assets
self.addEventListener('install', event => {
  console.log('[Service Worker] Installing...');
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('[Service Worker] Caching app shell');
        return cache.addAll(PRECACHE_ASSETS);
      })
      .then(() => {
        console.log('[Service Worker] Install completed');
        return self.skipWaiting();
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
  console.log('[Service Worker] Activating...');
  
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME && cacheName !== RUNTIME_CACHE) {
            console.log('[Service Worker] Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => {
      console.log('[Service Worker] Activation completed');
      return self.clients.claim();
    })
  );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', event => {
  // Skip non-GET requests and Chrome extensions
  if (event.request.method !== 'GET' || 
      event.request.url.startsWith('chrome-extension://')) {
    return;
  }

  // Handle API calls differently
  if (event.request.url.includes('/api/')) {
    event.respondWith(networkFirst(event.request));
    return;
  }

  // For HTML pages, use network first strategy
  if (event.request.headers.get('accept').includes('text/html')) {
    event.respondWith(
      networkFirst(event.request).catch(() => {
        return caches.match('/offline.html') || 
               caches.match('/index.html');
      })
    );
    return;
  }

  // For assets, use cache first strategy
  event.respondWith(
    cacheFirst(event.request).catch(() => {
      // If not in cache and network fails, return offline image
      if (event.request.destination === 'image') {
        return caches.match('/images/offline.jpg');
      }
      return new Response('Offline content not available', {
        status: 503,
        statusText: 'Service Unavailable'
      });
    })
  );
});

// Cache First Strategy
async function cacheFirst(request) {
  const cachedResponse = await caches.match(request);
  if (cachedResponse) {
    return cachedResponse;
  }

  try {
    const networkResponse = await fetch(request);
    
    // Don't cache if not successful
    if (!networkResponse || networkResponse.status !== 200) {
      return networkResponse;
    }

    // Cache the new response
    const cache = await caches.open(CACHE_NAME);
    cache.put(request, networkResponse.clone());
    
    return networkResponse;
  } catch (error) {
    throw error;
  }
}

// Network First Strategy
async function networkFirst(request) {
  try {
    const networkResponse = await fetch(request);
    
    // Cache successful responses
    if (networkResponse && networkResponse.status === 200) {
      const cache = await caches.open(RUNTIME_CACHE);
      cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
  } catch (error) {
    // Network failed, try cache
    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }
    throw error;
  }
}

// Background Sync for form submissions
self.addEventListener('sync', event => {
  if (event.tag === 'submit-enquiry') {
    console.log('[Service Worker] Background sync for enquiry');
    event.waitUntil(syncEnquiries());
  }
});

async function syncEnquiries() {
  const db = await openEnquiryDB();
  const enquiries = await getAllEnquiries(db);
  
  for (const enquiry of enquiries) {
    try {
      await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(enquiry)
      });
      
      // Remove from IndexedDB if successful
      await deleteEnquiry(db, enquiry.id);
    } catch (error) {
      console.error('Failed to sync enquiry:', error);
    }
  }
}

// Push Notification Support
self.addEventListener('push', event => {
  console.log('[Service Worker] Push received');
  
  const data = event.data ? event.data.json() : {};
  
  const options = {
    body: data.body || 'New update from Sri Krishna Stones',
    icon: '/images/icons/icon-192x192.png',
    badge: '/images/icons/badge-72x72.png',
    vibrate: [200, 100, 200],
    data: {
      url: data.url || '/'
    },
    actions: [
      {
        action: 'view',
        title: 'View'
      },
      {
        action: 'close',
        title: 'Close'
      }
    ]
  };
  
  event.waitUntil(
    self.registration.showNotification(
      data.title || 'Sri Krishna Stones',
      options
    )
  );
});

self.addEventListener('notificationclick', event => {
  console.log('[Service Worker] Notification click');
  
  event.notification.close();
  
  if (event.action === 'view') {
    event.waitUntil(
      clients.openWindow(event.notification.data.url)
    );
  }
});

// IndexedDB for offline data storage
function openEnquiryDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('enquiries-db', 1);
    
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
    
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains('enquiries')) {
        const store = db.createObjectStore('enquiries', { keyPath: 'id' });
        store.createIndex('timestamp', 'timestamp');
      }
    };
  });
}

function saveEnquiry(enquiry) {
  return openEnquiryDB().then(db => {
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(['enquiries'], 'readwrite');
      const store = transaction.objectStore('enquiries');
      
      enquiry.id = Date.now();
      enquiry.timestamp = new Date().toISOString();
      
      const request = store.add(enquiry);
      
      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        // Register for background sync
        if ('sync' in self.registration) {
          self.registration.sync.register('submit-enquiry');
        }
        resolve(request.result);
      };
    });
  });
}

function getAllEnquiries(db) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['enquiries'], 'readonly');
    const store = transaction.objectStore('enquiries');
    const request = store.getAll();
    
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
  });
}

function deleteEnquiry(db, id) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['enquiries'], 'readwrite');
    const store = transaction.objectStore('enquiries');
    const request = store.delete(id);
    
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve();
  });
}

// Periodic Background Sync
if ('periodicSync' in self.registration) {
  self.addEventListener('periodicsync', event => {
    if (event.tag === 'update-content') {
      console.log('[Service Worker] Periodic sync');
      event.waitUntil(updateContent());
    }
  });
}

async function updateContent() {
  const cache = await caches.open(CACHE_NAME);
  const requests = PRECACHE_ASSETS.map(url => new Request(url));
  
  for (const request of requests) {
    try {
      const response = await fetch(request);
      if (response.ok) {
        await cache.put(request, response);
      }
    } catch (error) {
      console.error('Failed to update:', request.url, error);
    }
  }
}

// Handle offline detection
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});