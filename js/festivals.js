// Festivals & Events Data
const festivals = [
    // Traditional Religious Festivals
    {
        id: 1,
        name: "Indra Jatra",
        type: "religious",
        month: "September",
        location: "Kathmandu (Basantapur Durbar Square)",
        shortDesc: "The biggest street festival in Kathmandu celebrating Indra, the god of rain.",
        fullDesc: "Eight days of masked dances, chariot processions, and the living goddess Kumari blessing the crowd. The erection of the lingo (pole) marks the start.",
        image: "indra-jatra.jpg",
        vibe: "⚡ Energetic, Crowded, Sacred",
        dates: "September (variable, usually 8 days)",
        bestFor: ["Culture lovers", "Photographers", "Anyone wanting to see Kumari"],
        travelerTip: "Arrive early for the chariot procession. Stay hydrated. Respect local customs.",
        bookingRequired: false,
        cost: "Free (food and donations optional)"
    },
    {
        id: 2,
        name: "Dashain",
        type: "religious",
        month: "October",
        location: "Nationwide (biggest in Kathmandu Valley)",
        shortDesc: "Nepal's biggest and most important festival — 15 days of family, blessings, and flying kites.",
        fullDesc: "Dashain celebrates the victory of good over evil. Families gather, receive tika and jamara from elders, fly kites, and swing on bamboo swings.",
        image: "dashain.jpg",
        vibe: "🏠 Family-focused, Festive, Traditional",
        dates: "September-October (15 days)",
        bestFor: ["Cultural immersion", "Family connections", "Kite flying"],
        travelerTip: "Most shops close during Dashain. Join a local family for tika on the 10th day.",
        bookingRequired: false,
        cost: "Free (gifts/tika optional)"
    },
    {
        id: 3,
        name: "Tihar (Deepawali)",
        type: "religious",
        month: "November",
        location: "Nationwide",
        shortDesc: "The festival of lights — honoring crows, dogs, cows, and brothers.",
        fullDesc: "Five days of worshipping animals and lighting oil lamps. Day 2 honors dogs (Kukur Tihar), Day 5 is Bhai Tika for brothers.",
        image: "tihar.jpg",
        vibe: "🪔 Beautiful, Peaceful, Colorful",
        dates: "October-November (5 days)",
        bestFor: ["Photography", "Animal lovers", "Light decorations"],
        travelerTip: "Walk through Thamel at night to see beautiful oil lamp displays.",
        bookingRequired: false,
        cost: "Free"
    },
    {
        id: 4,
        name: "Maha Shivaratri",
        type: "religious",
        month: "February",
        location: "Pashupatinath Temple (Kathmandu), nationwide",
        shortDesc: "The great night of Shiva — lakhs of pilgrims, sadhus, and cannabis.",
        fullDesc: "Devotees stay awake all night praying to Lord Shiva. Pashupatinath fills with sadhus (holy men) smoking cannabis, a sacred offering.",
        image: "shivaratri.jpg",
        vibe: "🔥 Intense, Mystical, Colourful",
        dates: "February-March (1 night/day)",
        bestFor: ["Spiritual seekers", "Photographers", "Cultural enthusiasts"],
        travelerTip: "The sadhus are happy to pose for photos but expect a small donation (rs 50-100).",
        bookingRequired: false,
        cost: "Free (donations optional)"
    },
    {
        id: 5,
        name: "Holi (Fagu Purnima)",
        type: "religious",
        month: "March",
        location: "Nationwide (biggest in Pokhara and Terai)",
        shortDesc: "Nepal's color festival — water balloons, colored powder, and pure joy.",
        fullDesc: "Celebrate the arrival of spring by throwing colored water and powder at friends and strangers. Pokhara's lakeside is wild.",
        image: "holi.jpg",
        vibe: "🌈 Chaotic, Happy, Messy",
        dates: "March (1-2 days)",
        bestFor: ["Party lovers", "Groups of friends", "Anyone who likes color"],
        travelerTip: "Wear old white clothes. Protect your phone in a ziplock. Join organized Holi events at hotels.",
        bookingRequired: false,
        cost: "Free (buy colors on the street for rs 50-200)"
    },
    {
        id: 6,
        name: "Buddha Purnima",
        type: "religious",
        month: "May",
        location: "Lumbini (birthplace), Swayambhunath, Boudhanath",
        shortDesc: "Celebrating the birth, enlightenment, and death of Lord Buddha.",
        fullDesc: "Pilgrims gather at stupas and monasteries. Butter lamps are lit. Peaceful chanting throughout the day.",
        image: "buddha-purnima.jpg",
        vibe: "🕯️ Peaceful, Spiritual, Tranquil",
        dates: "May (full moon)",
        bestFor: ["Meditation", "Peace seekers", "History buffs"],
        travelerTip: "Visit Boudhanath at sunset for the most magical atmosphere.",
        bookingRequired: false,
        cost: "Free"
    },
    {
        id: 7,
        name: "Bisket Jatra",
        type: "cultural",
        month: "April",
        location: "Bhaktapur",
        shortDesc: "New Year festival with chariot pulling, tug-of-war, and a towering lingo.",
        fullDesc: "Bhaktapur's biggest festival marks the Nepali New Year. Two massive chariots are pulled through narrow streets. A 25m lingo pole is erected.",
        image: "bisket.jpg",
        vibe: "🏮 Intense, Ancient, Loud",
        dates: "April (Nepali New Year, 4-5 days)",
        bestFor: ["Culture addicts", "Adventure travelers", "Photographers"],
        travelerTip: "Stay in Bhaktapur overnight to experience the dawn rituals.",
        bookingRequired: false,
        cost: "Free"
    },
    {
        id: 8,
        name: "Gai Jatra (Cow Festival)",
        type: "cultural",
        month: "August",
        location: "Kathmandu Valley (especially Patan)",
        shortDesc: "Processions of cows and cow-costumed kids celebrating death and satire.",
        fullDesc: "Families who lost a loved one in the past year lead a cow (or a boy dressed as one) through the streets. Later, satire and comedy take over.",
        image: "gai-jatra.jpg",
        vibe: "🐮 Whimsical, Sad-Happy, Funny",
        dates: "August (1 day)",
        bestFor: ["Unique cultural experiences", "Street photography"],
        travelerTip: "The afternoon comedy shows are in Newari — watch for the physical comedy.",
        bookingRequired: false,
        cost: "Free"
    },
    {
        id: 9,
        name: "Rato Machhindranath Jatra",
        type: "religious",
        month: "April-May",
        location: "Patan (Lalitpur)",
        shortDesc: "One of the longest chariot festivals in Nepal — months of celebration.",
        fullDesc: "A massive chariot carrying the god Rato Machhindranath is pulled through Patan over several weeks. Ends with Bhoto Jatra.",
        image: "rato-machhindranath.jpg",
        vibe: "🚛 Massive, Community-driven, Ancient",
        dates: "April-June (variable, up to 2 months)",
        bestFor: ["Festival lovers", "Ethnographers", "Slow travelers"],
        travelerTip: "Check local dates before planning — it shifts each year.",
        bookingRequired: false,
        cost: "Free"
    },
    {
        id: 10,
        name: "Chaath Puja",
        type: "religious",
        month: "November",
        location: "Janakpur, Terai region, Kathmandu (riverbanks)",
        shortDesc: "Sun worship at sunrise and sunset — stunning Terai festival.",
        fullDesc: "Devotees fast and offer prayers to the setting and rising sun. Women stand waist-deep in rivers offering fruits and sweets.",
        image: "chaath.jpg",
        vibe: "🌅 Sacred, Beautiful, Photogenic",
        dates: "October-November (4 days)",
        bestFor: ["Photographers", "Spiritual travelers", "Early risers"],
        travelerTip: "The Bagmati riverbanks in Kathmandu host smaller celebrations if Janakpur is far.",
        bookingRequired: false,
        cost: "Free"
    },
    {
        id: 11,
        name: "Elephant Festival (Chitwan)",
        type: "cultural",
        month: "December",
        location: "Chitwan (Sauraha)",
        shortDesc: "Elephant soccer, races, and polo — controversial but popular.",
        fullDesc: "Part of Nepal Tourism Year promotions. Elephant parades, races, and the famous elephant soccer match.",
        image: "elephant.jpg",
        vibe: "🐘 Festive, Controversial, Family-friendly",
        dates: "December (1-2 days)",
        bestFor: ["Families", "Wildlife enthusiasts"],
        travelerTip: "Animal welfare concerns exist — watch and learn rather than riding.",
        bookingRequired: "Small entry fee",
        cost: "NPR 500-1000"
    },
    {
        id: 12,
        name: "Bull Fighting Festival (Taru Jati)",
        type: "cultural",
        month: "January",
        location: "Nuwakot, Taruka village",
        shortDesc: "Traditional Taru community bull fights — no blood, just strength.",
        fullDesc: "Different from Spanish bullfighting. Two bulls test strength against each other. The winning bull's owner gets prestige.",
        image: "bull-fighting.jpg",
        vibe: "🐂 Rural, Traditional, Exciting",
        dates: "January (Makar Sankranti)",
        bestFor: ["Offbeat travelers", "Cultural purists"],
        travelerTip: "Very local and remote — hire a guide or join an organized trip.",
        bookingRequired: false,
        cost: "Free (travel cost to Nuwakot)"
    },
    {
        id: 13,
        name: "Maghe Sankranti",
        type: "religious",
        month: "January",
        location: "Nationwide (especially Devghat, Janakpur)",
        shortDesc: "Winter solstice festival with ghee, molasses, and sesame sweets.",
        fullDesc: "Holy baths in river confluences. Eating tahari (yogurt, ghee, molasses, yam, sesame seed sweets).",
        image: "maghe.jpg",
        vibe: "🫕 Sweet, Warm, Family-oriented",
        dates: "January 14/15 (fixed)",
        bestFor: ["Food lovers", "Cultural experiences"],
        travelerTip: "Find tahari at any local sweet shop during Maghe Sankranti.",
        bookingRequired: false,
        cost: "Free (sweets cost rs 20-100)"
    },
    {
        id: 14,
        name: "Gadi Mai Mela",
        type: "religious",
        month: "December-January",
        location: "Bariyarpur, Sarlahi (Eastern Terai)",
        shortDesc: "Massive animal sacrifice festival every 5 years — intense and controversial.",
        fullDesc: "Millions of devotees gather every 5 years to sacrifice animals to the goddess Gadi Mai. The last was 2023.",
        image: "gadi-mai.jpg",
        vibe: "⚠️ Intense, Controversial, Massive",
        dates: "Every 5 years (next around 2028)",
        bestFor: ["Cultural anthropologists", "Adventure travelers"],
        travelerTip: "Not for the faint-hearted — huge crowds, animal sacrifice visible.",
        bookingRequired: false,
        cost: "Free"
    },
    {
        id: 15,
        name: "Makar Mela",
        type: "religious",
        month: "January",
        location: "Dolalghat, Panauti, Devghat",
        shortDesc: "Holy dips at river confluences during Makar Sankranti.",
        fullDesc: "Thousands bathe at Triveni (confluence of three rivers) in Panauti. Month-long fair with vendors and pilgrims.",
        image: "makar.jpg",
        vibe: "🛀 Holy, Crowded, Traditional",
        dates: "January (full month)",
        bestFor: ["Pilgrimage experiences", "River photography"],
        travelerTip: "Panauti is a beautiful Newari town worth exploring.",
        bookingRequired: false,
        cost: "Free"
    },
    // Music Festivals
    {
        id: 16,
        name: "Silence Festival",
        type: "music",
        month: "November",
        location: "Kathmandu (or outskirts)",
        shortDesc: "Nepal's premiere electronic music festival — peace, music, and nature.",
        fullDesc: "Multi-day electronic music festival focusing on underground artists, workshops, and sustainability.",
        image: "silence.jpg",
        vibe: "🎧 Chill, Artistic, Underground",
        dates: "November (3 days)",
        bestFor: ["Electronic music lovers", "Artists", "Night owls"],
        travelerTip: "Camping available. Bring layers — November nights are cold.",
        bookingRequired: true,
        cost: "$50-120 for passes",
        bookingLink: "https://www.silencefestival.com.np/"
    },
    {
        id: 17,
        name: "Jazzmandu (Jazz Festival)",
        type: "music",
        month: "November",
        location: "Kathmandu (multiple venues)",
        shortDesc: "Asia's largest jazz festival — international and local artists.",
        fullDesc: "10 days of jazz across Kathmandu. Free street performances and ticketed evening concerts at venues like Park Village.",
        image: "jazzmandu.jpg",
        vibe: "🎷 Smooth, Classy, International",
        dates: "November (10 days)",
        bestFor: ["Jazz lovers", "Evening culture", "Couples"],
        travelerTip: "Free daytime shows at Garden of Dreams. Book evening tickets early.",
        bookingRequired: "Free shows; paid concerts $10-30",
        cost: "Varies",
        bookingLink: "https://www.jazzmandu.org/"
    },
    {
        id: 18,
        name: "Pokhara Blues Festival",
        type: "music",
        month: "October-November",
        location: "Pokhara (Lakeside)",
        shortDesc: "Blues by the lake — intimate and soulful.",
        fullDesc: "Local and international blues artists perform at venues along Phewa Lake. Small, community-driven festival.",
        image: "blues.jpg",
        vibe: "🎸 Soulful, Lakeside, Intimate",
        dates: "October-November (2-3 days)",
        bestFor: ["Blues fans", "Travelers in Pokhara", "Chill vibes"],
        travelerTip: "Most shows are at lakeside restaurants — no ticket, just buy a drink.",
        bookingRequired: false,
        cost: "Free (drinks/food cover)"
    },
    // Adventure/Sports Events
    {
        id: 19,
        name: "Everest Marathon",
        type: "sports",
        month: "May",
        location: "Everest region (start: Gorak Shep)",
        shortDesc: "The highest marathon on Earth — from 5,300m down to Namche.",
        fullDesc: "Runners start at Everest Base Camp area and descend to Namche Bazaar. Altitude makes this brutally challenging.",
        image: "everest-marathon.jpg",
        vibe: "🏃 Extreme, Inspiring, Bucket-list",
        dates: "May 29 (anniversary of first summit)",
        bestFor: ["Ultra-marathoners", "Adventure athletes", "Spectators"],
        travelerTip: "Regular runners need altitude acclimatization. Volunteer as support crew.",
        bookingRequired: true,
        cost: "$500-1500",
        bookingLink: "https://www.everestmarathon.com/"
    },
    {
        id: 20,
        name: "Enfield Poker Run",
        type: "adventure",
        month: "May",
        location: "Kathmandu to Pokhara or Terai",
        shortDesc: "Royal Enfield riders, poker cards, and mountain roads.",
        fullDesc: "Motorcycle rally where riders collect playing cards at checkpoints. Best poker hand wins. More about the ride than the game.",
        image: "enfield.jpg",
        vibe: "🏍️ Brotherhood, Freedom, Road trip",
        dates: "May (1-3 days)",
        bestFor: ["Bikers", "Road trip lovers", "Adventure seekers"],
        travelerTip: "Rent a Royal Enfield in Thamel for the week. Join as a pillion if you don't ride.",
        bookingRequired: "Registration fee",
        cost: "$50-100"
    },
    {
        id: 21,
        name: "Nepal Riders Meet",
        type: "adventure",
        month: "October",
        location: "Kathmandu (usually Army Physical Training Centre)",
        shortDesc: "Motorcycle show, stunt displays, and riding community gathering.",
        fullDesc: "Nepal's biggest motorcycle gathering. Customs, vintage bikes, stunt competitions, group rides.",
        image: "riders-meet.jpg",
        vibe: "🏍️ Loud, Brotherhood, Excitement",
        dates: "October (1-2 days)",
        bestFor: ["Bikers", "Mechanics", "Photographers"],
        travelerTip: "Check their Facebook page for exact dates each year.",
        bookingRequired: "Small entry fee",
        cost: "NPR 200-500"
    },
    {
        id: 22,
        name: "Yak Ru (Yak Race)",
        type: "adventure",
        month: "December-January",
        location: "Manang (Chame)",
        shortDesc: "High-altitude yak racing and cultural festival.",
        fullDesc: "Semi-nomadic communities race yaks, compete in archery, and show traditional dress. Unique to Manang Valley.",
        image: "yak-ru.jpg",
        vibe: "🏔️ Remote, Traditional, Fun",
        dates: "December-January (2-3 days)",
        bestFor: ["Offbeat Nepal", "High-altitude adventure", "Photography"],
        travelerTip: "Reach Chame by jeep from Besisahar. Limited accommodation — book ahead.",
        bookingRequired: false,
        cost: "Free (travel to Manang costs)"
    },
    // Additional ones you'll love
    {
        id: 23,
        name: "Lhosar (Tibetan New Year)",
        type: "religious",
        month: "February",
        location: "Boudhanath, Tibetan settlements (Pokhara, Tansen)",
        shortDesc: "Sherpa, Tamang, and Gurung New Year with masked dances and butter lamps.",
        fullDesc: "Colourful processions at Boudha Stupa. Traditional costumes, folk dances, and feasts.",
        image: "lhosar.jpg",
        vibe: "🪘 Colourful, Joyful, Spiritual",
        dates: "February (varies)",
        bestFor: ["Culture lovers", "Boudha visitors", "Festival chasers"],
        travelerTip: "Go to Boudha early morning for the masked dance (cham).",
        bookingRequired: false,
        cost: "Free"
    },
    {
        id: 24,
        name: "Mani Rimdu",
        type: "religious",
        month: "October-November",
        location: "Tengboche Monastery (Everest region)",
        shortDesc: "Buddhist masked dances at the most beautiful monastery in the Himalayas.",
        fullDesc: "Nine days of ceremonies, masked dances, and blessings at Tengboche Monastery, backdrop of Ama Dablam.",
        image: "mani-rimdu.jpg",
        vibe: "🏔️ Sacred, Stunning backdrop, Spiritual",
        dates: "October-November (exact dates by monastery)",
        bestFor: ["Trekkers", "Buddhist culture", "Photographers"],
        travelerTip: "Time your Everest Base Camp trek to coincide with Mani Rimdu.",
        bookingRequired: false,
        cost: "Free (donations welcome)"
    },
    {
        id: 25,
        name: "Pokhara Street Festival",
        type: "cultural",
        month: "December",
        location: "Pokhara (Lakeside)",
        shortDesc: "Food, music, art, and beer by the lake.",
        fullDesc: "Lakeside closes to traffic for a weekend of food stalls, live music, craft beer, and performances.",
        image: "pokhara-street-fest.jpg",
        vibe: "🍺 Festive, Laid-back, Party",
        dates: "December (1 weekend)",
        bestFor: ["Backpackers", "Foodies", "Anyone in Pokhara"],
        travelerTip: "Best time to be in Pokhara — vibrant and lively.",
        bookingRequired: false,
        cost: "Free (food/drinks cost)"
    },
    {
        id: 26,
        name: "International Mountain Film Festival",
        type: "cultural",
        month: "December",
        location: "Kathmandu (various cinemas)",
        shortDesc: "The world's best mountain adventure films.",
        fullDesc: "Documentaries, adventure films, and climbing shorts from around the world. Meet filmmakers and adventurers.",
        image: "mountain-film.jpg",
        vibe: "🎥 Inspiring, Adventurous, Artistic",
        dates: "December (1 week)",
        bestFor: ["Film buffs", "Climbers", "Travel storytellers"],
        travelerTip: "Buy a festival pass for the best access.",
        bookingRequired: true,
        cost: "$30-100 for passes",
        bookingLink: "https://www.mountainfilm.com.np/"
    },
    {
        id: 27,
        name: "Bungy Fest",
        type: "adventure",
        month: "April-May",
        location: "The Last Resort (Bhote Koshi)",
        shortDesc: "Jump, eat, camp, repeat.",
        fullDesc: "Weekend of bungy jumps, canyon swings, live DJs, camping, and river vibes.",
        image: "bungy-fest.jpg",
        vibe: "🤸 Extreme, Party, Youthful",
        dates: "April-May (1 weekend)",
        bestFor: ["Thrill seekers", "Groups of friends", "Camping lovers"],
        travelerTip: "Book both bungy + canyon swing + overnight camping.",
        bookingRequired: true,
        cost: "$100-150 for package",
        bookingLink: "https://www.thelastresort.com.np/"
    },
    {
        id: 28,
        name: "Krishna Janmashtami",
        type: "religious",
        month: "August",
        location: "Patan (Krishna Mandir)",
        shortDesc: "Lord Krishna's birthday celebrated all night in Patan.",
        fullDesc: "Thousands gather at Patan's Krishna Mandir. Devotional songs, recitations, and all-night vigil.",
        image: "krishna.jpg",
        vibe: "🪔 Devotional, Night-long, Beautiful",
        dates: "August (full moon)",
        bestFor: ["Spiritual travelers", "Night photography"],
        travelerTip: "The temple is lit beautifully at night.",
        bookingRequired: false,
        cost: "Free"
    },
    {
        id: 29,
        name: "Sita Bibaha Panchami",
        type: "religious",
        month: "December",
        location: "Janakpur (Janaki Temple)",
        shortDesc: "Reenactment of the wedding of Ram and Sita.",
        fullDesc: "Thousands of pilgrims from Nepal and India gather in Janakpur. Processions, ceremonies, and festive atmosphere.",
        image: "sita-bibaha.jpg",
        vibe: "💒 Wedding, Joyful, Pilgrimage",
        dates: "December (Panchami day)",
        bestFor: ["Ramayan fans", "Cultural travelers", "Terai experience"],
        travelerTip: "Janakpur is underrated — stay a few days.",
        bookingRequired: false,
        cost: "Free"
    }
];

// DOM Elements
let currentFilterType = "all";
let currentMonth = "all";
let currentSearchTerm = "";

// Render festival cards
function renderFestivals() {
    const grid = document.getElementById("festivalsGrid");
    if (!grid) return;

    let filtered = [...festivals];

    // Filter by type
    if (currentFilterType !== "all") {
        filtered = filtered.filter(f => f.type === currentFilterType);
    }

    // Filter by month
    if (currentMonth !== "all") {
        filtered = filtered.filter(f => f.month === currentMonth);
    }

    // Filter by search term
    if (currentSearchTerm) {
        const searchLower = currentSearchTerm.toLowerCase();
        filtered = filtered.filter(f =>
            f.name.toLowerCase().includes(searchLower) ||
            f.shortDesc.toLowerCase().includes(searchLower) ||
            f.location.toLowerCase().includes(searchLower)
        );
    }

    if (filtered.length === 0) {
        grid.innerHTML = `<div class="loading-spinner">✨ No festivals match your filters. Try a different month or type! ✨</div>`;
        return;
    }

    grid.innerHTML = filtered.map(f => {
        const typeIcon = {
            religious: "🕉️",
            music: "🎵",
            sports: "🏃",
            adventure: "🏍️",
            cultural: "🎭"
        }[f.type] || "🎉";

        return `
            <div class="festival-card" data-id="${f.id}">
                <div class="festival-image" style="background-image: url('../assets/images/festivals/${f.image}')">
                    <span class="festival-type-badge">${typeIcon} ${f.type}</span>
                    <span class="festival-month-badge">${f.month}</span>
                </div>
                <div class="festival-content">
                    <h3 class="festival-title">${f.name}</h3>
                    <div class="festival-location">📍 ${f.location}</div>
                    <p class="festival-desc">${f.shortDesc.substring(0, 90)}${f.shortDesc.length > 90 ? '...' : ''}</p>
                    <span class="festival-vibe">${f.vibe}</span>
                </div>
            </div>
        `;
    }).join("");

    // Add click listeners
    document.querySelectorAll(".festival-card").forEach(card => {
        card.addEventListener("click", () => {
            const id = parseInt(card.dataset.id);
            const festival = festivals.find(f => f.id === id);
            if (festival) openFestivalModal(festival);
        });
    });
}

// Open modal with festival details
function openFestivalModal(festival) {
    const modal = document.getElementById("festivalModal");
    const modalContent = document.getElementById("modalContent");

    const typeIcon = {
        religious: "🕉️",
        music: "🎵",
        sports: "🏃",
        adventure: "🏍️",
        cultural: "🎭"
    }[festival.type] || "🎉";

    const bookingHtml = festival.bookingRequired ?
        `<div class="info-card"><h4>🎟️ Booking Required?</h4><p>Yes — book in advance</p></div>` :
        `<div class="info-card"><h4>🎟️ Booking Required?</h4><p>No — just show up!</p></div>`;

    const bestForHtml = festival.bestFor.map(item => `<span class="festival-vibe" style="background: var(--mustard); margin-right: 0.3rem;">${item}</span>`).join("");

    modalContent.innerHTML = `
        <div class="festival-detail">
            <div class="detail-header">
                <img src="../assets/images/festivals/${festival.image}" alt="${festival.name}" class="detail-image" onerror="this.src='../assets/images/placeholder.jpg'">
                <div class="detail-title">
                    <h2>${festival.name}</h2>
                    <div class="detail-badges">
                        <span class="festival-type-badge" style="position: relative;">${typeIcon} ${festival.type}</span>
                        <span class="festival-month-badge" style="position: relative;">${festival.month}</span>
                    </div>
                </div>
            </div>
            <p><strong>${festival.shortDesc}</strong></p>
            <p>${festival.fullDesc}</p>
            
            <div class="info-grid">
                <div class="info-card"><h4>📍 Location</h4><p>${festival.location}</p></div>
                <div class="info-card"><h4>📅 Dates</h4><p>${festival.dates}</p></div>
                <div class="info-card"><h4>💰 Cost</h4><p>${festival.cost}</p></div>
                ${bookingHtml}
            </div>

            <div class="traveler-tip">
                <h4>🧡 Traveler's Tip</h4>
                <p>${festival.travelerTip}</p>
            </div>

            <div>
                <h4>✨ Best For</h4>
                <div style="margin-top: 0.5rem;">${bestForHtml}</div>
            </div>

            ${festival.bookingLink ? `<p style="margin-top: 1.5rem;"><a href="${festival.bookingLink}" target="_blank" class="trail-btn" style="background: var(--burnt-orange); color: white;">🎟️ Check Official Website →</a></p>` : ''}
        </div>
    `;

    modal.style.display = "flex";
}

// Close modal
function closeFestivalModal() {
    const modal = document.getElementById("festivalModal");
    if (modal) modal.style.display = "none";
}

// Setup filters
function setupFilters() {
    // Type filters
    const filterBtns = document.querySelectorAll(".filter-btn");
    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentFilterType = btn.dataset.type;
            renderFestivals();
        });
    });

    // Month filter
    const monthSelect = document.getElementById("monthFilter");
    if (monthSelect) {
        monthSelect.addEventListener("change", (e) => {
            currentMonth = e.target.value;
            renderFestivals();
        });
    }

    // Search filter
    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            currentSearchTerm = e.target.value;
            renderFestivals();
        });
    }
}

// Render calendar preview
function renderCalendarPreview() {
    const calendarGrid = document.getElementById("calendarGrid");
    if (!calendarGrid) return;

    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    
    const festivalCounts = {};
    festivals.forEach(f => {
        festivalCounts[f.month] = (festivalCounts[f.month] || 0) + 1;
    });

    calendarGrid.innerHTML = months.map(month => {
        const count = festivalCounts[month] || 0;
        return `
            <div class="calendar-month" data-month="${month}">
                <div class="month-name">${month}</div>
                <div class="festival-count">${count} festival${count !== 1 ? 's' : ''}</div>
            </div>
        `;
    }).join("");

    // Add click to filter by month
    document.querySelectorAll(".calendar-month").forEach(monthDiv => {
        monthDiv.addEventListener("click", () => {
            const month = monthDiv.dataset.month;
            const monthSelect = document.getElementById("monthFilter");
            if (monthSelect) {
                monthSelect.value = month;
                currentMonth = month;
                renderFestivals();
                // Scroll to festivals
                document.querySelector(".festivals-grid").scrollIntoView({ behavior: "smooth" });
            }
        });
    });
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
    renderFestivals();
    setupFilters();
    renderCalendarPreview();

    // Modal close handlers
    const modal = document.getElementById("festivalModal");
    const closeBtn = modal?.querySelector(".close");
    if (closeBtn) closeBtn.onclick = closeFestivalModal;
    if (modal) window.onclick = (e) => { if (e.target === modal) closeFestivalModal(); };
});