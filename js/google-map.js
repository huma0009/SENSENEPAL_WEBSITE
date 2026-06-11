// SENSENEPAL - Google Maps with Custom Pins
let map;
let markers = [];
let currentInfoWindow = null;

// Map center (Nepal)
const nepalCenter = { lat: 28.3949, lng: 84.1240 };

// Category colors for pins
const categoryColors = {
    adventure: '#E76F51',
    nature: '#2A9D8F',
    festivals: '#E9C46A',
    heritage: '#8B4513',
    lifestyle: '#F4A261',
    sports: '#1E90FF',
    entertainment: '#FFD700',
    literature: '#9B59B6'
};

// Pin data (will come from API, using sample for now)
const pinData = [
    // Heritage
    { title: "Kathmandu Durbar Square", category: "heritage", lat: 27.7040, lng: 85.3080, desc: "UNESCO site - Living Goddess Kumari", link: "/pages/heritage.html" },
    { title: "Patan Durbar Square", category: "heritage", lat: 27.6730, lng: 85.3260, desc: "City of fine arts - Krishna Mandir", link: "/pages/heritage.html" },
    { title: "Bhaktapur Durbar Square", category: "heritage", lat: 27.6720, lng: 85.4280, desc: "Best preserved durbar square", link: "/pages/heritage.html" },
    { title: "Swayambhunath Stupa", category: "heritage", lat: 27.7150, lng: 85.2900, desc: "Monkey Temple - Kathmandu views", link: "/pages/heritage.html" },
    { title: "Boudhanath Stupa", category: "heritage", lat: 27.7220, lng: 85.3620, desc: "One of largest stupas in world", link: "/pages/heritage.html" },
    { title: "Pashupatinath Temple", category: "heritage", lat: 27.7100, lng: 85.3480, desc: "Nepal's holiest Hindu temple", link: "/pages/heritage.html" },
    { title: "Lumbini", category: "heritage", lat: 27.4680, lng: 83.2760, desc: "Birthplace of Lord Buddha", link: "/pages/heritage.html" },
    // Nature
    { title: "Chitwan National Park", category: "nature", lat: 27.5570, lng: 84.4840, desc: "Rhinos, tigers, and elephants", link: "/pages/nature.html" },
    { title: "Phewa Lake", category: "nature", lat: 28.2100, lng: 83.9500, desc: "Annapurna reflection in Pokhara", link: "/pages/nature.html" },
    { title: "Nagarkot Viewpoint", category: "nature", lat: 27.7200, lng: 85.5200, desc: "Sunrise view of Everest", link: "/pages/nature.html" },
    { title: "Rara Lake", category: "nature", lat: 29.5300, lng: 82.0900, desc: "Nepal's largest and deepest lake", link: "/pages/nature.html" },
    // Adventure
    { title: "Everest Base Camp", category: "adventure", lat: 27.9870, lng: 86.9250, desc: "Trek to the roof of the world", link: "/pages/adventure.html" },
    { title: "Annapurna Circuit", category: "adventure", lat: 28.2110, lng: 83.9670, desc: "Classic Himalayan trek", link: "/pages/adventure.html" },
    { title: "Paragliding Pokhara", category: "adventure", lat: 28.2100, lng: 83.9600, desc: "Soar over Phewa Lake", link: "/pages/adventure.html" },
    // Festivals
    { title: "Indra Jatra", category: "festivals", lat: 27.7040, lng: 85.3080, desc: "Chariot festival - Living Goddess", link: "/pages/festivals.html" },
    { title: "Holi - Pokhara", category: "festivals", lat: 28.2100, lng: 83.9600, desc: "Festival of colors", link: "/pages/festivals.html" },
    { title: "Dashain", category: "festivals", lat: 27.7000, lng: 85.3500, desc: "Nepal's biggest festival", link: "/pages/festivals.html" },
    { title: "Tihar", category: "festivals", lat: 27.7000, lng: 85.3500, desc: "Festival of lights", link: "/pages/festivals.html" }
];

// Initialize map
function initMap() {
    map = new google.maps.Map(document.getElementById('nepal-map'), {
        center: nepalCenter,
        zoom: 7,
        mapId: 'SENSENEPAL_MAP',
        gestureHandling: 'cooperative', // Prevents zoom on scroll - only zooms when clicking map
        zoomControl: true,
        mapTypeControl: false,
        fullscreenControl: true,
        streetViewControl: false,
        styles: [
            {
                featureType: 'poi',
                elementType: 'labels',
                stylers: [{ visibility: 'off' }]
            }
        ]
    });
    
    // Add markers
    addMarkers();
}

// Create custom marker
function createCustomMarker(lat, lng, color, title) {
    const markerHtml = `
        <div class="custom-marker" style="
            width: 12px;
            height: 12px;
            background-color: ${color};
            border-radius: 50%;
            border: 2px solid white;
            box-shadow: 0 1px 3px rgba(0,0,0,0.3);
            transition: all 0.2s ease;
            cursor: pointer;
        "></div>
    `;
    
    return new google.maps.Marker({
        position: { lat: lat, lng: lng },
        map: map,
        title: title,
        icon: {
            url: `data:image/svg+xml,${encodeURIComponent(`
                <svg width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="8" cy="8" r="6" fill="${color}" stroke="white" stroke-width="2" />
                </svg>
            `)}`,
            scaledSize: new google.maps.Size(16, 16),
            anchor: new google.maps.Point(8, 8)
        }
    });
}

// Add all markers to map
function addMarkers() {
    pinData.forEach(pin => {
        const color = categoryColors[pin.category] || '#E76F51';
        
        const marker = createCustomMarker(pin.lat, pin.lng, color, pin.title);
        
        // Store category and data on marker
        marker.category = pin.category;
        marker.pinData = pin;
        
        // Create info window content
        const infoContent = `
            <div style="min-width: 180px; font-family: 'Inter', sans-serif;">
                <div style="font-weight: 600; font-size: 14px; margin-bottom: 4px;">${pin.title}</div>
                <div style="color: ${color}; font-size: 11px; margin-bottom: 8px;">📍 ${pin.category}</div>
                <div style="font-size: 12px; color: #555; margin-bottom: 10px;">${pin.desc}</div>
                <a href="${pin.link}" style="display: inline-block; background: ${color}; color: white; padding: 4px 12px; border-radius: 20px; text-decoration: none; font-size: 11px;">Explore →</a>
            </div>
        `;
        
        const infoWindow = new google.maps.InfoWindow({
            content: infoContent
        });
        
        marker.addListener('mouseover', () => {
            if (currentInfoWindow) {
                currentInfoWindow.close();
            }
            infoWindow.open(map, marker);
            currentInfoWindow = infoWindow;
        });
        
        marker.addListener('mouseout', () => {
            setTimeout(() => {
                if (currentInfoWindow === infoWindow) {
                    infoWindow.close();
                    currentInfoWindow = null;
                }
            }, 300);
        });
        
        markers.push(marker);
    });
}

// Filter markers by category
function filterMarkers(category) {
    markers.forEach(marker => {
        if (category === 'all' || marker.category === category) {
            marker.setVisible(true);
        } else {
            marker.setVisible(false);
        }
    });
}

// Category card click handlers
document.addEventListener('DOMContentLoaded', () => {
    // Category cards
    document.querySelectorAll('.category-grid-card').forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            filterMarkers(category);
            
            // Update active state on category chips
            document.querySelectorAll('.category-chip').forEach(chip => {
                if (chip.dataset.category === category) {
                    chip.classList.add('active');
                } else {
                    chip.classList.remove('active');
                }
            });
        });
    });
});

// Expand/Collapse categories
const expandBtn = document.getElementById('expandCategoriesBtn');
const extendedGrid = document.getElementById('extendedCategories');

if (expandBtn && extendedGrid) {
    expandBtn.addEventListener('click', () => {
        if (extendedGrid.style.display === 'none') {
            extendedGrid.style.display = 'grid';
            expandBtn.textContent = '− Show Less';
        } else {
            extendedGrid.style.display = 'none';
            expandBtn.textContent = '+ 4 More Categories';
        }
    });
}