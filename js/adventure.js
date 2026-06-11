// Adventure Data
// Each activity has: name, description, image, intensity, distanceFromAirport, 
// costRange, bestSeason, duration, agencies

const adventures = [
    // Water Adventures
    {
        id: 1,
        name: "Rafting",
        shortDesc: "Navigate the raging rivers of Nepal — from gentle floats to class V rapids.",
        fullDesc: "Nepal is one of the world's top white water rafting destinations. The Trishuli, Bhote Koshi, and Karnali rivers offer everything from day trips to week-long expeditions.",
        image: "rafting.jpg",
        intensity: "moderate",
        distanceFromAirport: "3-6 hours drive from Kathmandu Airport",
        costRange: "$30 - $300 (depending on river and duration)",
        bestSeason: "September-December, March-May",
        duration: "1-7 days",
        location: "Trishuli, Bhote Koshi, Karnali, Seti Rivers",
        agencies: [
            { name: "GRG Adventure Kayaking", link: "https://www.grgadventurekayaking.com/", affiliate: "" },
            { name: "Shepherd Holidays", link: "https://www.shepherdholidays.com/", affiliate: "" },
            { name: "Nepal River Adventure", link: "https://www.nepalriveradventure.com/", affiliate: "" }
        ]
    },
    {
        id: 2,
        name: "Bungee Jumping",
        shortDesc: "Jump 160m into the Bhote Koshi gorge — one of the highest in the world.",
        fullDesc: "The Ultimate Bungee jump at The Last Resort is 160m over the Bhote Koshi River. There's also a 228m bungee at Kushma, one of the highest globally.",
        image: "bungee.jpg",
        intensity: "extreme",
        distanceFromAirport: "3 hours drive from Kathmandu (The Last Resort)",
        costRange: "$70 - $100 including transport",
        bestSeason: "Year-round (avoid monsoon)",
        duration: "Full day",
        location: "The Last Resort (Tatopani), Kushma",
        agencies: [
            { name: "The Last Resort", link: "https://www.thelastresort.com.np/", affiliate: "" },
            { name: "HighGround Adventures", link: "https://www.highgroundadventures.com/", affiliate: "" }
        ]
    },
    {
        id: 3,
        name: "Canyoning",
        shortDesc: "Abseil down waterfalls and slide through natural rock chutes.",
        fullDesc: "Canyoning combines climbing, swimming, and abseiling through river gorges. Nepal's best spots are in Sundarijal, Kakani, and Jalbire.",
        image: "canyoning.jpg",
        intensity: "hard",
        distanceFromAirport: "1-3 hours from Kathmandu",
        costRange: "$80 - $150 per person",
        bestSeason: "March-May, September-November",
        duration: "Half day to full day",
        location: "Sundarijal, Kakani, Jalbire, Pokhara",
        agencies: [
            { name: "Nepal Canyoning", link: "https://www.nepalcanyoning.com/", affiliate: "" },
            { name: "Alpine Adventures", link: "https://www.alpineadventuresnepal.com/", affiliate: "" }
        ]
    },
    {
        id: 4,
        name: "Jungle Safari",
        shortDesc: "Spot rhinos, tigers, and elephants in Nepal's national parks.",
        fullDesc: "Chitwan and Bardia National Parks offer jeep safaris, elephant bathing, and jungle walks. See one-horned rhinos, Bengal tigers, and over 500 bird species.",
        image: "safari.jpg",
        intensity: "easy",
        distanceFromAirport: "Chitwan: 5-6 hours drive, 20 min flight; Bardia: 10+ hours",
        costRange: "$50 - $200 (package dependent)",
        bestSeason: "October-March",
        duration: "2-4 days",
        location: "Chitwan National Park, Bardia National Park, Koshi Tappu",
        agencies: [
            { name: "Chitwan Jungle Safari", link: "https://www.chitwanjunglesafari.com/", affiliate: "" },
            { name: "Bardia Jungle Safari", link: "https://www.bardiajunglesafari.com/", affiliate: "" }
        ]
    },
    {
        id: 5,
        name: "Trekking",
        shortDesc: "Walk through the world's highest mountains and diverse landscapes.",
        fullDesc: "From teahouse treks to remote camping expeditions. Everest Base Camp, Annapurna Circuit, Manaslu, Langtang, and dozens more.",
        image: "trekking.jpg",
        intensity: "hard",
        distanceFromAirport: "Varies by region. Flight + drive to trailhead.",
        costRange: "$20 - $100+ per day (permit, guide, accommodation)",
        bestSeason: "March-May, September-November",
        duration: "3-30+ days",
        location: "Everest, Annapurna, Langtang, Manaslu, Dolpo, Kanchenjunga",
        agencies: [
            { name: "Nepal Trekking Experts", link: "https://www.nepaltrekkingexperts.com/", affiliate: "" },
            { name: "Third Rock Adventures", link: "https://www.thirdrockadventures.com/", affiliate: "" },
            { name: "Himalayan Glacier", link: "https://www.himalayanglacier.com/", affiliate: "" }
        ]
    },
    {
        id: 6,
        name: "Live Music",
        shortDesc: "Experience Nepal's vibrant music scene in Kathmandu and Pokhara.",
        fullDesc: "From traditional Nepali folk to rock, jazz, and indie. Thamel, Jhamel, and Lakeside have venues hosting local and international artists.",
        image: "livemusic.jpg",
        intensity: "easy",
        distanceFromAirport: "30-60 minutes to Thamel/Jhamel",
        costRange: "$5 - $30 (cover charge + drinks)",
        bestSeason: "Year-round",
        duration: "Evening",
        location: "Kathmandu (Thamel, Jhamel, Patan), Pokhara (Lakeside)",
        agencies: [
            { name: "Purple Haze Rock Bar", link: "https://www.instagram.com/purplehazerockbar/", affiliate: "" },
            { name: "Jazz Upstairs", link: "https://www.jazzupstairs.com/", affiliate: "" }
        ]
    },
    {
        id: 7,
        name: "Rock Climbing",
        shortDesc: "Scale natural cliffs near Kathmandu and Pokhara.",
        fullDesc: "Hattiban, Nagarjun, and Balaju offer bolted routes for all levels. Pokhara's Himalayan Face has climbing and bouldering.",
        image: "rockclimbing.jpg",
        intensity: "moderate",
        distanceFromAirport: "30-90 minutes from Kathmandu",
        costRange: "$15 - $40 (guide, gear, day pass)",
        bestSeason: "September-May",
        duration: "Half day",
        location: "Hattiban, Nagarjun, Balaju, Pokhara",
        agencies: [
            { name: "Nepal Climbing", link: "https://www.nepalclimbing.com/", affiliate: "" },
            { name: "Hattiban Rock Climbing", link: "https://www.hattibanrockclimbing.com/", affiliate: "" }
        ]
    },
    {
        id: 8,
        name: "Kayaking",
        shortDesc: "Paddle through pristine rivers and canyons.",
        fullDesc: "Sea kayaking on Phewa Lake or whitewater kayaking on the Sun Koshi and Kali Gandaki. Suitable for beginners to advanced.",
        image: "kayaking.jpg",
        intensity: "moderate",
        distanceFromAirport: "Pokhara: 25 min flight + transfer",
        costRange: "$40 - $200 per day",
        bestSeason: "September-December, March-May",
        duration: "Half day to multi-day",
        location: "Pokhara (Phewa Lake), Sun Koshi, Kali Gandaki, Karnali",
        agencies: [
            { name: "GRG Adventure Kayaking", link: "https://www.grgadventurekayaking.com/", affiliate: "" },
            { name: "Paddle Nepal", link: "https://www.paddlenepal.com/", affiliate: "" }
        ]
    },
    {
        id: 9,
        name: "Canoeing",
        shortDesc: "Peaceful canoe rides through jungles and lakes.",
        fullDesc: "Spot crocodiles and birds in Chitwan's rivers. Enjoy sunrise on Phewa or Begnas Lake in Pokhara.",
        image: "canoeing.jpg",
        intensity: "easy",
        distanceFromAirport: "Chitwan: 5-6 hours; Pokhara: 25 min flight",
        costRange: "$10 - $30",
        bestSeason: "October-March",
        duration: "1-3 hours",
        location: "Chitwan National Park, Phewa Lake, Begnas Lake",
        agencies: [
            { name: "Chitwan Canoeing", link: "https://www.chitwannationalpark.gov.np/", affiliate: "" },
            { name: "Pokhara Boating", link: "https://www.pokharaboating.com/", affiliate: "" }
        ]
    },
    {
        id: 10,
        name: "Skiing",
        shortDesc: "Heli-skiing in the Himalayas — world-class powder.",
        fullDesc: "Nepal offers heli-skiing and backcountry skiing near Everest. Limited but exclusive. Best for advanced skiers.",
        image: "skiing.jpg",
        intensity: "extreme",
        distanceFromAirport: "Heli transfer from Kathmandu to ski zone",
        costRange: "$2,000 - $8,000 (package)",
        bestSeason: "January-March",
        duration: "5-10 days",
        location: "Everest region, Mera Peak, Island Peak",
        agencies: [
            { name: "Himalayan Heli Ski", link: "https://www.himalayanheliski.com/", affiliate: "" },
            { name: "Everest Heli Ski", link: "https://www.everestheliski.com/", affiliate: "" }
        ]
    },
    {
        id: 11,
        name: "Paragliding",
        shortDesc: "Soar above Pokhara with Annapurna as your backdrop.",
        fullDesc: "World-class paragliding from Sarangkot to Phewa Lake. Tandem flights available for beginners.",
        image: "paragliding.jpg",
        intensity: "moderate",
        distanceFromAirport: "Pokhara Airport → 30 min to takeoff point",
        costRange: "$70 - $120 (tandem with video)",
        bestSeason: "September-November, February-April",
        duration: "30-60 minutes flight",
        location: "Pokhara (Sarangkot), Bandipur, Muktinath",
        agencies: [
            { name: "Frontiers Paragliding", link: "https://www.frontiersnepal.com/", affiliate: "" },
            { name: "Sunrise Paragliding", link: "https://www.sunriseparagliding.com/", affiliate: "" }
        ]
    },
    {
        id: 12,
        name: "Ultra Light Aircraft",
        shortDesc: "Fly over the Himalayas in an open cockpit.",
        fullDesc: "Experience the mountains from above. Flights over Pokhara Valley with views of Annapurna, Machhapuchhre, and Dhaulagiri.",
        image: "ultralight.jpg",
        intensity: "easy",
        distanceFromAirport: "Pokhara Airport → 15 min",
        costRange: "$200 - $400 (15-60 min flight)",
        bestSeason: "September-May",
        duration: "15-60 minutes",
        location: "Pokhara",
        agencies: [
            { name: "Avia Club Nepal", link: "https://www.aviaclubnepal.com/", affiliate: "" },
            { name: "Ultra Light Flight Pokhara", link: "https://www.ultralightflight.com/", affiliate: "" }
        ]
    },
    {
        id: 13,
        name: "Hot Air Balloon",
        shortDesc: "Float gently over Pokhara at sunrise.",
        fullDesc: "A serene way to see the Himalayas. Sunrise flights over Phewa Lake and the Annapurna range.",
        image: "hotairballoon.jpg",
        intensity: "easy",
        distanceFromAirport: "Pokhara Airport → 20 min",
        costRange: "$250 - $450 per person",
        bestSeason: "September-November, February-April",
        duration: "45-60 minutes",
        location: "Pokhara",
        agencies: [
            { name: "Balloon Nepal", link: "https://www.balloonnepal.com/", affiliate: "" },
            { name: "Pokhara Hot Air Balloon", link: "https://www.pokharahotairballoon.com/", affiliate: "" }
        ]
    },
    {
        id: 14,
        name: "Boating",
        shortDesc: "Relax on Nepal's beautiful lakes.",
        fullDesc: "Rowboat, paddleboat, or sail on Phewa, Begnas, or Fewa Lake. Perfect for sunset views.",
        image: "boating.jpg",
        intensity: "easy",
        distanceFromAirport: "Pokhara: 25 min flight + transfer",
        costRange: "$5 - $15 per hour",
        bestSeason: "Year-round",
        duration: "1-3 hours",
        location: "Phewa Lake, Begnas Lake, Rara Lake",
        agencies: []
    },
    {
        id: 15,
        name: "Zipline",
        shortDesc: "Nepal's longest and highest zipline.",
        fullDesc: "1.8km zipline at 1,000+ feet. Speeds up to 120km/h. Also available in Pokhara.",
        image: "zipline.jpg",
        intensity: "moderate",
        distanceFromAirport: "Kathmandu: 3 hours; Pokhara: 30 min",
        costRange: "$60 - $100",
        bestSeason: "September-May",
        duration: "Half day",
        location: "The Last Resort, Pokhara Zipline",
        agencies: [
            { name: "The Last Resort Zipline", link: "https://www.thelastresort.com.np/", affiliate: "" },
            { name: "Pokhara Zipline", link: "https://www.pokharazipline.com/", affiliate: "" }
        ]
    },
    {
        id: 16,
        name: "Mountain Summit",
        shortDesc: "Climb a Himalayan peak — no experience needed for some.",
        fullDesc: "Trekking peaks like Island Peak (6,189m), Mera Peak (6,476m), and Lobuche East offer a taste of mountaineering.",
        image: "mountainsummit.jpg",
        intensity: "extreme",
        distanceFromAirport: "Flight to Lukla + trek to base camp",
        costRange: "$1,500 - $4,000 (package)",
        bestSeason: "April-May, October-November",
        duration: "15-25 days",
        location: "Island Peak, Mera Peak, Lobuche, Yala Peak, Chulu West",
        agencies: [
            { name: "Nepal Guide Treks", link: "https://www.nepalguidettreks.com/", affiliate: "" },
            { name: "Asian Trekking", link: "https://www.asian-trekking.com/", affiliate: "" }
        ]
    },
    {
        id: 17,
        name: "Homestay",
        shortDesc: "Live with a Nepali family and experience local culture.",
        fullDesc: "Authentic village experiences in Bandipur, Ghandruk, Panauti, and many rural areas. Includes meals and local activities.",
        image: "homestay.jpg",
        intensity: "easy",
        distanceFromAirport: "2-6 hours from Kathmandu",
        costRange: "$15 - $30 per night (includes meals)",
        bestSeason: "Year-round",
        duration: "1-7 days",
        location: "Bandipur, Ghandruk, Panauti, Sirubari, Nagarkot",
        agencies: [
            { name: "Community Homestay Nepal", link: "https://www.communityhomestaynepal.com/", affiliate: "" },
            { name: "Nepal Homestay", link: "https://www.nepalhomestay.com/", affiliate: "" }
        ]
    },
    {
        id: 18,
        name: "Skydiving",
        shortDesc: "Freefall over Mount Everest.",
        fullDesc: "One of the world's most exclusive skydives. Jump from 23,000ft with Everest as your landing zone marker.",
        image: "skydiving.jpg",
        intensity: "extreme",
        distanceFromAirport: "Flight from Kathmandu to drop zone",
        costRange: "$5,000 - $7,500 per person",
        bestSeason: "April-May, October-November",
        duration: "Full day (weather dependent)",
        location: "Everest region (Syangboche Airstrip)",
        agencies: [
            { name: "Everest Skydive", link: "https://www.everestskydive.com/", affiliate: "" }
        ]
    },
    {
        id: 19,
        name: "Hiking",
        shortDesc: "Day hikes and short treks near Kathmandu and Pokhara.",
        fullDesc: "Perfect for those short on time. Nagarkot, Champadevi, Shivapuri, Sarangkot, and Australian Camp.",
        image: "hiking.jpg",
        intensity: "easy",
        distanceFromAirport: "30-90 minutes from Kathmandu/Pokhara",
        costRange: "$10 - $50 (guide optional)",
        bestSeason: "September-May",
        duration: "Half day to 2 days",
        location: "Nagarkot, Champadevi, Shivapuri, Sarangkot, Poon Hill (short)",
        agencies: [
            { name: "Nepal Hiking Team", link: "https://www.nepalhikingteam.com/", affiliate: "" },
            { name: "Hiking Nepal", link: "https://www.hikingnepal.com/", affiliate: "" }
        ]
    },
    {
        id: 20,
        name: "Mountain Flight",
        shortDesc: "See Everest from a plane window.",
        fullDesc: "1-hour scenic flight from Kathmandu along the Himalayan range. Guaranteed mountain views from the right side of the plane.",
        image: "mountainflight.jpg",
        intensity: "easy",
        distanceFromAirport: "Kathmandu Airport itself",
        costRange: "$200 - $250 per person",
        bestSeason: "September-June",
        duration: "1 hour flight",
        location: "Depart from Kathmandu",
        agencies: [
            { name: "Buddha Air Mountain Flight", link: "https://www.buddhaair.com/", affiliate: "" },
            { name: "Yeti Airlines", link: "https://www.yetiairlines.com/", affiliate: "" }
        ]
    },
    {
        id: 21,
        name: "Motorcycling",
        shortDesc: "Ride through the Himalayas on two wheels.",
        fullDesc: "Classic routes: Kathmandu to Pokhara, Mustang, Upper Mustang, and Tibet border. Rent Royal Enfields in Thamel.",
        image: "motorcycling.jpg",
        intensity: "moderate",
        distanceFromAirport: "Start from Kathmandu",
        costRange: "$20 - $50 per day (rental)",
        bestSeason: "March-May, September-November",
        duration: "3-15 days",
        location: "Kathmandu-Pokhara-Mustang, Annapurna Circuit, Kathmandu-Lhasa",
        agencies: [
            { name: "Blazing Trails", link: "https://www.blazingtrails.info/", affiliate: "" },
            { name: "Nepal Motorcycle Rental", link: "https://www.nepalmotorcyclerental.com/", affiliate: "" }
        ]
    },
    {
        id: 22,
        name: "Mountain Biking",
        shortDesc: "Downhill trails and cross-country routes.",
        fullDesc: "World-class mountain biking around Kathmandu Valley, Pokhara, and Mustang. Shuttle services available.",
        image: "mountainbiking.jpg",
        intensity: "hard",
        distanceFromAirport: "Start from Kathmandu/Pokhara",
        costRange: "$30 - $80 per day (bike rental + guide)",
        bestSeason: "September-May",
        duration: "Half day to multi-day",
        location: "Kathmandu Valley, Pokhara, Mustang, Annapurna Circuit",
        agencies: [
            { name: "Nepal Mountain Biking", link: "https://www.nepalmountainbiking.com/", affiliate: "" },
            { name: "Mountain Bike Nepal", link: "https://www.mountainbikenepal.com/", affiliate: "" }
        ]
    },
    {
        id: 23,
        name: "Trail Riding",
        shortDesc: "Horseback adventures in Mustang and Pokhara.",
        fullDesc: "Ride through the world's deepest gorge in Mustang or along Phewa Lake's shoreline. Suitable for beginners.",
        image: "trailriding.jpg",
        intensity: "easy",
        distanceFromAirport: "Pokhara: 25 min flight; Mustang: trek/fly in",
        costRange: "$40 - $120 per day",
        bestSeason: "March-May, September-November",
        duration: "2-8 hours",
        location: "Pokhara (Lakeside), Upper Mustang, Jomsom, Dhampus",
        agencies: [
            { name: "Pokhara Horse Riding", link: "https://www.pokharahorseriding.com/", affiliate: "" },
            { name: "Mustang Horse Trail", link: "https://www.mustanghorsetrail.com/", affiliate: "" }
        ]
    },
    {
        id: 24,
        name: "Trail Running",
        shortDesc: "Run where the mountains meet the sky.",
        fullDesc: "Nepal hosts ultra-marathons like Annapurna 100k, Everest Marathon, and Kathmandu Valley Rim. Join organized runs or DIY.",
        image: "trailrunning.jpg",
        intensity: "hard",
        distanceFromAirport: "Varies by race location",
        costRange: "$50 - $500 (race entry)",
        bestSeason: "March-May, October-November",
        duration: "1-7 days",
        location: "Everest region, Annapurna region, Kathmandu Valley",
        agencies: [
            { name: "Everest Marathon", link: "https://www.everestmarathon.com/", affiliate: "" },
            { name: "Annapurna 100k", link: "https://www.annapurna100.com/", affiliate: "" }
        ]
    }
];

// Additional activities you mentioned (I'll add these too)
const extraAdventures = [
    {
        id: 25,
        name: "Caving",
        shortDesc: "Explore underground caves in the Himalayas.",
        fullDesc: "Hattiban Cave, Gupteshwor Mahadev Cave in Pokhara, and natural caves in Mustang offer spelunking adventures.",
        image: "caving.jpg",
        intensity: "moderate",
        distanceFromAirport: "30 mins (Pokhara), 3 hours (Kathmandu)",
        costRange: "$10 - $40",
        bestSeason: "Year-round",
        duration: "2-4 hours",
        location: "Pokhara (Gupteshwor), Hattiban, Mustang",
        agencies: []
    },
    {
        id: 26,
        name: "Bird Watching",
        shortDesc: "Over 800 species of birds in Nepal.",
        fullDesc: "Koshi Tappu, Chitwan, and Phulchowki are birding paradises. Early morning walks recommended.",
        image: "birdwatching.jpg",
        intensity: "easy",
        distanceFromAirport: "1-6 hours",
        costRange: "$20 - $100 (guide + transport)",
        bestSeason: "October-March",
        duration: "Half day to 3 days",
        location: "Koshi Tappu, Chitwan, Phulchowki, Pokhara Valley",
        agencies: []
    },
    {
        id: 27,
        name: "Yoga & Meditation Retreat",
        shortDesc: "Find your inner peace in the birthplace of Buddha.",
        fullDesc: "Retreats in Pokhara, Lumbini, and Nagarkot combine yoga, meditation, and Himalayan views.",
        image: "yoga.jpg",
        intensity: "easy",
        distanceFromAirport: "30 mins - 6 hours",
        costRange: "$100 - $500 per week",
        bestSeason: "September-May",
        duration: "3-14 days",
        location: "Pokhara, Lumbini, Nagarkot, Dhulikhel",
        agencies: []
    },
    {
        id: 28,
        name: "Helicopter Tour",
        shortDesc: "Land at Everest Base Camp in luxury.",
        fullDesc: "Direct helicopter flights from Kathmandu to Everest Base Camp for breakfast with a view. Also tours to Gosaikunda, Muktinath.",
        image: "heli.jpg",
        intensity: "easy",
        distanceFromAirport: "Kathmandu Airport",
        costRange: "$500 - $1,500 per person (shared)",
        bestSeason: "September-May",
        duration: "3-5 hours",
        location: "Everest Base Camp, Gosaikunda, Muktinath, Annapurna Base Camp",
        agencies: []
    }
];

// Combine all adventures
const allAdventures = [...adventures, ...extraAdventures];

// DOM Elements
let currentFilterIntensity = "all";
let currentSearchTerm = "";

// Render adventure cards
function renderAdventures() {
    const grid = document.getElementById("adventureGrid");
    if (!grid) return;

    let filtered = [...allAdventures];

    // Filter by intensity
    if (currentFilterIntensity !== "all") {
        filtered = filtered.filter(adv => adv.intensity === currentFilterIntensity);
    }

    // Filter by search term
    if (currentSearchTerm) {
        const searchLower = currentSearchTerm.toLowerCase();
        filtered = filtered.filter(adv =>
            adv.name.toLowerCase().includes(searchLower) ||
            adv.shortDesc.toLowerCase().includes(searchLower)
        );
    }

    if (filtered.length === 0) {
        grid.innerHTML = `<div class="loading-spinner">✨ No adventures match your filters. Try something else! ✨</div>`;
        return;
    }

    grid.innerHTML = filtered.map(adv => `
        <div class="adventure-card" data-id="${adv.id}">
            <div class="card-image" style="background-image: url('../assets/images/adventure/${adv.image}')">
                <span class="intensity-badge intensity-${adv.intensity}">${adv.intensity.toUpperCase()}</span>
            </div>
            <div class="card-content">
                <h3 class="card-title">${adv.name}</h3>
                <p class="card-desc">${adv.shortDesc.substring(0, 80)}${adv.shortDesc.length > 80 ? '...' : ''}</p>
                <div class="card-meta">
                    <span>🏔️ ${adv.distanceFromAirport.split(',')[0]}</span>
                    <span>💰 ${adv.costRange.split(' ')[0]}</span>
                </div>
            </div>
        </div>
    `).join("");

    // Add click listeners to cards
    document.querySelectorAll(".adventure-card").forEach(card => {
        card.addEventListener("click", () => {
            const id = parseInt(card.dataset.id);
            const adventure = allAdventures.find(a => a.id === id);
            if (adventure) openModal(adventure);
        });
    });
}

// Open modal with adventure details
function openModal(adv) {
    const modal = document.getElementById("adventureModal");
    const modalContent = document.getElementById("modalContent");

    const agenciesHtml = adv.agencies && adv.agencies.length > 0 ?
        `<div class="agencies-list">
            <h3>Recommended Agencies ✨</h3>
            ${adv.agencies.map(agency => `
                <div class="agency-item">
                    <span class="agency-name">${agency.name}</span>
                    <a href="${agency.link}" target="_blank" class="agency-link" rel="noopener">Check Offer →</a>
                </div>
            `).join("")}
            <p style="font-size: 0.7rem; margin-top: 1rem; color: #666;">*Booking through these links helps support Sensenepal. Thank you!</p>
        </div>` : `<p style="margin-top: 1rem; color: #666;">✨ Check local operators near the destination for this activity.</p>`;

    modalContent.innerHTML = `
        <div class="adventure-detail">
            <div class="detail-header">
                <img src="../assets/images/adventure/${adv.image}" alt="${adv.name}" class="detail-image" onerror="this.src='../assets/images/placeholder.jpg'">
                <div class="detail-title">
                    <h2>${adv.name}</h2>
                    <span class="intensity-badge intensity-${adv.intensity}">${adv.intensity.toUpperCase()}</span>
                </div>
            </div>
            <p>${adv.fullDesc}</p>
            <div class="info-grid">
                <div class="info-card"><h4>📍 Distance from Airport</h4><p>${adv.distanceFromAirport}</p></div>
                <div class="info-card"><h4>💰 Estimated Cost</h4><p>${adv.costRange}</p></div>
                <div class="info-card"><h4>📅 Best Season</h4><p>${adv.bestSeason}</p></div>
                <div class="info-card"><h4>⏱️ Duration</h4><p>${adv.duration}</p></div>
                <div class="info-card"><h4>🗺️ Location</h4><p>${adv.location}</p></div>
            </div>
            ${agenciesHtml}
        </div>
    `;

    modal.style.display = "flex";
}

// Close modal
function closeModal() {
    const modal = document.getElementById("adventureModal");
    if (modal) modal.style.display = "none";
}

// Set up filters
function setupFilters() {
    const filterBtns = document.querySelectorAll(".filter-btn");
    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentFilterIntensity = btn.dataset.intensity;
            renderAdventures();
        });
    });

    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            currentSearchTerm = e.target.value;
            renderAdventures();
        });
    }
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
    renderAdventures();
    setupFilters();

    // Modal close handlers
    const modal = document.getElementById("adventureModal");
    const closeBtn = modal?.querySelector(".close");
    if (closeBtn) closeBtn.onclick = closeModal;
    if (modal) window.onclick = (e) => { if (e.target === modal) closeModal(); };
});