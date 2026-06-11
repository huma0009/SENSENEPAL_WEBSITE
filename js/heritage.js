// Heritage.js - Complete Heritage Database for Sensenepal
// Covers: UNESCO Sites, Durbar Squares, Temples, Stupas, Pilgrimages

const heritageSites = [
    // ========== DURBAR SQUARES (UNESCO) ==========
    {
        id: 1,
        name: "Kathmandu Durbar Square (Hanuman Dhoka)",
        type: "durbar",
        region: "kathmandu",
        unesco: true,
        location: "Kathmandu (Basantapur)",
        shortDesc: "The royal palace square of ancient Kathmandu — living goddess, temple, and king's legacy.",
        fullDesc: "Hanuman Dhoka is named after the monkey god Hanuman guarding the palace. The square contains the Royal Palace, Taleju Temple, Kumari Ghar (home of the living goddess), and dozens of temples from the Malla and Shah eras.",
        image: "ktm-durbar.jpg",
        era: "Malla (12th-18th century) & Shah",
        architecture: "Nepali pagoda, Shikhara",
        entryFee: "NPR 1000 for foreigners",
        openingHours: "7:00 AM - 7:00 PM",
        specialties: ["Kumari (Living Goddess)", "Taleju Temple", "Basanta Pur Tower", "Kal Bhairav stone", "King Pratap Malla's pillar"],
        bestFor: ["Living Goddess darshan", "Architecture lovers", "Street photographers"]
    },
    {
        id: 2,
        name: "Patan Durbar Square",
        type: "durbar",
        region: "kathmandu",
        unesco: true,
        location: "Lalitpur (Patan)",
        shortDesc: "The most artistically refined durbar square — Krishna Temple and Newari masterpieces.",
        fullDesc: "Patan is known as the 'City of Fine Arts'. The square has the highest concentration of temples in Nepal. The Krishna Mandir is a masterpiece of stone architecture.",
        image: "patan-durbar.jpg",
        era: "Malla (16th-18th century)",
        architecture: "Nepali pagoda, Shikhara stone",
        entryFee: "NPR 1000 for foreigners",
        openingHours: "7:00 AM - 7:00 PM",
        specialties: ["Krishna Mandir (stone temple)", "Patan Museum", "Golden Temple (Hiranya Varna)", "Royal bath (Tushahity)", "Mahabouddha Temple"],
        bestFor: ["Art lovers", "Museum enthusiasts", "Temple architecture"]
    },
    {
        id: 3,
        name: "Bhaktapur Durbar Square",
        type: "durbar",
        region: "kathmandu",
        unesco: true,
        location: "Bhaktapur (Bhadgaon)",
        shortDesc: "The best preserved durbar square — like walking into medieval Nepal.",
        fullDesc: "Bhaktapur was the capital of the Malla kingdom. The square survived the 1934 earthquake but was damaged in 2015. The 55-Window Palace, Golden Gate, and Nyatapola Temple are masterpieces.",
        image: "bhaktapur-durbar.jpg",
        era: "Malla (12th-18th century)",
        architecture: "Nepali pagoda",
        entryFee: "NPR 1500 for foreigners",
        openingHours: "7:00 AM - 7:00 PM",
        specialties: ["55-Window Palace", "Golden Gate (Sun Dhoka)", "Nyatapola Temple (5-story tallest)", "King Bhupatindra Malla statue", "Pottery Square"],
        bestFor: ["Best preserved square", "Pottery watching", "Authentic Newari culture"]
    },
    
    // ========== STUPAS & MONASTERIES (UNESCO) ==========
    {
        id: 4,
        name: "Swayambhunath Stupa (Monkey Temple)",
        type: "stupa",
        region: "kathmandu",
        unesco: true,
        location: "Kathmandu (hilltop west of city)",
        shortDesc: "The ancient 'Self-Created' stupa — monkeys, prayer flags, and Kathmandu views.",
        fullDesc: "Legend says the Kathmandu Valley was a lake, and Swayambhu emerged from a lotus. The stupa is sacred to both Buddhists and Hindus. The eyes of Buddha watch over the valley.",
        image: "swayambhu.jpg",
        era: "5th century (Licchavi)",
        architecture: "Stupa (Tibetan/Nepali)",
        entryFee: "NPR 200 for foreigners",
        openingHours: "24 hours",
        specialties: ["Monkey inhabitants", "Eyes of Buddha", "Harati Temple (goddess of children)", "360° Kathmandu view", "Prayer wheels"],
        bestFor: ["Sunset views", "Monkey watching", "Buddhist blessings"]
    },
    {
        id: 5,
        name: "Boudhanath Stupa",
        type: "stupa",
        region: "kathmandu",
        unesco: true,
        location: "Kathmandu (eastern outskirts)",
        shortDesc: "One of the largest stupas in the world — Tibetan Buddhism's heart in Nepal.",
        fullDesc: "Boudhanath is the center of Tibetan Buddhism in Nepal. The massive mandala design is visible from above. The stupa survived the 2015 earthquake with minor damage.",
        image: "boudhanath.jpg",
        era: "5th-7th century (Licchavi), rebuilt 14th century",
        architecture: "Tibetan stupa (mandala)",
        entryFee: "NPR 400 for foreigners",
        openingHours: "24 hours",
        specialties: ["Massive white dome", "All-seeing eyes of Buddha", "Tibetan monasteries surrounding", "Butter lamp offerings", "Kora (circumambulation)"],
        bestFor: ["Tibetan Buddhist culture", "Evening puja", "Meditation"]
    },
    {
        id: 6,
        name: "Namobuddha Monastery",
        type: "stupa",
        region: "east",
        unesco: false,
        location: "Kavrepalanchok (east of Kathmandu)",
        shortDesc: "The site where Buddha fed himself to a starving tigress — powerful compassion.",
        fullDesc: "Namobuddha is one of the most important Buddhist pilgrimage sites. A prince (previous life of Buddha) offered his body to a starving tigress. The monastery offers stunning Himalayan views.",
        image: "namobuddha.jpg",
        era: "Ancient (mentioned in Jataka tales)",
        architecture: "Tibetan monastery",
        entryFee: "Free (donations welcome)",
        openingHours: "Sunrise - Sunset",
        specialties: ["Compassion story", "Stupa with Buddha's relic", "Himalayan view", "Meditation retreats", "Less crowded than Boudha"],
        bestFor: ["Buddhist pilgrims", "Day trips from Kathmandu", "Peace seekers"]
    },
    
    // ========== TEMPLES (UNESCO & SACRED) ==========
    {
        id: 7,
        name: "Changunarayan Temple",
        type: "temple",
        region: "kathmandu",
        unesco: true,
        location: "Changunarayan (east of Kathmandu)",
        shortDesc: "The oldest temple in the Kathmandu Valley — Vishnu's ancient home.",
        fullDesc: "Dedicated to Lord Vishnu, this temple dates back to the 4th century. The stone inscriptions here are the oldest in Nepal. The temple survived the 2015 earthquake.",
        image: "changunarayan.jpg",
        era: "4th century (Licchavi)",
        architecture: "Nepali pagoda",
        entryFee: "NPR 300 for foreigners",
        openingHours: "7:00 AM - 6:00 PM",
        specialties: ["Oldest temple in valley", "Garuda statue (ancient)", "Stone inscriptions (464 CE)", "Wood carvings", "Vishnu's 10 avatars"],
        bestFor: ["History buffs", "Architecture lovers", "Oldest stone inscriptions"]
    },
    {
        id: 8,
        name: "Pashupatinath Temple",
        type: "temple",
        region: "kathmandu",
        unesco: true,
        location: "Kathmandu (east, on Bagmati River)",
        shortDesc: "Nepal's most sacred Hindu temple — Lord Shiva's holiest abode.",
        fullDesc: "Pashupatinath is the holiest Hindu temple in Nepal. Only Hindus are allowed inside the main temple. The Bagmati River banks are used for open-air cremations. The temple complex has hundreds of Shiva lingams.",
        image: "pashupatinath.jpg",
        era: "5th century (Licchavi), rebuilt 1692",
        architecture: "Nepali pagoda (two-tiered golden roof)",
        entryFee: "NPR 1000 for foreigners (main temple area)",
        openingHours: "4:00 AM - 9:00 PM (main temple)",
        specialties: ["Jyotirlinga (one of 12)", "Bagmati cremation ghats", "Sadhus (holy men)", "Maha Shivaratri festival", "Pashupatinath's golden roof"],
        bestFor: ["Hindu pilgrims", "Spiritual experiences", "Festival travelers"]
    },
    {
        id: 9,
        name: "Lumbini (Birthplace of Buddha)",
        type: "pilgrimage",
        region: "terai",
        unesco: true,
        location: "Rupandehi (southern Terai)",
        shortDesc: "The birthplace of Lord Buddha — the holiest Buddhist site in the world.",
        fullDesc: "Queen Mayadevi gave birth to Siddhartha Gautama (Buddha) in Lumbini in 563 BCE. The sacred garden contains the Marker Stone (exact birthplace). Monasteries from Japan, China, Vietnam, Thailand, and many countries line the monastic zone.",
        image: "lumbini.jpg",
        era: "563 BCE (birthplace of Buddha)",
        architecture: "Maya Devi Temple, international monasteries",
        entryFee: "NPR 500 for foreigners (complex entry)",
        openingHours: "6:00 AM - 6:00 PM",
        specialties: ["Marker Stone (exact birthplace)", "Ashokan Pillar (249 BCE)", "Maya Devi Temple", "Eternal Peace Flame", "Monastic zone (42 monasteries)"],
        bestFor: ["Buddhist pilgrims", "Peace seekers", "Architecture tours"]
    },
    {
        id: 10,
        name: "Muktinath Temple",
        type: "pilgrimage",
        region: "west",
        unesco: false,
        location: "Mustang (Thorong La Pass)",
        shortDesc: "Sacred to both Hindus and Buddhists — 108 water spouts at 3,710m.",
        fullDesc: "Muktinath means 'Place of Liberation'. Hindus call it Mukti Kshetra. Buddhists call it Chumig Gyatsa (108 waters). The temple has 108 water spouts in the shape of cow heads.",
        image: "muktinath.jpg",
        era: "Ancient (mentioned in Mahabharata)",
        architecture: "Pagoda style",
        entryFee: "Free (donations welcome)",
        openingHours: "Sunrise - Sunset",
        specialties: ["108 water spouts", "Eternal flame (natural gas)", "Jwala Mai Temple (fire burning on water)", "Annapurna Circuit route", "High altitude pilgrimage"],
        bestFor: ["Pilgrimage trekkers", "Annapurna Circuit travelers", "Hindu pilgrims"]
    },
    {
        id: 11,
        name: "Manakamana Temple",
        type: "temple",
        region: "west",
        unesco: false,
        location: "Gorkha (hilltop)",
        shortDesc: "The 'Wish-Fulfilling' goddess — reachable by cable car.",
        fullDesc: "Manakamana (Manas + Kamana = heart's desire) is believed to grant wishes. The cable car ride offers spectacular views of the Trisuli River valley and Himalayan range.",
        image: "manakamana.jpg",
        era: "17th century",
        architecture: "Nepali pagoda",
        entryFee: "Free (cable car: NPR 800 return)",
        openingHours: "6:00 AM - 6:00 PM",
        specialties: ["Cable car ride", "Wish fulfillment", "Mountain views", "Animal sacrifice offered", "Weekend pilgrimage"],
        bestFor: ["Wish seekers", "Day trips", "Short pilgrimage"]
    },
    {
        id: 12,
        name: "Krishna Mandir (Patan)",
        type: "temple",
        region: "kathmandu",
        unesco: true,
        location: "Patan Durbar Square",
        shortDesc: "The only stone shikhara temple in the square — Ramayana carved in stone.",
        fullDesc: "Built by King Siddhi Narasimha Malla in 1637. The temple is entirely made of stone. The walls have carvings depicting scenes from the Ramayana and Mahabharata.",
        image: "krishna-mandir.jpg",
        era: "1637 (Malla)",
        architecture: "Shikhara (stone)",
        entryFee: "Included in Durbar Square ticket",
        openingHours: "7:00 AM - 7:00 PM",
        specialties: ["Stone construction", "Ramayana carvings", "21 spires", "Only stone temple in Patan", "Krishna Janmashtami celebrations"],
        bestFor: ["Architecture lovers", "Stone temple enthusiasts", "Festival visitors"]
    },
    {
        id: 13,
        name: "Janaki Mandir (Janakpur)",
        type: "temple",
        region: "terai",
        unesco: false,
        location: "Janakpur (eastern Terai)",
        shortDesc: "The birthplace of Sita — stunning white marble palace-temple.",
        fullDesc: "Janakpur is where King Janaka ruled and where Sita (Hindu goddess, wife of Rama) was born. The temple is a blend of Hindu and Muslim architecture — over 100 rooms, all white marble.",
        image: "janaki.jpg",
        era: "1910 (rebuilt), original ancient",
        architecture: "Rajput (Indian) and Nepali blend",
        entryFee: "Free (donations welcome)",
        openingHours: "6:00 AM - 8:00 PM",
        specialties: ["White marble", "Sita's birthplace", "Ram-Janaki Vivaha Panchami", "Over 100 rooms", "Pilgrimage from India"],
        bestFor: ["Ramayan pilgrims", "Architecture lovers", "Terai culture"]
    },
    
    // ========== HIDDEN GEMS & OTHER HERITAGE ==========
    {
        id: 14,
        name: "Panauti",
        type: "hidden",
        region: "kathmandu",
        unesco: false,
        location: "Kavrepalanchok (east of Kathmandu)",
        shortDesc: "A preserved medieval Newari town at the confluence of three rivers.",
        fullDesc: "Panauti is a hidden gem — less touristy than Bhaktapur. The Indreshwar Temple is the oldest surviving temple in Nepal. The riverside ghats are peaceful.",
        image: "panauti.jpg",
        era: "13th-18th century",
        architecture: "Newari medieval",
        entryFee: "Free (donations appreciated)",
        openingHours: "24 hours",
        specialties: ["Indreshwar Temple (oldest in Nepal)", "Triveni ghat (river confluence)", "Makar Mela (every 12 years)", "Brahmayani Temple", "Unchanged medieval feel"],
        bestFor: ["Offbeat heritage", "Photography", "Peaceful walks"]
    },
    {
        id: 15,
        name: "Bandipur",
        type: "hidden",
        region: "west",
        unesco: false,
        location: "Tanahun (between Kathmandu and Pokhara)",
        shortDesc: "Newari hill town with Himalayan views and preserved architecture.",
        fullDesc: "Bandipur is a beautifully preserved Newari town on a hilltop. Cars are not allowed in the main street. The view of the Annapurna range is spectacular.",
        image: "bandipur-heritage.jpg",
        era: "18th-19th century (Newari traders)",
        architecture: "Newari traditional",
        entryFee: "Free",
        openingHours: "24 hours",
        specialties: ["Main street (no cars)", "Khada Devi Shikhar Temple", "Siddha Gufa (cave)", "Himalayan viewpoint", "Traditional Newari houses"],
        bestFor: ["Weekend escapes", "Heritage walks", "Mountain photography"]
    },
    {
        id: 16,
        name: "Rani Mahal (Palpa)",
        type: "hidden",
        region: "west",
        unesco: false,
        location: "Palpa (near Tansen)",
        shortDesc: "The 'Taj Mahal of Nepal' — a palace built for love.",
        fullDesc: "Rani Mahal was built by General Khadga Shamsher in memory of his beloved wife Tej Kumari Devi. The palace sits on the banks of the Kali Gandaki River.",
        image: "rani-mahal.jpg",
        era: "1893 (Shah/Rana)",
        architecture: "Neoclassical (European-inspired)",
        entryFee: "Free",
        openingHours: "Sunrise - Sunset",
        specialties: ["Built for love", "Kali Gandaki river bank", "Restored after 2015", "Wedding photos location", "Less visited"],
        bestFor: ["Romantic spots", "Photography", "History lovers"]
    },
    {
        id: 17,
        name: "Gorkha Durbar",
        type: "hidden",
        region: "west",
        unesco: false,
        location: "Gorkha (hilltop)",
        shortDesc: "Birthplace of King Prithvi Narayan Shah — the unifier of Nepal.",
        fullDesc: "Gorkha Durbar is the ancestral palace of the Shah kings. Prithvi Narayan Shah was born here before conquering Kathmandu and unifying Nepal. The hilltop offers stunning views.",
        image: "gorkha-durbar.jpg",
        era: "16th century (Shah)",
        architecture: "Nepali palace + temple",
        entryFee: "Free (donations welcome)",
        openingHours: "8:00 AM - 5:00 PM",
        specialties: ["Kalinchowk Bhagwati Temple", "Museum of Shah history", "View of Manaslu", "Birthplace of unifier king", "Gorkha soldiers' origin"],
        bestFor: ["History buffs", "Nepali unification story", "Mountain views"]
    },
    {
        id: 18,
        name: "Pathivara Temple",
        type: "pilgrimage",
        region: "east",
        unesco: false,
        location: "Taplejung (eastern Nepal)",
        shortDesc: "Sacred hilltop temple with Kanchenjunga backdrop — by helicopter or trek.",
        fullDesc: "Pathivara Devi is a powerful goddess temple at 3,794m. Pilgrims hike from Phidim or take a helicopter from Taplejung. The view of Kanchenjunga is breathtaking.",
        image: "pathivara.jpg",
        era: "Ancient",
        architecture: "Simple shrine",
        entryFee: "Free (helicopter costs vary)",
        openingHours: "Sunrise - Sunset",
        specialties: ["Kanchenjunga view", "Helicopter pilgrimages", "Goddess of wishes", "Remote location", "Trek + pilgrimage"],
        bestFor: ["Pilgrimage trekkers", "Helicopter tours", "Mountain goddess"]
    },
    {
        id: 19,
        name: "Baraha Chetra (Barahachhetra)",
        type: "pilgrimage",
        region: "east",
        unesco: false,
        location: "Sunsari (Koshi River)",
        shortDesc: "Sacred site where the Koshi River meets the underworld — a Vishnu temple.",
        fullDesc: "Baraha Chetra is dedicated to Lord Vishnu's boar incarnation (Varaha). The temple sits at the confluence of the Koshi River and the mythical underworld river.",
        image: "baraha.jpg",
        era: "Ancient (Mahabharata connection)",
        architecture: "Pagoda style",
        entryFee: "Free",
        openingHours: "6:00 AM - 7:00 PM",
        specialties: ["Varaha (boar) incarnation", "Koshi river confluence", "Makar Mela (January)", "Pilgrimage from India", "Peaceful riverbank"],
        bestFor: ["Hindu pilgrims", "River spirituality", "Makar Sankranti visit"]
    },
    {
        id: 20,
        name: "Pandeshwor Mahadev",
        type: "temple",
        region: "west",
        unesco: false,
        location: "Parbat district",
        shortDesc: "Shiva temple at the confluence of Kali Gandaki and Modi rivers.",
        fullDesc: "Pandeshwor is a lesser-known Shiva temple located at the river confluence. The setting is peaceful, surrounded by hills and flowing rivers.",
        image: "pandeshwor.jpg",
        era: "Ancient",
        architecture: "Simple pagoda",
        entryFee: "Free",
        openingHours: "Sunrise - Sunset",
        specialties: ["River confluence", "Shiva lingam", "Peaceful atmosphere", "Local pilgrimage", "Off the tourist path"],
        bestFor: ["Peace seekers", "Local pilgrimage", "River photography"]
    },
    {
        id: 21,
        name: "Malika Arjun",
        type: "pilgrimage",
        region: "far-west",
        unesco: false,
        location: "Darchula/Doti (far-west)",
        shortDesc: "Remote hilltop temple with both Hindu and Buddhist significance.",
        fullDesc: "Malika Arjun is a sacred site where both Hindus and Buddhists worship. It's located on the border of Darchula and Doti districts. The trek is challenging but rewarding.",
        image: "malika-arjun.jpg",
        era: "Ancient",
        architecture: "Simple shrine",
        entryFee: "Free",
        openingHours: "Sunrise - Sunset",
        specialties: ["Hindu-Buddhist syncretism", "Remote trekking", "Far-west pilgrimage", "Untouched nature"],
        bestFor: ["Remote pilgrims", "Syncretic culture", "Adventure travel"]
    },
    {
        id: 22,
        name: "Brindabashini Temple",
        type: "temple",
        region: "west",
        unesco: false,
        location: "Pokhara (Bindhyabasini area)",
        shortDesc: "The guardian goddess temple of Pokhara — old town's spiritual heart.",
        fullDesc: "Bindhyabasini Temple is the most important temple in Pokhara. The goddess is believed to protect the city. The temple area offers views of Phewa Lake and the Annapurna range.",
        image: "brindabashini.jpg",
        era: "18th century (Shah)",
        architecture: "Pagoda style",
        entryFee: "Free",
        openingHours: "6:00 AM - 8:00 PM",
        specialties: ["Guardian of Pokhara", "Annapurna view", "Saturday goat sacrifices", "Old Pokhara area", "Peaceful square"],
        bestFor: ["Pokhara sightseeing", "Local culture", "Evening aarti"]
    },
    {
        id: 23,
        name: "Tansen Durbar",
        type: "hidden",
        region: "west",
        unesco: false,
        location: "Tansen, Palpa",
        shortDesc: "Historic palace overlooking the Kali Gandaki gorge.",
        fullDesc: "Tansen was the capital of the Sen kingdom before unification. The durbar square has a palace, temples, and Newari architecture. The view of Dhaulagiri is spectacular.",
        image: "tansen-durbar.jpg",
        era: "16th-18th century (Sen)",
        architecture: "Newari palace style",
        entryFee: "Free",
        openingHours: "24 hours (exterior only)",
        specialties: ["Sen-era palace ruins", "Amar Narayan Temple", "Bhagwati Temple", "Dhaulagiri view", "Palpali caps market"],
        bestFor: ["History walk", "Newari architecture", "Mountain photography"]
    },
    
    // Additional from your list
    {
        id: 24,
        name: "Gadi Mai Mela Site",
        type: "pilgrimage",
        region: "terai",
        unesco: false,
        location: "Bariyarpur, Sarlahi",
        shortDesc: "The site of the massive animal sacrifice festival every 5 years.",
        fullDesc: "Gadi Mai is a temple of the goddess Gadhimai. The animal sacrifice festival happens every 5 years, attracting millions. The temple is quiet between festivals.",
        image: "gadhimai.jpg",
        era: "18th century",
        architecture: "Terai-style temple",
        entryFee: "Free",
        openingHours: "6:00 AM - 6:00 PM",
        specialties: ["Gadhimai festival (every 5 years)", "Controversial sacrifice", "Terai culture", "Hundreds of thousands of pilgrims"],
        bestFor: ["Cultural anthropology", "Terai pilgrimage", "Festival timing"]
    },
    {
        id: 25,
        name: "Kashmiri Mosque (Kathmandu)",
        type: "hidden",
        region: "kathmandu",
        unesco: false,
        location: "Kathmandu (Ghantaghar area)",
        shortDesc: "The oldest mosque in Nepal — built by Kashmiri merchants.",
        fullDesc: "The Kashmiri Taqiya Mosque was built in the 15th century by Kashmiri traders. It represents the long history of Muslim presence in Kathmandu.",
        image: "kashmiri-mosque.jpg",
        era: "15th century (Malla)",
        architecture: "Mughal-influenced",
        entryFee: "Free (modest dress required)",
        openingHours: "Prayer times",
        specialties: ["Oldest mosque in Nepal", "Kashmiri traders history", "Religious harmony", "Friday prayers"],
        bestFor: ["Interfaith understanding", "Hidden history", "Quiet reflection"]
    },
    {
        id: 26,
        name: "Bishnumati River Ghats",
        type: "hidden",
        region: "kathmandu",
        unesco: false,
        location: "Kathmandu (near Swayambhu)",
        shortDesc: "Peaceful river ghats away from the crowds.",
        fullDesc: "The Bishnumati River is smaller than the Bagmati but has historic ghats and temples. It's less visited, making it peaceful for reflection.",
        image: "bishnumati.jpg",
        era: "Various",
        architecture: "Traditional ghats",
        entryFee: "Free",
        openingHours: "24 hours",
        specialties: ["Less crowded", "Historic temples", "Local life", "Walking paths"],
        bestFor: ["Local experience", "Peaceful walks", "Photography"]
    }
];

// DOM Elements
let currentType = "all";
let currentUnesco = "all";
let currentRegion = "all";
let currentSearchTerm = "";

// Render heritage cards
function renderHeritage() {
    const grid = document.getElementById("heritageGrid");
    if (!grid) return;

    let filtered = [...heritageSites];

    if (currentType !== "all") {
        filtered = filtered.filter(item => item.type === currentType);
    }

    if (currentUnesco !== "all") {
        if (currentUnesco === "unesco") {
            filtered = filtered.filter(item => item.unesco === true);
        } else if (currentUnesco === "non-unesco") {
            filtered = filtered.filter(item => !item.unesco);
        }
    }

    if (currentRegion !== "all") {
        filtered = filtered.filter(item => item.region === currentRegion);
    }

    if (currentSearchTerm) {
        const searchLower = currentSearchTerm.toLowerCase();
        filtered = filtered.filter(item =>
            item.name.toLowerCase().includes(searchLower) ||
            item.shortDesc.toLowerCase().includes(searchLower) ||
            item.location.toLowerCase().includes(searchLower)
        );
    }

    if (filtered.length === 0) {
        grid.innerHTML = `<div class="loading-spinner">✨ No heritage sites match your filters. Try a different category! ✨</div>`;
        return;
    }

    const typeLabels = {
        "durbar": "🏰 Durbar Square",
        "temple": "🛕 Temple",
        "stupa": "🕉️ Stupa/Monastery",
        "pilgrimage": "🙏 Pilgrimage",
        "hidden": "✨ Hidden Gem"
    };

    grid.innerHTML = filtered.map(item => `
        <div class="heritage-card" data-id="${item.id}">
            <div class="heritage-card-image" style="background-image: url('../assets/images/heritage/${item.image}')">
                <span class="type-badge">${typeLabels[item.type] || "🛕 Heritage"}</span>
                ${item.unesco ? '<span class="unesco-badge">UNESCO 🏛️</span>' : ''}
            </div>
            <div class="heritage-card-content">
                <h3 class="heritage-card-title">${escapeHtml(item.name)}</h3>
                <div class="heritage-card-location">📍 ${escapeHtml(item.location)}</div>
                <p class="heritage-card-desc">${escapeHtml(item.shortDesc)}</p>
                <span class="heritage-card-era">📜 ${item.era}</span>
            </div>
        </div>
    `).join("");

    document.querySelectorAll(".heritage-card").forEach(card => {
        card.addEventListener("click", () => {
            const id = parseInt(card.dataset.id);
            const item = heritageSites.find(i => i.id === id);
            if (item) openHeritageModal(item);
        });
    });
}

// Escape HTML function
function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

// Open modal
function openHeritageModal(item) {
    const modal = document.getElementById("heritageModal");
    const modalContent = document.getElementById("modalContent");

    const specialtiesHtml = item.specialties.map(s => `<span class="feature-tag" style="background: var(--mustard); padding: 0.2rem 0.6rem; border-radius: 40px; font-size: 0.7rem; margin-right: 0.3rem;">${escapeHtml(s)}</span>`).join("");

    modalContent.innerHTML = `
        <div class="heritage-detail">
            <div class="detail-header">
                <img src="../assets/images/heritage/${item.image}" alt="${item.name}" class="detail-image" onerror="this.src='../assets/images/placeholder.jpg'">
                <div class="detail-title">
                    <h2>${escapeHtml(item.name)}</h2>
                    <div class="detail-badges">
                        <span class="type-badge" style="position: relative;">${item.type}</span>
                        ${item.unesco ? '<span class="unesco-badge" style="position: relative;">UNESCO World Heritage</span>' : ''}
                    </div>
                </div>
            </div>
            <p><strong>${escapeHtml(item.shortDesc)}</strong></p>
            <p>${escapeHtml(item.fullDesc)}</p>
            
            <div class="info-grid">
                <div class="info-card"><h4>📍 Location</h4><p>${escapeHtml(item.location)}</p></div>
                <div class="info-card"><h4>📅 Era</h4><p>${escapeHtml(item.era)}</p></div>
                <div class="info-card"><h4>🏛️ Architecture</h4><p>${escapeHtml(item.architecture)}</p></div>
                ${item.entryFee ? `<div class="info-card"><h4>💰 Entry Fee</h4><p>${escapeHtml(item.entryFee)}</p></div>` : ''}
                ${item.openingHours ? `<div class="info-card"><h4>⏰ Opening Hours</h4><p>${escapeHtml(item.openingHours)}</p></div>` : ''}
            </div>

            <div>
                <h4>✨ Highlights</h4>
                <div style="margin-top: 0.5rem;">${specialtiesHtml}</div>
            </div>

            <div style="margin-top: 1.5rem;">
                <h4>🎯 Best For</h4>
                <div style="margin-top: 0.5rem;">${item.bestFor.map(b => `<span class="feature-tag" style="background: var(--warm-sand); padding: 0.2rem 0.6rem; border-radius: 40px; font-size: 0.7rem; margin-right: 0.3rem;">${escapeHtml(b)}</span>`).join("")}</div>
            </div>
        </div>
    `;

    modal.style.display = "flex";
}

function closeHeritageModal() {
    const modal = document.getElementById("heritageModal");
    if (modal) modal.style.display = "none";
}

// Setup filters
function setupFilters() {
    const typeBtns = document.querySelectorAll(".filter-btn");
    typeBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            typeBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentType = btn.dataset.type;
            renderHeritage();
        });
    });

    const unescoFilter = document.getElementById("unescoFilter");
    if (unescoFilter) {
        unescoFilter.addEventListener("change", (e) => {
            currentUnesco = e.target.value;
            renderHeritage();
        });
    }

    const regionFilter = document.getElementById("regionFilter");
    if (regionFilter) {
        regionFilter.addEventListener("change", (e) => {
            currentRegion = e.target.value;
            renderHeritage();
        });
    }

    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            currentSearchTerm = e.target.value;
            renderHeritage();
        });
    }
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
    renderHeritage();
    setupFilters();

    const modal = document.getElementById("heritageModal");
    const closeBtn = modal?.querySelector(".close");
    if (closeBtn) closeBtn.onclick = closeHeritageModal;
    if (modal) window.addEventListener('click', (e) => { if (e.target === modal) closeHeritageModal(); });
});