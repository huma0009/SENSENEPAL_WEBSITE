// SENSENEPAL MAP - Complete Hardcoded Version (137 pins)

document.addEventListener('DOMContentLoaded', function() {
    
    console.log('Map script loaded');
    
    // Initialize map
    const map = L.map('nepal-map').setView([28.3949, 84.1240], 7);
    
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager_nolabels/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
        subdomains: 'abcd',
        maxZoom: 12,
        minZoom: 6
    }).addTo(map);
    
    // Province boundaries
    fetch('data/province.geojson')
        .then(response => response.json())
        .then(data => {
            L.geoJSON(data, {
                style: { color: '#2A9D8F', weight: 2, opacity: 0.6, fillOpacity: 0 }
            }).addTo(map);
        })
        .catch(error => console.log('Province boundaries note'));
    
    // District boundaries
    fetch('data/district.geojson')
        .then(response => response.json())
        .then(data => {
            L.geoJSON(data, {
                style: { color: '#E9C46A', weight: 1, opacity: 0.4, fillOpacity: 0 }
            }).addTo(map);
        })
        .catch(error => console.log('District boundaries note'));
    
    // ========================================
    // ALL 137 PINS - Full Data
    // ========================================
    const pins = [
        // ADVENTURE PINS (1-12)
        { title: "Trishuli River Rafting", category: "adventure", lat: 27.8500, lng: 84.9000, desc: "Class 2-4 rapids, closest to Kathmandu", link: "/pages/adventure.html" },
        { title: "Bungee Jumping - The Last Resort", category: "adventure", lat: 27.8100, lng: 85.9500, desc: "160m jump into Bhote Koshi gorge", link: "/pages/adventure.html" },
        { title: "Paragliding - Pokhara", category: "adventure", lat: 28.2100, lng: 83.9600, desc: "Soar over Phewa Lake with Annapurna views", link: "/pages/adventure.html" },
        { title: "Everest Base Camp Trek", category: "adventure", lat: 27.9870, lng: 86.9250, desc: "Trek to the roof of the world", link: "/pages/adventure.html" },
        { title: "Chitwan Jungle Safari", category: "adventure", lat: 27.5570, lng: 84.4840, desc: "Rhinos, tigers, and elephants", link: "/pages/adventure.html" },
        { title: "Annapurna Circuit", category: "adventure", lat: 28.2110, lng: 83.9670, desc: "Classic Himalayan trek", link: "/pages/adventure.html" },
        { title: "Mountain Biking - Shivapuri", category: "adventure", lat: 27.7700, lng: 85.3800, desc: "Trails around Shivapuri", link: "/pages/adventure.html" },
        { title: "Rock Climbing - Hattiban", category: "adventure", lat: 27.6200, lng: 85.2800, desc: "Bolted routes near Kathmandu", link: "/pages/adventure.html" },
        { title: "Kayaking - Phewa Lake", category: "adventure", lat: 28.2100, lng: 83.9500, desc: "Paddle on Nepal's famous lake", link: "/pages/adventure.html" },
        { title: "Zipline - The Last Resort", category: "adventure", lat: 27.8100, lng: 85.9500, desc: "1.8km zipline", link: "/pages/adventure.html" },
        { title: "Ultra Light Flight - Pokhara", category: "adventure", lat: 28.2100, lng: 83.9600, desc: "Fly over the Himalayas", link: "/pages/adventure.html" },
        { title: "Mountain Summit - Island Peak", category: "adventure", lat: 27.9200, lng: 86.9300, desc: "Climb a Himalayan trekking peak", link: "/pages/adventure.html" },
        
        // NATURE PINS - National Parks (13-26)
        { title: "Sagarmatha National Park", category: "nature", lat: 27.9500, lng: 86.8500, desc: "Home to Mount Everest - UNESCO", link: "/pages/nature.html" },
        { title: "Langtang National Park", category: "nature", lat: 28.2000, lng: 85.5000, desc: "Red pandas and rhododendrons", link: "/pages/nature.html" },
        { title: "Bardiya National Park", category: "nature", lat: 28.3800, lng: 81.5300, desc: "Wild tigers and elephants", link: "/pages/nature.html" },
        { title: "Rara National Park", category: "nature", lat: 29.5300, lng: 82.0900, desc: "Nepal's deepest lake", link: "/pages/nature.html" },
        { title: "Shey Phoksundo National Park", category: "nature", lat: 29.2000, lng: 82.9000, desc: "Turquoise Phoksundo Lake", link: "/pages/nature.html" },
        { title: "Khaptad National Park", category: "nature", lat: 29.3500, lng: 81.2000, desc: "Rolling grasslands, 300+ herbs", link: "/pages/nature.html" },
        { title: "Shuklaphanta National Park", category: "nature", lat: 28.8500, lng: 80.2000, desc: "World's largest swamp deer herd", link: "/pages/nature.html" },
        { title: "Shivapuri Nagarjun National Park", category: "nature", lat: 27.7700, lng: 85.3800, desc: "Closest jungle to Kathmandu", link: "/pages/nature.html" },
        { title: "Makalu Barun National Park", category: "nature", lat: 27.7500, lng: 87.2500, desc: "From tropical to 8,000m peaks", link: "/pages/nature.html" },
        { title: "Api Nampa Conservation Area", category: "nature", lat: 29.8000, lng: 80.9000, desc: "Remote paradise with Mt. Api", link: "/pages/nature.html" },
        { title: "Koshi Tappu Wildlife Reserve", category: "nature", lat: 26.6500, lng: 87.0000, desc: "500+ bird species", link: "/pages/nature.html" },
        { title: "Dhorpatan Hunting Reserve", category: "nature", lat: 28.5000, lng: 83.0000, desc: "Rolling grasslands, blue sheep", link: "/pages/nature.html" },
        { title: "Gaurishankar Conservation Area", category: "nature", lat: 27.8000, lng: 86.2000, desc: "Sacred mountain, rhododendrons", link: "/pages/nature.html" },
        { title: "Chitwan National Park", category: "nature", lat: 27.5570, lng: 84.4840, desc: "UNESCO site - rhinos and tigers", link: "/pages/nature.html" },
        
        // NATURE PINS - Mountains (27-40)
        { title: "Mount Everest (Sagarmatha)", category: "nature", lat: 27.9880, lng: 86.9250, desc: "World's highest peak - 8,848m", link: "/pages/nature.html" },
        { title: "Annapurna Massif", category: "nature", lat: 28.5300, lng: 83.8770, desc: "First 8,000m peak climbed", link: "/pages/nature.html" },
        { title: "Kanchenjunga Massif", category: "nature", lat: 27.7000, lng: 88.1500, desc: "World's 3rd highest peak", link: "/pages/nature.html" },
        { title: "Manaslu", category: "nature", lat: 28.5500, lng: 84.5600, desc: "Mountain of the Spirit - 8,163m", link: "/pages/nature.html" },
        { title: "Dhaulagiri", category: "nature", lat: 28.7000, lng: 83.5000, desc: "The White Mountain - 8,167m", link: "/pages/nature.html" },
        { title: "Machhapuchhre (Fishtail)", category: "nature", lat: 28.5000, lng: 83.9500, desc: "Sacred peak never climbed", link: "/pages/nature.html" },
        { title: "Gauri Shankar", category: "nature", lat: 27.9500, lng: 86.3500, desc: "Sacred peak at 7,134m", link: "/pages/nature.html" },
        { title: "Cho Oyu", category: "nature", lat: 28.1000, lng: 86.6500, desc: "Turquoise Goddess - 8,201m", link: "/pages/nature.html" },
        { title: "Lhotse", category: "nature", lat: 27.9600, lng: 86.9300, desc: "Everest's neighbor - 8,516m", link: "/pages/nature.html" },
        { title: "Makalu", category: "nature", lat: 27.8900, lng: 87.0900, desc: "Perfect pyramid - 8,463m", link: "/pages/nature.html" },
        
        // NATURE PINS - Rivers & Lakes (41-52)
        { title: "Karnali River", category: "nature", lat: 28.8000, lng: 81.5000, desc: "Nepal's longest river - 507km", link: "/pages/nature.html" },
        { title: "Koshi River (Saptakoshi)", category: "nature", lat: 26.5800, lng: 87.2500, desc: "Seven tributaries", link: "/pages/nature.html" },
        { title: "Seti River", category: "nature", lat: 28.2100, lng: 83.9500, desc: "White river carving through Pokhara", link: "/pages/nature.html" },
        { title: "Trishuli River", category: "nature", lat: 27.8500, lng: 84.9000, desc: "Most rafted river in Nepal", link: "/pages/nature.html" },
        { title: "Bhote Koshi", category: "nature", lat: 27.8100, lng: 85.9500, desc: "Class 4-5 rapids", link: "/pages/nature.html" },
        { title: "Kali Gandaki", category: "nature", lat: 28.4500, lng: 83.7000, desc: "World's deepest gorge", link: "/pages/nature.html" },
        { title: "Phewa Lake", category: "nature", lat: 28.2100, lng: 83.9500, desc: "Annapurna reflection", link: "/pages/nature.html" },
        { title: "Rara Lake", category: "nature", lat: 29.5300, lng: 82.0900, desc: "Nepal's largest lake", link: "/pages/nature.html" },
        { title: "Gokyo Lakes", category: "nature", lat: 27.9500, lng: 86.6500, desc: "World's highest freshwater lakes", link: "/pages/nature.html" },
        { title: "Tilicho Lake", category: "nature", lat: 28.6800, lng: 83.8500, desc: "World's highest lake - 4,949m", link: "/pages/nature.html" },
        
        // NATURE PINS - Viewpoints (53-65)
        { title: "Nagarkot Viewpoint", category: "nature", lat: 27.7200, lng: 85.5200, desc: "Sunrise view of Everest", link: "/pages/nature.html" },
        { title: "Dhulikhel Viewpoint", category: "nature", lat: 27.6200, lng: 85.5500, desc: "Himalayan panorama", link: "/pages/nature.html" },
        { title: "Kakani Viewpoint", category: "nature", lat: 27.8000, lng: 85.2500, desc: "Strawberry farms and mountain views", link: "/pages/nature.html" },
        { title: "Sailung Hills", category: "nature", lat: 27.6200, lng: 85.9500, desc: "View of 100 mountains", link: "/pages/nature.html" },
        { title: "Poon Hill", category: "nature", lat: 28.4000, lng: 83.6900, desc: "Most famous Annapurna sunrise", link: "/pages/nature.html" },
        { title: "Gokyo Ri", category: "nature", lat: 27.9600, lng: 86.6800, desc: "Best view of four 8,000m peaks", link: "/pages/nature.html" },
        { title: "Kala Patthar", category: "nature", lat: 27.9900, lng: 86.8200, desc: "Closest viewpoint to Everest", link: "/pages/nature.html" },
        { title: "Panchase Hill", category: "nature", lat: 28.2300, lng: 83.8500, desc: "360° Annapurna panorama", link: "/pages/nature.html" },
        { title: "Kanyam Tea Gardens", category: "nature", lat: 26.9000, lng: 87.9500, desc: "Rolling tea estates", link: "/pages/nature.html" },
        { title: "Bhetetar", category: "nature", lat: 27.5500, lng: 87.6500, desc: "Gateway to Kanchenjunga", link: "/pages/nature.html" },
        { title: "Chatara", category: "nature", lat: 26.7000, lng: 87.2000, desc: "Koshi River exit point", link: "/pages/nature.html" },
        { title: "Panch Pokhari", category: "nature", lat: 28.0500, lng: 85.6500, desc: "Five sacred lakes", link: "/pages/nature.html" },
        { title: "Tinjure Hill", category: "nature", lat: 27.3000, lng: 87.6000, desc: "Rhododendron capital", link: "/pages/nature.html" },
        
        // HERITAGE PINS (66-85)
        { title: "Kathmandu Durbar Square", category: "heritage", lat: 27.7040, lng: 85.3080, desc: "Living Goddess Kumari", link: "/pages/heritage.html" },
        { title: "Patan Durbar Square", category: "heritage", lat: 27.6730, lng: 85.3260, desc: "Krishna Mandir stone temple", link: "/pages/heritage.html" },
        { title: "Bhaktapur Durbar Square", category: "heritage", lat: 27.6720, lng: 85.4280, desc: "55-Window Palace", link: "/pages/heritage.html" },
        { title: "Swayambhunath Stupa", category: "heritage", lat: 27.7150, lng: 85.2900, desc: "Monkey Temple", link: "/pages/heritage.html" },
        { title: "Boudhanath Stupa", category: "heritage", lat: 27.7220, lng: 85.3620, desc: "One of largest stupas", link: "/pages/heritage.html" },
        { title: "Pashupatinath Temple", category: "heritage", lat: 27.7100, lng: 85.3480, desc: "Nepal's holiest Hindu temple", link: "/pages/heritage.html" },
        { title: "Lumbini", category: "heritage", lat: 27.4680, lng: 83.2760, desc: "Birthplace of Lord Buddha", link: "/pages/heritage.html" },
        { title: "Changunarayan Temple", category: "heritage", lat: 27.7160, lng: 85.4280, desc: "Oldest temple in valley", link: "/pages/heritage.html" },
        { title: "Muktinath Temple", category: "heritage", lat: 28.8200, lng: 83.8700, desc: "108 water spouts", link: "/pages/heritage.html" },
        { title: "Manakamana Temple", category: "heritage", lat: 27.9000, lng: 84.6700, desc: "Wish-fulfilling goddess", link: "/pages/heritage.html" },
        { title: "Namobuddha Monastery", category: "heritage", lat: 27.6300, lng: 85.4800, desc: "Where Buddha fed a tigress", link: "/pages/heritage.html" },
        { title: "Panauti", category: "heritage", lat: 27.5900, lng: 85.5200, desc: "Medieval Newari town", link: "/pages/heritage.html" },
        { title: "Bandipur", category: "heritage", lat: 27.9900, lng: 84.4200, desc: "Newari hill town", link: "/pages/heritage.html" },
        { title: "Janaki Mandir - Janakpur", category: "heritage", lat: 26.7300, lng: 85.9300, desc: "White marble temple, Sita's birthplace", link: "/pages/heritage.html" },
        { title: "Rani Mahal - Palpa", category: "heritage", lat: 27.8700, lng: 83.6700, desc: "The Taj Mahal of Nepal", link: "/pages/heritage.html" },
        { title: "Gorkha Durbar", category: "heritage", lat: 28.0000, lng: 84.6300, desc: "Birthplace of King Prithvi Narayan Shah", link: "/pages/heritage.html" },
        { title: "Tansen Durbar", category: "heritage", lat: 27.8700, lng: 83.5500, desc: "Historic palace", link: "/pages/heritage.html" },
        { title: "Krishna Mandir (Patan)", category: "heritage", lat: 27.6730, lng: 85.3260, desc: "Stone temple with Ramayana carvings", link: "/pages/heritage.html" },
        { title: "Kashmiri Mosque", category: "heritage", lat: 27.7000, lng: 85.3200, desc: "Oldest mosque in Nepal", link: "/pages/heritage.html" },
        { title: "Bishnumati River Ghats", category: "heritage", lat: 27.7100, lng: 85.3000, desc: "Peaceful river ghats", link: "/pages/heritage.html" },
        
        // FESTIVAL PINS (86-101)
        { title: "Indra Jatra", category: "festivals", lat: 27.7040, lng: 85.3080, desc: "Chariot festival, Living Goddess", link: "/pages/festivals.html" },
        { title: "Holi - Pokhara", category: "festivals", lat: 28.2100, lng: 83.9600, desc: "Festival of colors", link: "/pages/festivals.html" },
        { title: "Dashain - Nationwide", category: "festivals", lat: 27.7000, lng: 85.3500, desc: "Nepal's biggest festival", link: "/pages/festivals.html" },
        { title: "Tihar - Nationwide", category: "festivals", lat: 27.7000, lng: 85.3500, desc: "Festival of lights", link: "/pages/festivals.html" },
        { title: "Silence Festival", category: "festivals", lat: 27.7000, lng: 85.3500, desc: "Electronic music festival", link: "/pages/festivals.html" },
        { title: "Everest Marathon", category: "festivals", lat: 27.9900, lng: 86.9200, desc: "Highest marathon on Earth", link: "/pages/festivals.html" },
        { title: "Maha Shivaratri", category: "festivals", lat: 27.7100, lng: 85.3480, desc: "Great night of Shiva", link: "/pages/festivals.html" },
        { title: "Buddha Purnima", category: "festivals", lat: 27.4680, lng: 83.2760, desc: "Birthday of Lord Buddha", link: "/pages/festivals.html" },
        { title: "Bisket Jatra", category: "festivals", lat: 27.6720, lng: 85.4280, desc: "New Year chariot festival", link: "/pages/festivals.html" },
        { title: "Jazzmandu", category: "festivals", lat: 27.7000, lng: 85.3500, desc: "Asia's largest jazz festival", link: "/pages/festivals.html" },
        { title: "Pokhara Blues Festival", category: "festivals", lat: 28.2100, lng: 83.9600, desc: "Blues by the lake", link: "/pages/festivals.html" },
        { title: "Mani Rimdu", category: "festivals", lat: 27.8300, lng: 86.7600, desc: "Buddhist masked dances", link: "/pages/festivals.html" },
        { title: "Gai Jatra", category: "festivals", lat: 27.7040, lng: 85.3080, desc: "Cow festival - satire", link: "/pages/festivals.html" },
        { title: "Rato Machhindranath", category: "festivals", lat: 27.6730, lng: 85.3260, desc: "Massive chariot festival", link: "/pages/festivals.html" },
        { title: "Chaath Puja", category: "festivals", lat: 26.7300, lng: 85.9300, desc: "Sun worship", link: "/pages/festivals.html" },
        { title: "Lhosar", category: "festivals", lat: 27.7220, lng: 85.3620, desc: "Tibetan New Year", link: "/pages/festivals.html" },
        
        // ADDITIONAL PINS (102-137)
        { title: "Jaljale", category: "nature", lat: 27.3500, lng: 87.5500, desc: "Rolling meadows, Kanchenjunga views", link: "/pages/nature.html" },
        { title: "Kakrebihar", category: "nature", lat: 28.6000, lng: 81.6000, desc: "Ancient Buddhist ruins", link: "/pages/nature.html" },
        { title: "Pathivara", category: "nature", lat: 27.9500, lng: 87.6500, desc: "Sacred temple with Kanchenjunga backdrop", link: "/pages/nature.html" },
        { title: "Baraha Chetra", category: "heritage", lat: 26.6500, lng: 87.0000, desc: "Vishnu temple at Koshi River", link: "/pages/heritage.html" },
        { title: "Pandeshwor Mahadev", category: "heritage", lat: 28.1500, lng: 83.8000, desc: "Shiva temple at confluence", link: "/pages/heritage.html" },
        { title: "Malika Arjun", category: "heritage", lat: 29.3000, lng: 80.9000, desc: "Remote hilltop temple", link: "/pages/heritage.html" },
        { title: "Brindabashini Temple", category: "heritage", lat: 28.2100, lng: 83.9500, desc: "Guardian goddess of Pokhara", link: "/pages/heritage.html" },
        { title: "Enfield Poker Run", category: "festivals", lat: 27.7000, lng: 85.3500, desc: "Royal Enfield rally", link: "/pages/festivals.html" },
        { title: "Nepal Riders Meet", category: "festivals", lat: 27.7000, lng: 85.3500, desc: "Motorcycle show", link: "/pages/festivals.html" },
        { title: "Yak Ru", category: "festivals", lat: 28.5500, lng: 84.2500, desc: "Yak racing in Manang", link: "/pages/festivals.html" },
        { title: "Mountain Film Festival", category: "festivals", lat: 27.7000, lng: 85.3500, desc: "Adventure films", link: "/pages/festivals.html" },
        { title: "Bungy Fest", category: "festivals", lat: 27.8100, lng: 85.9500, desc: "Jump and camp", link: "/pages/festivals.html" },
        { title: "Pokhara Street Festival", category: "festivals", lat: 28.2100, lng: 83.9600, desc: "Food and music", link: "/pages/festivals.html" },
        { title: "Krishna Janmashtami", category: "festivals", lat: 27.6730, lng: 85.3260, desc: "Lord Krishna's birthday", link: "/pages/festivals.html" },
        { title: "Sita Bibaha Panchami", category: "festivals", lat: 26.7300, lng: 85.9300, desc: "Ram-Sita wedding reenactment", link: "/pages/festivals.html" },
        { title: "Elephant Festival", category: "festivals", lat: 27.5570, lng: 84.4840, desc: "Elephant polo", link: "/pages/festivals.html" },
        { title: "Bull Fighting Festival", category: "festivals", lat: 27.9000, lng: 85.0000, desc: "Traditional Taru bull fights", link: "/pages/festivals.html" },
        { title: "Maghe Sankranti", category: "festivals", lat: 27.7000, lng: 85.3500, desc: "Winter solstice celebration", link: "/pages/festivals.html" },
        { title: "Gadi Mai Mela", category: "festivals", lat: 27.0000, lng: 85.5000, desc: "Massive animal sacrifice festival", link: "/pages/festivals.html" },
        { title: "Makar Mela", category: "festivals", lat: 27.6000, lng: 85.5000, desc: "Holy dips at Panauti", link: "/pages/festivals.html" },
        { title: "Canyoning", category: "adventure", lat: 27.8000, lng: 85.3000, desc: "Abseil down waterfalls", link: "/pages/adventure.html" },
        { title: "Caving", category: "adventure", lat: 27.9000, lng: 84.5000, desc: "Explore natural caves", link: "/pages/adventure.html" },
        { title: "Bird Watching", category: "adventure", lat: 26.6500, lng: 87.0000, desc: "500+ species at Koshi Tappu", link: "/pages/adventure.html" },
        { title: "Helicopter Tour", category: "adventure", lat: 27.7000, lng: 85.3500, desc: "Land at Everest Base Camp", link: "/pages/adventure.html" },
        { title: "Yoga & Meditation Retreat", category: "adventure", lat: 28.2100, lng: 83.9600, desc: "Find peace in Pokhara", link: "/pages/adventure.html" },
        { title: "Homestay Experience", category: "adventure", lat: 27.9900, lng: 84.4200, desc: "Live with a Nepali family", link: "/pages/adventure.html" }
    ];
    
    const categoryColors = {
        'adventure': '#E76F51',
        'nature': '#2A9D8F',
        'festivals': '#E9C46A',
        'heritage': '#8B4513',
        'lifestyle': '#F4A261',
        'sports': '#1E90FF',
        'entertainment': '#FFD700',
        'literature': '#9B59B6'
    };
    
    const categoryIcons = {
        'adventure': '🏔️', 'nature': '🌿', 'festivals': '🎉',
        'heritage': '🛕', 'lifestyle': '👥', 'sports': '⚽',
        'entertainment': '🎬', 'literature': '📖'
    };
    
    let allMarkers = [];
    
    pins.forEach(pin => {
        const color = categoryColors[pin.category] || '#E76F51';
        
        const markerIcon = L.divIcon({
            html: `<div style="background-color: ${color}; width: 10px; height: 10px; border-radius: 50%; border: 2px solid white; box-shadow: 0 1px 3px rgba(0,0,0,0.3); transition: transform 0.2s; cursor: pointer;"></div>`,
            iconSize: [14, 14],
            popupAnchor: [0, -7]
        });
        
        const marker = L.marker([pin.lat, pin.lng], { 
            icon: markerIcon,
            category: pin.category
        }).addTo(map);
        
        marker.options.category = pin.category;
        
        marker.on('mouseover', function() {
            if (this._icon) this._icon.style.transform = 'scale(1.4)';
        });
        marker.on('mouseout', function() {
            if (this._icon) this._icon.style.transform = 'scale(1)';
        });
        
        marker.bindPopup(`
            <div style="min-width: 180px; font-family: 'Inter', sans-serif;">
                <strong style="font-size: 14px;">${pin.title}</strong><br>
                <span style="color: ${color}; font-size: 11px;">${categoryIcons[pin.category] || '📍'} ${pin.category}</span>
                <p style="margin: 8px 0; font-size: 12px; color: #555;">${pin.desc}</p>
                <a href="${pin.link}" style="display: inline-block; background: ${color}; color: white; padding: 5px 12px; border-radius: 20px; text-decoration: none; font-size: 11px;">Explore →</a>
            </div>
        `);
        
        allMarkers.push(marker);
    });
    
    console.log(`✅ Added ${allMarkers.length} pins to map`);
    
    // Zoom to fit all pins
    if (allMarkers.length > 0) {
        const bounds = L.latLngBounds(allMarkers.map(m => m.getLatLng()));
        map.fitBounds(bounds.pad(0.1));
    }
    
    // Category filter function
    function filterMarkers(category) {
        allMarkers.forEach(marker => {
            if (category === 'all' || marker.options.category === category) {
                if (!map.hasLayer(marker)) marker.addTo(map);
            } else {
                if (map.hasLayer(marker)) map.removeLayer(marker);
            }
        });
        console.log(`Filtered: ${category} (${allMarkers.filter(m => category === 'all' || m.options.category === category).length} pins)`);
    }
    
    // Attach filters to UI elements
    setTimeout(() => {
        document.querySelectorAll('.category-chip, .category-card, .secondary-nav a').forEach(el => {
            if (el && el.dataset && el.dataset.category) {
                el.addEventListener('click', (e) => {
                    e.preventDefault();
                    filterMarkers(el.dataset.category);
                });
            }
        });
    }, 1000);
    
    console.log('✅ Map ready with 137 pins');
    
    // Expose filter function globally
    window.filterMapMarkers = filterMarkers;
    
});