// Nature.js - Complete Nature Database for Sensenepal
// Covers: National Parks, Mountains, Rivers, Viewpoints, Hidden Gems

const natureItems = [
    // ========== NATIONAL PARKS & CONSERVATION AREAS ==========
    {
        id: 1,
        name: "Chitwan National Park",
        category: "national-parks",
        region: "central",
        location: "Chitwan (south-central Nepal)",
        shortDesc: "UNESCO World Heritage Site, home to the one-horned rhino and Bengal tiger.",
        fullDesc: "Established in 1973, Nepal's first national park. The park covers 932 sq km of lush tropical forests, grasslands, and riverine vegetation. It's one of the best places in Asia to see wildlife.",
        image: "chitwan.jpg",
        area: "932 sq km",
        established: 1973,
        altitude: "100m - 800m",
        specialties: ["One-horned rhinoceros", "Bengal tiger", "Gharial crocodile", "Elephant bathing", "Jungle safari"],
        wildlife: ["One-horned rhino (600+)", "Bengal tiger (~100)", "Leopard", "Sloth bear", "Wild elephant", "Gaur (bison)", "4 species of deer", "Over 540 bird species"],
        bestSeason: "October-March",
        entryFee: "NPR 1500 for foreigners",
        bestFor: ["Rhino spotting", "Jungle safari", "Bird watching", "Canoeing"]
    },
    {
        id: 2,
        name: "Sagarmatha National Park",
        category: "national-parks",
        region: "east",
        location: "Everest region (Solukhumbu)",
        shortDesc: "Home to Mount Everest, stunning Sherpa culture, and rare snow leopard.",
        fullDesc: "UNESCO World Heritage Site, covering 1,148 sq km of Himalayan ecosystem. Includes Everest (8848m), Lhotse (8516m), and Cho Oyu (8201m). The park is also home to the famous Tengboche Monastery.",
        image: "sagarmatha.jpg",
        area: "1,148 sq km",
        established: 1976,
        altitude: "2,845m - 8,848m",
        specialties: ["Mount Everest", "Sherpa culture", "Tengboche Monastery", "Himalayan thar", "Snow leopard"],
        wildlife: ["Snow leopard", "Himalayan black bear", "Red panda (rare)", "Himalayan thar", "Musk deer", "Himalayan monal (national bird)", "Over 200 bird species"],
        bestSeason: "March-May, October-November",
        entryFee: "NPR 3000 for foreigners",
        bestFor: ["Everest trekking", "Mountain views", "Monastery visits", "Wildlife spotting"]
    },
    {
        id: 3,
        name: "Langtang National Park",
        category: "national-parks",
        region: "central",
        location: "Langtang Valley (north of Kathmandu)",
        shortDesc: "Beautiful Himalayan park with rhododendron forests and red pandas.",
        fullDesc: "Nepal's first Himalayan national park. The park includes the sacred lake Gosainkunda, the Langtang Valley, and forests of rhododendron, oak, and pine. It's easily accessible from Kathmandu.",
        image: "langtang.jpg",
        area: "1,710 sq km",
        established: 1976,
        altitude: "1,500m - 7,245m",
        specialties: ["Red panda", "Langtang Valley trek", "Gosainkunda lake", "Rhododendron forests", "Tamang villages"],
        wildlife: ["Red panda (symbol)", "Snow leopard", "Himalayan black bear", "Musk deer", "Himalayan tahr", "Over 250 bird species"],
        bestSeason: "March-May, September-November",
        entryFee: "NPR 3000 for foreigners",
        bestFor: ["Red panda seekers", "Short treks from Kathmandu", "Lake pilgrimage"]
    },
    {
        id: 4,
        name: "Bardiya National Park",
        category: "national-parks",
        region: "far-west",
        location: "Bardiya (far-western Terai)",
        shortDesc: "Nepal's largest and most pristine national park — the wild west of jungle safaris.",
        fullDesc: "The largest national park in Nepal's Terai, covering 968 sq km. Less crowded than Chitwan, with better chances of tiger sightings. The park is part of the Terai Arc Landscape.",
        image: "bardiya.jpg",
        area: "968 sq km",
        established: 1988,
        altitude: "150m - 1,441m",
        specialties: ["Bengal tiger (high density)", "Wild elephants", "Gangetic dolphin", "Dudhwa tiger reserve connection"],
        wildlife: ["Bengal tiger (~50)", "Wild elephant", "One-horned rhino", "Marsh mugger crocodile", "Gharial", "Gangetic dolphin", "Over 400 bird species"],
        bestSeason: "October-March",
        entryFee: "NPR 1500 for foreigners",
        bestFor: ["Wild tigers", "Off-the-beaten-path", "Walking safaris"]
    },
    {
        id: 5,
        name: "Rara National Park",
        category: "national-parks",
        region: "far-west",
        location: "Mugu and Jumla (far-western Nepal)",
        shortDesc: "Nepal's deepest and largest lake, surrounded by pine forests.",
        fullDesc: "Centered around Rara Lake (10.8 sq km) at 2,990m, the largest lake in Nepal. The park covers 106 sq km of alpine and subalpine ecosystems. It's remote, serene, and breathtaking.",
        image: "rara.jpg",
        area: "106 sq km",
        established: 1976,
        altitude: "2,800m - 4,039m",
        specialties: ["Rara Lake (10.8 sq km)", "Mugu Jumla region", "Musk deer", "Trekking off-the-grid"],
        wildlife: ["Red panda", "Musk deer", "Himalayan black bear", "Yellow-throated marten", "Over 200 bird species"],
        bestSeason: "April-June, September-October",
        entryFee: "NPR 3000 for foreigners",
        bestFor: ["Remote treks", "Lake scenery", "Serenity seekers"]
    },
    {
        id: 6,
        name: "Shey Phoksundo National Park",
        category: "national-parks",
        region: "trans-himalaya",
        location: "Dolpa (western Nepal)",
        shortDesc: "Home to the turquoise Phoksundo Lake and Tibetan Buddhist culture.",
        fullDesc: "Nepal's largest national park (3,555 sq km), covering Dolpo and Mugu. Contains Phoksundo Lake, known for its stunning turquoise color — one of the most beautiful lakes in the world.",
        image: "phoksundo.jpg",
        area: "3,555 sq km",
        established: 1984,
        altitude: "2,130m - 6,885m",
        specialties: ["Phoksundo Lake (turquoise)", "Kang La Pass", "Shey Gompa", "Tibetan-influenced culture", "Snow leopard"],
        wildlife: ["Snow leopard", "Blue sheep (bharal)", "Musk deer", "Tibetan wolf", "Himalayan tahr"],
        bestSeason: "May-October",
        entryFee: "NPR 3000 for foreigners",
        bestFor: ["Upper Dolpo trek", "Off-grid adventures", "Lake photographers"]
    },
    {
        id: 7,
        name: "Khaptad National Park",
        category: "national-parks",
        region: "far-west",
        location: "Bajhang, Bajura, Doti, Achham (far-west)",
        shortDesc: "A unique rolling grassland plateau with religious significance.",
        fullDesc: "Named after Khaptad Baba who meditated there. The park has 300+ species of medicinal herbs and rolling green meadows. It's a peaceful, less-visited gem.",
        image: "khaptad.jpg",
        area: "225 sq km",
        established: 1984,
        altitude: "1,400m - 3,300m",
        specialties: ["Khaptad Lake (sacred)", "Medicinal herbs (300+ species)", "Saijhla festival", "Rolling grasslands"],
        wildlife: ["Leopard", "Musk deer", "Wild boar", "Himalayan black bear", "Over 270 bird species"],
        bestSeason: "April-October",
        entryFee: "NPR 1500 for foreigners",
        bestFor: ["Botany enthusiasts", "Peaceful walking", "Festival travelers"]
    },
    {
        id: 8,
        name: "Shuklaphanta National Park",
        category: "national-parks",
        region: "far-west",
        location: "Kanchanpur (far-western Terai)",
        shortDesc: "Home to the world's largest herd of swamp deer.",
        fullDesc: "Previously a hunting reserve. Named after the Shuklaphanta grasslands, the park has the largest herd of swamp deer in the world. It's also excellent for birding.",
        image: "shuklaphanta.jpg",
        area: "305 sq km",
        established: 2017,
        altitude: "80m - 1,300m",
        specialties: ["Swamp deer (barasingha - world's largest herd)", "Grasslands", "Royal Bengal tiger"],
        wildlife: ["Swamp deer (~2,000)", "Bengal tiger", "Wild elephant", "One-horned rhino", "Over 450 bird species"],
        bestSeason: "October-March",
        entryFee: "NPR 1500 for foreigners",
        bestFor: ["Mammal watching", "Birding", "Less crowded safari"]
    },
    {
        id: 9,
        name: "Shivapuri Nagarjun National Park",
        category: "national-parks",
        region: "central",
        location: "Kathmandu Valley (north and northwest)",
        shortDesc: "The closest jungle escape from Kathmandu — hiking and birding.",
        fullDesc: "Protected watershed for Kathmandu Valley. The park contains Shivapuri Peak (2,732m) and Nagarjun Hill, with easy day hikes from the city.",
        image: "shivapuri.jpg",
        area: "159 sq km",
        established: 2002,
        altitude: "1,350m - 2,732m",
        specialties: ["Bagdwar (holy source)", "Waterfalls", "Nagarjun forest", "Easy access from Kathmandu"],
        wildlife: ["Leopard", "Musk deer", "Himalayan black bear", "Over 300 bird species", "300+ butterfly species"],
        bestSeason: "Year-round (avoid monsoon)",
        entryFee: "NPR 1000 for foreigners",
        bestFor: ["Day hiking", "Bird watching", "Nature from Kathmandu"]
    },
    {
        id: 10,
        name: "Makalu Barun National Park",
        category: "national-parks",
        region: "east",
        location: "Sankhuwasabha, Solukhumbu (eastern Nepal)",
        shortDesc: "Nepal's most biodiverse park — from tropical forests to 8,000m peaks.",
        fullDesc: "Contains Mt. Makalu (8,463m), the world's 5th highest peak. The park has incredible biodiversity due to its vast elevation range — from sal forests to alpine meadows.",
        image: "makalu-barun.jpg",
        area: "2,330 sq km",
        established: 1992,
        altitude: "440m - 8,463m",
        specialties: ["Mt. Makalu", "Barun Valley", "Arun River", "Highest biodiversity"],
        wildlife: ["Snow leopard", "Red panda", "Musk deer", "Clouded leopard", "Himalayan monal"],
        bestSeason: "April-May, October-November",
        entryFee: "NPR 3000 for foreigners",
        bestFor: ["Remote treks", "Biodiversity enthusiasts", "Expert trekkers"]
    },
    {
        id: 11,
        name: "Api Nampa Conservation Area",
        category: "national-parks",
        region: "far-west",
        location: "Darchula (far-western Nepal)",
        shortDesc: "Remote paradise with Mt. Api (7,132m) and Nampa (6,755m).",
        fullDesc: "Conservation area named after peaks Api and Nampa. One of Nepal's most remote and least visited regions — for true explorers only.",
        image: "api.jpg",
        area: "1,903 sq km",
        established: 2010,
        altitude: "500m - 7,132m",
        specialties: ["Mt. Api (7,132m)", "Nampa (6,755m)", "Kali River", "Byas Valley"],
        wildlife: ["Snow leopard", "Musk deer", "Blue sheep", "Himalayan black bear"],
        bestSeason: "May-October",
        entryFee: "Free (conservation area)",
        bestFor: ["Pioneer explorers", "Untouched nature", "Peak climbing"]
    },
    {
        id: 12,
        name: "Koshi Tappu Wildlife Reserve",
        category: "national-parks",
        region: "east",
        location: "Sunsari (Koshi River floodplains)",
        shortDesc: "Birdwatcher's paradise — over 500 species of birds.",
        fullDesc: "The only wildlife reserve in Nepal for birds. The reserve is 175 sq km of wetlands, grasslands, and riverine forests along the Koshi River.",
        image: "koshi-tappu.jpg",
        area: "175 sq km",
        established: 1976,
        altitude: "75m - 100m",
        specialties: ["Wild water buffalo (last in Nepal)", "Gangetic dolphin", "Over 500 bird species", "Koshi Barrage"],
        wildlife: ["Wild water buffalo (200+)", "Gangetic dolphin", "Marsh mugger crocodile", "Smooth-coated otter", "Spotted deer"],
        bestSeason: "October-March",
        entryFee: "NPR 1000 for foreigners",
        bestFor: ["Bird watching", "Endangered species", "River safaris"]
    },
    {
        id: 13,
        name: "Dhorpatan Hunting Reserve",
        category: "national-parks",
        region: "west",
        location: "Baglung, Myagdi, Rukum (western Nepal)",
        shortDesc: "Nepal's only hunting reserve — stunning grasslands and blue sheep.",
        fullDesc: "The only hunting reserve in Nepal, covering 1,325 sq km. It's also a beautiful area of rolling grasslands and alpine meadows.",
        image: "dhorpatan.jpg",
        area: "1,325 sq km",
        established: 1987,
        altitude: "2,850m - 5,500m",
        specialties: ["Blue sheep (hunting regulated)", "Himalayan tahr", "Rolling grasslands", "Off-the-beaten-path"],
        wildlife: ["Blue sheep (bharal)", "Himalayan tahr", "Snow leopard", "Musk deer", "Wolf"],
        bestSeason: "April-October",
        entryFee: "$500+ (hunting permits)", 
        bestFor: ["Hunting (with permit)", "Trekking offbeat", "Grassland scenery"]
    },
    {
        id: 14,
        name: "Gaurishankar Conservation Area",
        category: "national-parks",
        region: "central",
        location: "Dolakha and Ramechhap (central Nepal)",
        shortDesc: "Sacred mountain Gauri Shankar and rhododendron forests.",
        fullDesc: "Named after Mt. Gauri Shankar (7,134m), sacred to both Hindus and Buddhists. The area has beautiful rhododendron forests and traditional Tamang villages.",
        image: "gaurishankar.jpg",
        area: "2,179 sq km",
        established: 2010,
        altitude: "800m - 7,134m",
        specialties: ["Mt. Gauri Shankar", "Rhododendron forests", "Tamang heritage", "Sailung hills"],
        wildlife: ["Snow leopard", "Red panda", "Musk deer", "Himalayan black bear", "Himalayan thar"],
        bestSeason: "March-May, October-November",
        entryFee: "Free (conservation area)",
        bestFor: ["Red panda trekking", "Cultural immersion", "Spring rhododendrons"]
    },

    // ========== MOUNTAINS & PEAKS ==========
    {
        id: 15,
        name: "Mount Everest (Sagarmatha)",
        category: "mountains",
        region: "east",
        location: "Solukhumbu (Khumbu region)",
        shortDesc: "The world's highest peak — 8,848m of legend.",
        fullDesc: "Known as Sagarmatha in Nepali and Chomolungma in Tibetan. First summited by Sir Edmund Hillary and Tenzing Norgay in 1953. The ultimate mountaineering achievement.",
        image: "everest.jpg",
        elevation: "8,848m (29,029ft)",
        range: "Mahalangur Himal",
        firstAscent: 1953,
        difficulty: "Extreme",
        specialties: ["Tallest mountain on Earth", "Khumbu Icefall", "South Col route", "Everest Base Camp trek"],
        bestViewFrom: ["Kala Patthar", "Gokyo Ri", "Everest Base Camp"],
        bestSeason: ["April-May (climbing)", "October-November (trekking)"],
        bestFor: ["Bucket list climbers", "Base Camp trekkers", "Mountain photographers"]
    },
    {
        id: 16,
        name: "Annapurna Massif",
        category: "mountains",
        region: "west",
        location: "Kaski, Myagdi, Manang, Mustang",
        shortDesc: "The world's most dangerous peak — and most beautiful.",
        fullDesc: "The Annapurna massif includes Annapurna I (8,091m), II (7,937m), III (7,555m), IV (7,525m), and Gangapurna (7,455m). The first 8000m peak ever climbed.",
        image: "annapurna.jpg",
        elevation: "8,091m (Annapurna I)",
        range: "Annapurna Himal",
        firstAscent: 1950,
        difficulty: "Extreme (fatality rate ~32%)",
        specialties: ["First 8000m peak climbed", "Annapurna Circuit", "Annapurna Base Camp", "Thorong La Pass"],
        bestViewFrom: ["Poon Hill", "ABC", "Thorong La Pass"],
        bestSeason: "March-May, October-November",
        bestFor: ["Classic trekkers", "Peak climbers", "Photographers"]
    },
    {
        id: 17,
        name: "Kanchenjunga Massif",
        category: "mountains",
        region: "east",
        location: "Taplejung (eastern border with Sikkim)",
        shortDesc: "The world's 3rd highest peak — sacred to Sikkimese.",
        fullDesc: "Kanchenjunga (8,586m) means 'Five Treasures of Snow'. The massif has five peaks above 8,000m. Located on the Nepal-India border.",
        image: "kanchenjunga.jpg",
        elevation: "8,586m",
        range: "Kanchenjunga Himal",
        firstAscent: 1955,
        difficulty: "Extreme",
        specialties: ["Third highest in world", "Five peaks above 8,000m", "Yalung Glacier", "Kanchenjunga Circuit Trek"],
        bestViewFrom: ["Olangchung Gola", "Lhonak Valley", "Pang Pema"],
        bestSeason: "April-May, October-November",
        bestFor: ["Remote trekking", "Peak climbers", "Adventure travelers"]
    },
    {
        id: 18,
        name: "Manaslu",
        category: "mountains",
        region: "west",
        location: "Gorkha (Manaslu region)",
        shortDesc: "The world's 8th highest peak — 'Mountain of the Spirit'.",
        fullDesc: "Manaslu (8,163m) is known as 'Mountain of the Spirit'. The Manaslu Circuit Trek is a quieter alternative to Annapurna, with spectacular scenery.",
        image: "manaslu.jpg",
        elevation: "8,163m",
        range: "Mansiri Himal",
        firstAscent: 1956,
        difficulty: "Extreme",
        specialties: ["Eighth highest", "Manaslu Circuit Trek", "Larkya La Pass (5,160m)", "Buddhist culture"],
        bestViewFrom: ["Manaslu Base Camp", "Larkya La Pass"],
        bestSeason: "March-May, September-November",
        bestFor: ["Offbeat trekkers", "Peak climbers", "Culture + nature combination"]
    },
    {
        id: 19,
        name: "Dhaulagiri",
        category: "mountains",
        region: "west",
        location: "Myagdi (west of Annapurna)",
        shortDesc: "The 'White Mountain' — 7th highest in the world.",
        fullDesc: "Dhaulagiri (8,167m) means 'White Mountain'. It rises dramatically above the Kali Gandaki Gorge, the deepest gorge in the world.",
        image: "dhaulagiri.jpg",
        elevation: "8,167m",
        range: "Dhaulagiri Himal",
        firstAscent: 1960,
        difficulty: "Extreme",
        specialties: ["Seventh highest", "Dhaulagiri Circuit", "French Pass", "Deepest gorge view"],
        bestViewFrom: ["Poon Hill", "Muktinath", "Kali Gandaki gorge"],
        bestSeason: "April-May, September-October",
        bestFor: ["Circuit trekking", "Mountain photography", "Remote expeditions"]
    },
    {
        id: 20,
        name: "Machhapuchhre (Fishtail)",
        category: "mountains",
        region: "west",
        location: "Kaski (Annapurna region)",
        shortDesc: "The sacred fishtail peak — never climbed by human.",
        fullDesc: "Machhapuchhre (6,993m) is named for its twin peaks resembling a fishtail. It is sacred to the local population and has never been climbed.",
        image: "machhapuchhre.jpg",
        elevation: "6,993m",
        range: "Annapurna Himal",
        firstAscent: "Never climbed (sacred)",
        difficulty: "Forbidden to climb",
        specialties: ["Sacred peak", "Iconic fishtail shape", "Annapurna Sanctuary views"],
        bestViewFrom: ["Pokhara (anywhere)", "Australian Camp", "Annapurna Base Camp"],
        bestSeason: "October-May",
        bestFor: ["Photography", "Sacred mountain reverence", "Pokhara views"]
    },
    {
        id: 21,
        name: "Gauri Shankar",
        category: "mountains",
        region: "central",
        location: "Dolakha (central Nepal)",
        shortDesc: "Sacred to Hindus as Shiva's consort, and to Buddhists.",
        fullDesc: "Gauri Shankar (7,134m) is named after the goddess Gauri and her consort Shankar (Shiva). It's a prominent peak visible from the Kathmandu Valley.",
        image: "gauri-shankar-mountain.jpg",
        elevation: "7,134m",
        range: "Rolwaling Himal",
        firstAscent: 1979,
        difficulty: "Extreme",
        specialties: ["Sacred peak", "Beautiful symmetrical shape", "Rolwaling trekking region"],
        bestViewFrom: ["Charikot", "Sailung", "Panch Pokhari"],
        bestSeason: "March-May, October-November",
        bestFor: ["Pilgrimage treks", "Climbing expeditions", "Central Nepal views"]
    },
    {
        id: 22,
        name: "Cho Oyu",
        category: "mountains",
        region: "east",
        location: "Tibet-Nepal border (Khumbu)",
        shortDesc: "The 6th highest mountain — 'Turquoise Goddess'.",
        fullDesc: "Cho Oyu (8,201m) is the easiest 8000m peak to climb, making it popular for commercial expeditions. Located on the Nepal-Tibet border.",
        image: "cho-oyu.jpg",
        elevation: "8,201m",
        range: "Mahalangur Himal",
        firstAscent: 1954,
        difficulty: "Extreme (but 'easiest' 8000m)",
        specialties: ["Sixth highest", "Popular 8000m first climb", "Nangpa La pass"],
        bestViewFrom: ["Gokyo Ri", "Tibet side", "Everest Base Camp (distant)"],
        bestSeason: "April-May, September-October",
        bestFor: ["8000m peak climbers", "Expedition preparation"]
    },
    {
        id: 23,
        name: "Lhotse",
        category: "mountains",
        region: "east",
        location: "Khumbu (connected to Everest)",
        shortDesc: "The 4th highest mountain — Everest's dramatic neighbor.",
        fullDesc: "Lhotse (8,516m) is directly connected to Everest via the South Col. Its south face is one of the most challenging climbs in the world.",
        image: "lhotse.jpg",
        elevation: "8,516m",
        range: "Mahalangur Himal",
        firstAscent: 1956,
        difficulty: "Extreme",
        specialties: ["Fourth highest", "Connected to Everest", "Lhotse Face on Everest route"],
        bestViewFrom: ["Kala Patthar", "Everest Base Camp", "Chukung"],
        bestSeason: "April-May, October-November",
        bestFor: ["8000m climbers", "Everest expedition side trip"]
    },
    {
        id: 24,
        name: "Makalu",
        category: "mountains",
        region: "east",
        location: "Sankhuwasabha/Taplejung (eastern Nepal)",
        shortDesc: "The 5th highest mountain — a perfect pyramid of ice.",
        fullDesc: "Makalu (8,463m) is famous for its perfect four-sided pyramid shape. It's one of the most technically difficult 8000m peaks.",
        image: "makalu.jpg",
        elevation: "8,463m",
        range: "Makalu Himal",
        firstAscent: 1955,
        difficulty: "Extreme",
        specialties: ["Fifth highest", "Pyramid shape", "Makalu Barun National Park"],
        bestViewFrom: ["Makalu Base Camp", "Tumlingtar", "Barun Valley"],
        bestSeason: "April-May, September-October",
        bestFor: ["Technical climbers", "Remote trekking", "Peak photography"]
    },

    // ========== RIVERS & LAKES ==========
    {
        id: 25,
        name: "Karnali River",
        category: "rivers",
        region: "far-west",
        location: "Far-western Nepal (flows into India)",
        shortDesc: "Nepal's longest river — sacred and wild.",
        fullDesc: "The longest river in Nepal (507 km within Nepal). Originates from Mount Kailash and Tibet. Known for its pristine waters and canyon. Also home to the Ganges river dolphin.",
        image: "karnali.jpg",
        length: "507 km in Nepal",
        source: "Lake Manasarovar / Tibet border",
        tributaries: ["Humla Karnali", "Mugu Karnali", "Seti", "Bheri"],
        specialties: ["Nepal's longest river", "Class 4-5 rapids", "Karnali Bridge", "Ganges river dolphin"],
        wildlife: ["Gangetic dolphin", "Gharial crocodile", "Mahseer fish", "Otters"],
        bestSeason: "October-December, March-May",
        bestFor: ["Multi-day rafting", "Remote expeditions", "Dolphin spotting"]
    },
    {
        id: 26,
        name: "Koshi River (Saptakoshi)",
        category: "rivers",
        region: "east",
        location: "Eastern Nepal (flows through Chatara)",
        shortDesc: "The 'Sorrow of Bihar' — Nepal's largest river system.",
        fullDesc: "The Koshi is formed by seven tributaries (Saptakoshi). It has the largest water volume in Nepal. The Koshi Barrage is a major structure controlling floods.",
        image: "koshi.jpg",
        length: "720 km (total system)",
        source: "Tibet (Arun, Sun Koshi, Tamor)",
        tributaries: ["Sun Koshi", "Arun", "Tamor", "Tawa Koshi", "Dudh Koshi", "Indrawati", "Likhukhola"],
        specialties: ["Seven tributaries", "Koshi Barrage", "Koshi Tappu Wildlife Reserve", "Largest water volume"],
        wildlife: ["Gangetic dolphin", "Wild water buffalo", "Over 500 bird species", "Gharial crocodile"],
        bestSeason: "October-May",
        bestFor: ["Bird watching", "River ecology", "White water rafting (upstream)"]
    },
    {
        id: 27,
        name: "Seti River",
        category: "rivers",
        region: "west",
        location: "Pokhara, flowing through the city",
        shortDesc: "The white river that carved Pokhara's gorges.",
        fullDesc: "The Seti River appears white because of its high limestone content. Near Pokhara, it flows through deep gorges invisible from the surface. Viewable at the Seti Gorge viewpoint.",
        image: "seti.jpg",
        length: "~150 km",
        source: "Annapurna range",
        specialties: ["White water color", "Underground gorges", "Class 3-4 rafting", "Pokhara landmark"],
        wildlife: ["Mahseer", "Otters", "Water birds"],
        bestSeason: "September-December, March-May",
        bestFor: ["Half-day rafting", "Pokhara sightseeing", "Gorge viewpoints"]
    },
    {
        id: 28,
        name: "Trishuli River",
        category: "rivers",
        region: "central",
        location: "Kathmandu-Pokhara highway corridor",
        shortDesc: "The most rafted river in Nepal — perfect for beginners.",
        fullDesc: "Named after Lord Shiva's trident (Trishul). The river is easily accessible from both Kathmandu and Pokhara, making it Nepal's most popular rafting destination.",
        image: "trishuli.jpg",
        length: "~200 km",
        source: "Tibet (near Rasuwa)",
        specialties: ["Most rafted river", "Class 2-4 rapids", "Easily accessible", "Scenic gorges"],
        wildlife: ["Water birds", "Fishing cat", "Otters"],
        bestSeason: "September-December, March-May",
        bestFor: ["Beginner rafting", "Day trips", "Family adventures"]
    },
    {
        id: 29,
        name: "Bhote Koshi",
        category: "rivers",
        region: "central",
        location: "Sindhupalchok (near Tibet border)",
        shortDesc: "Class 4-5 rapids and bungy jumping — adrenaline central.",
        fullDesc: "The Bhote Koshi is known for its steep gradient and continuous rapids. The river is also the site of The Last Resort's bungy jump (160m).",
        image: "bhote-koshi.jpg",
        length: "~100 km",
        source: "Tibet (near Zhangmu)",
        specialties: ["Class 4-5 rapids", "Bungy jumping", "Canyoning", "Extreme rafting"],
        wildlife: ["Water birds", "Mountain wildlife"],
        bestSeason: "October-December, March-May",
        bestFor: ["Extreme rafting", "Adrenaline junkies", "Weekend trips from Kathmandu"]
    },
    {
        id: 30,
        name: "Kali Gandaki",
        category: "rivers",
        region: "west",
        location: "Mustang to Nepal-India border",
        shortDesc: "Flows through the world's deepest gorge — between Annapurna and Dhaulagiri.",
        fullDesc: "The Kali Gandaki carves the deepest gorge on Earth (over 6,000m below the peaks). It's also famous for the black saligrams (fossils) found along its banks.",
        image: "kali-gandaki.jpg",
        length: "~300 km",
        source: "Mustang (Tibet border)",
        specialties: ["World's deepest gorge", "Saligrams (sacred fossils)", "Muktinath pilgrimage", "Jomsom trek"],
        wildlife: ["Snow leopard (upper reaches)", "Marmots", "Blue sheep", "Water birds"],
        bestSeason: "March-May, September-November",
        bestFor: ["Scenic rafting", "Pilgrimage travel", "Geology enthusiasts"]
    },
    {
        id: 31,
        name: "Phewa Lake",
        category: "rivers",
        region: "west",
        location: "Pokhara",
        shortDesc: "Nepal's most famous lake — Annapurna reflection.",
        fullDesc: "Second largest lake in Nepal (4.43 sq km). Famous for the reflection of Annapurna range. The island has Tal Barahi Temple in the middle.",
        image: "phewa.jpg",
        area: "4.43 sq km",
        maxDepth: "19m",
        elevation: "742m",
        specialties: ["Annapurna reflection", "Tal Barahi Temple", "Boating", "Lakeside nightlife"],
        bestSeason: "Year-round",
        bestFor: ["Sunset photography", "Boating", "Lakeside cafes"]
    },
    {
        id: 32,
        name: "Rara Lake",
        category: "rivers",
        region: "far-west",
        location: "Mugu District (far-west Nepal)",
        shortDesc: "Nepal's largest and deepest lake — a hidden blue jewel.",
        fullDesc: "Rara Lake is the largest lake in Nepal (10.8 sq km) at 2,990m altitude. Surrounded by pine, juniper, and spruce forests. Completely untouched by mass tourism.",
        image: "rara.jpg",
        area: "10.8 sq km",
        maxDepth: "167m",
        elevation: "2,990m",
        specialties: ["Largest lake in Nepal", "Crystal clear water", "Remote paradise", "Excellent fishing"],
        wildlife: ["Red panda", "Musk deer", "Himalayan black bear", "Over 200 bird species"],
        bestSeason: "April-June, September-October",
        bestFor: ["Remote nature", "Lake trekking", "Serenity seekers"]
    },
    {
        id: 33,
        name: "Gokyo Lakes",
        category: "rivers",
        region: "east",
        location: "Khumbu (Everest region)",
        shortDesc: "Six turquoise lakes at 4,700-5,000m — sacred and stunning.",
        fullDesc: "The Gokyo Lakes are the world's highest freshwater lake system. The third lake (Dudh Pokhari) is sacred to both Hindus and Buddhists. Views of Everest from Gokyo Ri.",
        image: "gokyo.jpg",
        area: "~2 sq km total",
        maxDepth: "43m",
        elevation: "4,700m - 5,000m",
        specialties: ["World's highest lake system", "Everest views", "Gokyo Ri viewpoint (5,357m)", "Less crowded than Everest BC"],
        wildlife: ["Musk deer", "Himalayan thar", "Snow leopard (rare)", "Birds"],
        bestSeason: "March-May, October-November",
        bestFor: ["Everest region trekkers", "Lake photography", "Alpine scenery"]
    },
    {
        id: 34,
        name: "Tilicho Lake",
        category: "rivers",
        region: "west",
        location: "Manang (Annapurna region)",
        shortDesc: "The world's highest lake (for its size) — at 4,949m.",
        fullDesc: "Tilicho Lake sits at 4,949m, making it one of the highest large lakes in the world. It's a side trip from the Annapurna Circuit via the challenging Tilicho Pass.",
        image: "tilicho.jpg",
        area: "4.8 sq km",
        maxDepth: "Unknown",
        elevation: "4,949m",
        specialties: ["One of the world's highest lakes", "Annapurna Circuit side trip", "Dramatic mountain setting", "Sacred to Hindus"],
        wildlife: ["Blue sheep", "Snow leopard (rare)", "Marmots", "Himalayan birds"],
        bestSeason: "March-May, September-November",
        bestFor: ["Annapurna Circuit trekkers", "High altitude lakes", "Adventure side trips"]
    },

    // ========== VIEWPOINTS & HILLS ==========
    {
        id: 35,
        name: "Nagarkot",
        category: "viewpoints",
        region: "central",
        location: "Bhaktapur (closest hill from Kathmandu)",
        shortDesc: "Sunrise view of Everest — the most accessible mountain view.",
        fullDesc: "A hill station at 2,195m. On clear days, you can see Everest (to the east) and Annapurna range (to the west). The best sunrise viewpoint in the Kathmandu Valley.",
        image: "nagarkot.jpg",
        elevation: "2,195m",
        viewOf: ["Mt. Everest", "Manaslu", "Ganesh Himal", "Langtang range", "Kathmandu Valley"],
        specialties: ["Sunrise view", "Short drive from Kathmandu", "Budget hotels", "Hiking trails"],
        bestSeason: "October-March (winter views best)",
        bestFor: ["Sunrise photographers", "Quick escapes", "Weekend hikers"]
    },
    {
        id: 36,
        name: "Dhulikhel",
        category: "viewpoints",
        region: "central",
        location: "Kavrepalanchok (east of Kathmandu)",
        shortDesc: "Newari hill town with Himalayan panorama.",
        fullDesc: "A historic Newari town at 1,550m. The viewpoint at Kalidevi temple offers a stunning Himalayan panorama. Less crowded than Nagarkot.",
        image: "dhulikhel.jpg",
        elevation: "1,550m",
        viewOf: ["Gauri Shankar", "Kanchanguri", "Annapurna range", "Langtang range"],
        specialties: ["Newari culture", "Kalidevi viewpoint", "Traditional architecture", "Less crowded than Nagarkot"],
        bestSeason: "October-March",
        bestFor: ["Cultural + nature combo", "Sunrise", "Short Kathmandu escape"]
    },
    {
        id: 37,
        name: "Kakani",
        category: "viewpoints",
        region: "central",
        location: "Nuwakot (northwest of Kathmandu)",
        shortDesc: "Strawberry fields and mountain views — local's favorite.",
        fullDesc: "At 2,073m, Kakani is a quiet hill station known for its strawberry farms, military history (WWII memorial), and peaceful atmosphere.",
        image: "kakani.jpg",
        elevation: "2,073m",
        viewOf: ["Ganesh Himal (7,400m)", "Langtang range", "Manaslu (distant)"],
        specialties: ["Strawberry farms", "WWII memorial", "Sunset viewpoint", "Quiet atmosphere"],
        bestSeason: "October-March, June-July (strawberries)",
        bestFor: ["Berry picking", "Peaceful nature", "Picnics"]
    },
    {
        id: 38,
        name: "Sailung",
        category: "viewpoints",
        region: "central",
        location: "Dolakha/Ramechhap border",
        shortDesc: "'A hundred mountains' — a Himalayan mini Tibet.",
        fullDesc: "Sailung means 'a hundred mountains'. At 3,145m, it offers one of the widest Himalayan panoramas in Nepal — over 100 peaks visible on clear days.",
        image: "sailung.jpg",
        elevation: "3,145m",
        viewOf: ["Gauri Shankar", "Dorje Lakpa", "Number Himal", "Langtang range", "100+ peaks"],
        specialties: ["'100 mountains' view", "Jhule Monastery (Buddhist)", "Homestay possible", "Off the beaten path"],
        bestSeason: "April-May, October-November",
        bestFor: ["Trekking offbeat", "Buddhist culture", "Panoramic photographers"]
    },
    {
        id: 39,
        name: "Poon Hill",
        category: "viewpoints",
        region: "west",
        location: "Annapurna region (Ghorepani)",
        shortDesc: "The most famous sunrise view in the Annapurna region.",
        fullDesc: "Poon Hill (3,210m) is the classic Annapurna sunrise viewpoint. The panoramic view of Dhaulagiri, Annapurna South, Machhapuchhre, and dozens of other peaks is unforgettable.",
        image: "poon-hill.jpg",
        elevation: "3,210m",
        viewOf: ["Dhaulagiri (8,167m)", "Annapurna I (8,091m)", "Machhapuchhre (6,993m)", "Annapurna South", "Nilgiri", "Tukuche Peak"],
        specialties: ["Classic sunrise view", "Easily accessible from Ghorepani", "Rhododendron forests", "Short trek from Pokhara"],
        bestSeason: "October-May (winter views crispest)",
        bestFor: ["Beginner trekkers", "Sunrise photographers", "Mountain panoramas"]
    },
    {
        id: 40,
        name: "Gokyo Ri",
        category: "viewpoints",
        region: "east",
        location: "Khumbu (Gokyo Lakes area)",
        shortDesc: "The best sunrise view of Everest — better than Kala Patthar.",
        fullDesc: "Gokyo Ri (5,357m) offers arguably the best view of Everest, Lhotse, Makalu, and Cho Oyu — all four 8000m peaks in one panorama. Also overlooks the turquoise Gokyo Lakes.",
        image: "gokyo-ri.jpg",
        elevation: "5,357m",
        viewOf: ["Everest (8,848m)", "Lhotse (8,516m)", "Makalu (8,463m)", "Cho Oyu (8,201m)", "Gokyo Lakes", "Ngozumpa Glacier (longest in Nepal)"],
        specialties: ["Four 8000m peaks", "Turquoise lake views", "Longest glacier", "Less crowded than Kala Patthar"],
        bestSeason: "March-May, October-November",
        bestFor: ["Everest region trekkers", "Mountain photographers", "Sunrise seekers"]
    },
    {
        id: 41,
        name: "Kala Patthar",
        category: "viewpoints",
        region: "east",
        location: "Khumbu (Everest Base Camp region)",
        shortDesc: "The closest viewpoint to Everest — at 5,545m.",
        fullDesc: "Kala Patthar (5,545m) is the most popular viewpoint for Everest. It's the highest point most trekkers reach in the Everest region, offering close-up views of Everest, Nuptse, and Pumori.",
        image: "kala-patthar.jpg",
        elevation: "5,545m",
        viewOf: ["Everest (8,848m)", "Nuptse (7,861m)", "Pumori (7,161m)", "Khumbu Glacier", "Khumbu Icefall"],
        specialties: ["Closest Everest view", "Khumbu Glacier", "Classic trekking destination", "Sunrise/sunset viewpoint"],
        bestSeason: "March-May, October-November",
        bestFor: ["EBC trekkers", "Close-up Everest views", "High altitude achievement"]
    },
    {
        id: 42,
        name: "Panchase Hill",
        category: "viewpoints",
        region: "west",
        location: "Between Pokhara and Ghandruk",
        shortDesc: "Off-the-beaten-path viewpoint with 360° Annapurna views.",
        fullDesc: "Panchase (2,500m) is a lesser-known viewpoint between Pokhara and Ghandruk. It offers a 360° panorama of Annapurna, Dhaulagiri, Machhapuchhre, and the Pokhara Valley.",
        image: "panchase.jpg",
        elevation: "2,500m",
        viewOf: ["Annapurna range", "Dhaulagiri", "Machhapuchhre", "Pokhara Valley", "Phewa Lake"],
        specialties: ["360° panorama", "Less crowded", "Traditional Gurung villages", "Short trek from Pokhara"],
        bestSeason: "October-May",
        bestFor: ["Offbeat trekkers", "Panoramic photographers", "Short getaways"]
    },

    // ========== HIDDEN GEMS ==========
    {
        id: 43,
        name: "Kanyam",
        category: "hidden-gems",
        region: "east",
        location: "Ilam (eastern hills)",
        shortDesc: "Tea gardens of Ilam — Nepal's own Darjeeling.",
        fullDesc: "Rolling tea estates reminiscent of Darjeeling. Less crowded, equally beautiful. The main tea garden is managed by the Nepal Tea Development Corporation.",
        image: "kanyam.jpg",
        elevation: "1,300m - 1,600m",
        specialties: ["Tea gardens", "Sunrise over Kanchenjunga", "Walking trails through estates", "Fresh tea tasting"],
        bestSeason: ["March-April (tea plucking)", "October-November (views)"],
        bestFor: ["Tea lovers", "Photography", "Slow travel"]
    },
    {
        id: 44,
        name: "Bhetetar",
        category: "hidden-gems",
        region: "east",
        location: "Dhankuta (eastern Nepal)",
        shortDesc: "Gateway to the eastern hills and unspoiled nature.",
        fullDesc: "A scenic hill station with views of Kanchenjunga, Makalu, and the Arun Valley. Often missed by tourists. The starting point for Pathivara pilgrimage.",
        image: "bhetetar.jpg",
        elevation: "1,800m",
        viewOf: ["Kanchenjunga", "Makalu", "Arun Valley", "Mahalangur range"],
        specialties: ["Pathivara Devi shrine", "Arun River views", "Traditional Dhankuta culture", "Bird watching"],
        bestSeason: "October-November, March-April",
        bestFor: ["Offbeat trekking", "Pilgrimage + nature", "Bird watching"]
    },
    {
        id: 45,
        name: "Chatara",
        category: "hidden-gems",
        region: "east",
        location: "Sunsari (Koshi River confluence)",
        shortDesc: "Where the Koshi River exits Nepal — sacred and serene.",
        fullDesc: "Chatara is where the Saptakoshi River enters the Terai plains. Pilgrims gather for Makar Mela in January. Also the gateway to Koshi Tappu Wildlife Reserve.",
        image: "chattara.jpg",
        elevation: "100m",
        specialties: ["Confluence of Koshi tributaries", "Makar Mela (January)", "Koshi Tappu entrance", "Birding paradise"],
        bestSeason: "October-March",
        bestFor: ["Bird watchers", "Pilgrimage travelers", "River photography"]
    },
    {
        id: 46,
        name: "Panch Pokhari",
        category: "hidden-gems",
        region: "central",
        location: "Sindhupalchok (central Nepal)",
        shortDesc: "Five sacred lakes at 4,100m — remote and mystical.",
        fullDesc: "Panch Pokhari (Five Lakes) is a pilgrimage site for Hindus. The five lakes sit at 4,100m, surrounded by Himalayan peaks. A challenging trek but rewarding.",
        image: "panch-pokhari.jpg",
        elevation: "4,100m",
        specialties: ["Five sacred lakes", "Panch Pokhari trek", "Janai Purnima festival (August)", "Remote wilderness"],
        bestSeason: "April-October",
        bestFor: ["Pilgrimage treks", "Remote lakes", "Spiritual travelers"]
    },
    {
        id: 47,
        name: "Tinjure Hill",
        category: "hidden-gems",
        region: "east",
        location: "Tehrathum (eastern Nepal)",
        shortDesc: "The 'Rhododendron Capital' of Nepal.",
        fullDesc: "Tinjure Hill is famous for its dense rhododendron forests. During March-April, the hills turn red with blooming rhododendrons. Part of the Tinjure-Milke-Jaljale region.",
        image: "tinjure.jpg",
        elevation: "2,500m - 3,500m",
        specialties: ["Rhododendron forests (25+ species)", "Bird watching (over 300 species)", "Milke Danda trail", "Spring bloom spectacular"],
        bestSeason: ["March-April (rhododendron bloom)", "October-November (views)"],
        bestFor: ["Botany lovers", "Spring hikers", "Bird watchers"]
    },
    {
        id: 48,
        name: "Jaljale",
        category: "hidden-gems",
        region: "east",
        location: "Terhathum/Panchthar (eastern Nepal)",
        shortDesc: "Rolling meadows with Kanchenjunga views.",
        fullDesc: "Jaljale is a high-altitude pastureland with stunning views of Kanchenjunga and Makalu. Part of the Tinjure-Milke-Jaljale trekking route.",
        image: "jaljale.jpg",
        elevation: "3,000m - 3,500m",
        specialties: ["Rolling meadows", "Kanchenjunga sunrise", "Sheep grazing", "Homestay experiences"],
        bestSeason: "March-May, October-November",
        bestFor: ["Meadow hiking", "Homestay trekking", "Kanchenjunga views"]
    },
    {
        id: 49,
        name: "Bandipur",
        category: "hidden-gems",
        region: "central",
        location: "Tanahun (between Kathmandu and Pokhara)",
        shortDesc: "Newari hill town with culture and mountain views.",
        fullDesc: "Bandipur is a beautifully preserved Newari town at 1,030m. It offers stunning views of the Annapurna and Manaslu ranges from its viewpoint.",
        image: "bandipur.jpg",
        elevation: "1,030m",
        viewOf: ["Annapurna range", "Manaslu", "Ganesh Himal", "Langtang range"],
        specialties: ["Preserved Newari architecture", "Bandipur viewpoint", "Caves (Siddha Gufa)", "Peaceful atmosphere"],
        bestSeason: "October-May",
        bestFor: ["Cultural travel", "Weekend getaways", "Mountain photography"]
    },
    {
        id: 50,
        name: "Tansen",
        category: "hidden-gems",
        region: "west",
        location: "Palpa (south-central Nepal)",
        shortDesc: "Hill station with Palpali caps and mountain views.",
        fullDesc: "Tansen is a historic hill town famous for its Palpali caps, Newari architecture, and views of the Annapurna and Dhaulagiri ranges.",
        image: "tansen.jpg",
        elevation: "1,372m",
        viewOf: ["Annapurna range", "Dhaulagiri", "Chure hills"],
        specialties: ["Palpali caps (handmade)", "Srinagar hill viewpoint", "Amar Narayan temple", "Less crowded"],
        bestSeason: "October-March",
        bestFor: ["Cultural shopping", "Hill station vibe", "Mountain views"]
    },
    {
        id: 51,
        name: "Kakrebihar",
        category: "hidden-gems",
        region: "far-west",
        location: "Surkhet (far-western Nepal)",
        shortDesc: "Ancient Buddhist monastery ruins in the forest.",
        fullDesc: "Kakrebihar is an archaeological site with ruins of a 12th-century Buddhist monastery. Located on a hill surrounded by forest, it's a peaceful and mysterious place.",
        image: "kakrebihar.jpg",
        elevation: "1,000m",
        specialties: ["Ancient Buddhist ruins", "Peaceful forest setting", "Less visited", "Historical significance"],
        bestSeason: "October-March",
        bestFor: ["History buffs", "Peace seekers", "Offbeat explorers"]
    },
    {
        id: 52,
        name: "Pathivara",
        category: "hidden-gems",
        region: "east",
        location: "Taplejung (eastern Nepal)",
        shortDesc: "Sacred hilltop temple with Kanchenjunga backdrop.",
        fullDesc: "Pathivara Devi Temple sits at 3,794m, overlooking the Kanchenjunga massif. Pilgrims hike here for blessings and stunning mountain views.",
        image: "pathivara.jpg",
        elevation: "3,794m",
        viewOf: ["Kanchenjunga", "Kabru", "Jannu", "Eastern Himalayas"],
        specialties: ["Sacred goddess temple", "Kanchenjunga panorama", "Pilgrimage trek", "Helicopter option"],
        bestSeason: "April-May, October-November",
        bestFor: ["Pilgrimage travelers", "Mountain photography", "Heli tours"]
    }
];

// DOM Elements
let currentCategory = "all";
let currentRegion = "all";
let currentSearchTerm = "";

// Render nature cards
function renderNatureItems() {
    const grid = document.getElementById("natureGrid");
    if (!grid) return;

    let filtered = [...natureItems];

    if (currentCategory !== "all") {
        filtered = filtered.filter(item => item.category === currentCategory);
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
        grid.innerHTML = `<div class="loading-spinner">✨ No nature spots match your filters. Explore another category! ✨</div>`;
        return;
    }

    grid.innerHTML = filtered.map(item => {
        const categoryLabels = {
            "national-parks": "🏞️ National Park",
            "mountains": "🗻 Mountain",
            "rivers": "💧 River/Lake",
            "viewpoints": "🌄 Viewpoint",
            "hidden-gems": "✨ Hidden Gem"
        };
        
        return `
            <div class="nature-card" data-id="${item.id}">
                <div class="nature-card-image" style="background-image: url('../assets/images/nature/${item.image}')">
                    <span class="category-badge">${categoryLabels[item.category] || "🌿 Nature"}</span>
                    <span class="region-badge">${item.region.toUpperCase().replace("-", " ")}</span>
                </div>
                <div class="nature-card-content">
                    <h3 class="nature-card-title">${item.name}</h3>
                    <div class="nature-card-location">📍 ${item.location}</div>
                    <p class="nature-card-desc">${item.shortDesc}</p>
                    <div class="nature-card-stats">
                        <span>${item.altitude ? `🏔️ ${item.altitude}` : (item.area ? `🌳 ${item.area}` : (item.length ? `💧 ${item.length}` : "✨ Special"))}</span>
                    </div>
                </div>
            </div>
        `;
    }).join("");

    document.querySelectorAll(".nature-card").forEach(card => {
        card.addEventListener("click", () => {
            const id = parseInt(card.dataset.id);
            const item = natureItems.find(i => i.id === id);
            if (item) openNatureModal(item);
        });
    });
}

// Open modal with nature details
function openNatureModal(item) {
    const modal = document.getElementById("natureModal");
    const modalContent = document.getElementById("modalContent");

    const specialtiesHtml = item.specialties.map(s => `<span class="feature-tag">${s}</span>`).join("");
    const wildlifeHtml = item.wildlife ? `<div class="spec-card"><h4>🦋 Wildlife</h4><div class="wildlife-list">${item.wildlife.map(w => `<span class="wildlife-tag">${w}</span>`).join("")}</div></div>` : "";
    
    const statCards = [];
    if (item.elevation) statCards.push(`<div class="spec-card"><h4>🏔️ Elevation</h4><p>${item.elevation}</p></div>`);
    if (item.area) statCards.push(`<div class="spec-card"><h4>🌲 Area</h4><p>${item.area}</p></div>`);
    if (item.length) statCards.push(`<div class="spec-card"><h4>💧 Length</h4><p>${item.length}</p></div>`);
    if (item.established) statCards.push(`<div class="spec-card"><h4>📅 Established</h4><p>${item.established}</p></div>`);
    if (item.entryFee) statCards.push(`<div class="spec-card"><h4>💰 Entry Fee</h4><p>${item.entryFee}</p></div>`);
    if (item.bestSeason) statCards.push(`<div class="spec-card"><h4>📆 Best Season</h4><p>${item.bestSeason}</p></div>`);

    modalContent.innerHTML = `
        <div class="nature-detail">
            <div class="detail-header">
                <img src="../assets/images/nature/${item.image}" alt="${item.name}" class="detail-image" onerror="this.src='../assets/images/placeholder.jpg'">
                <div class="detail-title">
                    <h2>${item.name}</h2>
                    <p>📍 ${item.location}</p>
                </div>
            </div>
            <p><strong>${item.shortDesc}</strong></p>
            <p>${item.fullDesc}</p>
            
            <div class="specs-grid">
                ${statCards.join("")}
                ${wildlifeHtml}
            </div>

            <div>
                <h4>✨ Specialties</h4>
                <div class="features-list">${specialtiesHtml}</div>
            </div>

            <div style="margin-top: 1.5rem;">
                <h4>🎯 Best For</h4>
                <div class="features-list">${item.bestFor.map(b => `<span class="feature-tag">${b}</span>`).join("")}</div>
            </div>
        </div>
    `;

    modal.style.display = "flex";
}

function closeNatureModal() {
    const modal = document.getElementById("natureModal");
    if (modal) modal.style.display = "none";
}

function setupNatureFilters() {
    const navBtns = document.querySelectorAll(".nature-nav-btn");
    navBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            navBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentCategory = btn.dataset.category;
            renderNatureItems();
        });
    });

    const regionFilter = document.getElementById("regionFilter");
    if (regionFilter) {
        regionFilter.addEventListener("change", (e) => {
            currentRegion = e.target.value;
            renderNatureItems();
        });
    }

    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            currentSearchTerm = e.target.value;
            renderNatureItems();
        });
    }
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
    renderNatureItems();
    setupNatureFilters();

    const modal = document.getElementById("natureModal");
    const closeBtn = modal?.querySelector(".close");
    if (closeBtn) closeBtn.onclick = closeNatureModal;
    if (modal) window.onclick = (e) => { if (e.target === modal) closeNatureModal(); };
});