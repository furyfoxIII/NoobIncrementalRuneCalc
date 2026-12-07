// Rune Simulator — rune leveling data (costs per level).
//
// EVERY rune from runes.js is already listed below, grouped by realm and
// opening rune. To add data, find the rune and fill in its `knownLevels`.
// A rune only shows up in the Leveling tab's dropdown once it has at least 3
// costs in `knownLevels` (maxLevel does not matter for that).
//
//   knownLevels    costs seen in game, "L1 = 6, L2 = 15, L33 = 1.43k"
//                (copies needed to go from level L to L+1, clones included;
//                game suffixes ok, 3+ costs needed to fit the equation)
//   maxLevel     highest level the rune can reach (a number), or null if unknown.
//                When set, the Leveling tab refuses a To Level above it.
//
// Known costs are always used exactly. The equation cost(L) = a * L^k + c is
// fitted automatically from them and only fills in the levels that are not
// known. The rune name must match a drop name in runes.js (a typo shows a
// warning in the browser console).
(function () {
    window.RS = window.RS || {};

    var data = [

        // ===================== Realm 1 / Basic =====================

        {
            name: "Rookie",
            knownLevels: "",
            maxLevel: 500
        },

        {
            name: "Learner",
            knownLevels: "",
            maxLevel: 400
        },

        {
            name: "Trained",
            knownLevels: "",
            maxLevel: 300
        },

        {
            name: "Skilled",
            knownLevels: "",
            maxLevel: 200
        },

        {
            name: "Expert",
            knownLevels: "",
            maxLevel: 150
        },

        {
            name: "Master",
            knownLevels: "",
            maxLevel: 115
        },

        {
            name: "Grandmaster",
            knownLevels: "",
            maxLevel: 95
        },

        {
            name: "Celestial",
            knownLevels: "",
            maxLevel: 75
        },

        {
            name: "Immortal",
            knownLevels: "",
            maxLevel: 50
        },

        {
            name: "Shadow",
            knownLevels: "",
            maxLevel: 5
        },

        {
            name: "Phantom",
            knownLevels: "",
            maxLevel: 20
        },

        {
            name: "Atomic",
            knownLevels: "",
            maxLevel: 20
        },

        {
            name: "Chronos Core",
            knownLevels: "",
            maxLevel: 3
        },


        // ===================== Realm 1 / Super =====================

        {
            name: "Initiate",
            knownLevels: "",
            maxLevel: 1500
        },

        {
            name: "Adept",
            knownLevels: "",
            maxLevel: 1500
        },

        {
            name: "Veteran",
            knownLevels: "",
            maxLevel: 1500
        },

        {
            name: "Elite",
            knownLevels: "",
            maxLevel: 250
        },

        {
            name: "Champion",
            knownLevels: "",
            maxLevel: 175
        },

        {
            name: "Ascended",
            knownLevels: "",
            maxLevel: 125
        },

        {
            name: "Transcendent",
            knownLevels: "",
            maxLevel: 100
        },

        {
            name: "Universal",
            knownLevels: "",
            maxLevel: 75
        },

        {
            name: "Omnipotent",
            knownLevels: "",
            maxLevel: 50
        },

        {
            name: "Eclipse",
            knownLevels: "",
            maxLevel: 10
        },

        {
            name: "Void",
            knownLevels: "",
            maxLevel: 25
        },

        {
            name: "Primordial",
            knownLevels: "",
            maxLevel: 25
        },

        {
            name: "Oblivion Sigil",
            knownLevels: "",
            maxLevel: 10
        },


        // ===================== Realm 1 / Advanced =====================

        {
            name: "Little",
            knownLevels: "",
            maxLevel: 600
        },

        {
            name: "Lesser",
            knownLevels: "",
            maxLevel: 500
        },

        {
            name: "Standard",
            knownLevels: "",
            maxLevel: 400
        },

        {
            name: "Greater",
            knownLevels: "",
            maxLevel: 300
        },

        {
            name: "Superior",
            knownLevels: "",
            maxLevel: 200
        },

        {
            name: "Prime",
            knownLevels: "",
            maxLevel: 150
        },

        {
            name: "Apex",
            knownLevels: "",
            maxLevel: 125
        },

        {
            name: "Ethereal",
            knownLevels: "",
            maxLevel: 100
        },

        {
            name: "Divine",
            knownLevels: "",
            maxLevel: 75
        },

        {
            name: "Infinite",
            knownLevels: "",
            maxLevel: 50
        },

        {
            name: "Abyss",
            knownLevels: "",
            maxLevel: 15
        },

        {
            name: "Enigma",
            knownLevels: "",
            maxLevel: 30
        },

        {
            name: "Seraphim's Tear",
            knownLevels: "",
            maxLevel: 6
        },

        {
            name: "Aetherion",
            knownLevels: "",
            maxLevel: 4
        },


        // ===================== Realm 1 / Cosmic Prism =====================

        {
            name: "Luscent",
            knownLevels: "L492 = 28.2T",
            maxLevel: 5000
        },

        {
            name: "Chroma",
            knownLevels: "L1207 = 6.2T",
            maxLevel: 4500
        },

        {
            name: "Fractal",
            knownLevels: "",
            maxLevel: 135
        },

        {
            name: "Refraction",
            knownLevels: "L3272 = 72.8b",
            maxLevel: 3500
        },

        {
            name: "Tessellation",
            knownLevels: "",
            maxLevel: 3000
        },

        {
            name: "Hyperlight",
            knownLevels: "",
            maxLevel: 2500
        },

        {
            name: "Prism God",
            knownLevels: "",
            maxLevel: 2000
        },

        {
            name: "Void Glass",
            knownLevels: "",
            maxLevel: 75
        },

        {
            name: "Godshard",
            knownLevels: "",
            maxLevel: 25
        },

        {
            name: "Ultimate Shard",
            knownLevels: "",
            maxLevel: 25
        },


        // ===================== Realm 1 / Hacker =====================

        {
            name: "Script",
            knownLevels: "",
            maxLevel: 600
        },

        {
            name: "Protocol",
            knownLevels: "",
            maxLevel: 500
        },

        {
            name: "Cypher",
            knownLevels: "",
            maxLevel: 400
        },

        {
            name: "Expliot",
            knownLevels: "",
            maxLevel: 300
        },

        {
            name: "Kernel",
            knownLevels: "",
            maxLevel: 200
        },

        {
            name: "Root",
            knownLevels: "",
            maxLevel: 150
        },

        {
            name: "Backdoor",
            knownLevels: "",
            maxLevel: 125
        },

        {
            name: "Rootkit",
            knownLevels: "",
            maxLevel: 20
        },

        {
            name: "Masterkey",
            knownLevels: "",
            maxLevel: 30
        },

        {
            name: "Stuxnet",
            knownLevels: "",
            maxLevel: 22
        },

        {
            name: "Glitched",
            knownLevels: "",
            maxLevel: 25000
        },

        {
            name: "Firewall",
            knownLevels: "",
            maxLevel: 8000
        },

        {
            name: "Connor Hacked It",
            knownLevels: "L2206218 = 3.21T, L2949545 = 5.56T, L20263275 = 215.94T",
            maxLevel: 5000000000
        },

        {
            name: "Anti-Cheat",
            knownLevels: "L9 = 1.4m, L31 = 951m, L147 = 4.3T",
            maxLevel: 200
        },

        {
            name: "Unstoppable Virus",
            knownLevels: "L14 = 50",
            maxLevel: 40
        },


        // ===================== Realm 1 / Pro Hacker =====================

        {
            name: "Network",
            knownLevels: "L72 = 5.0e110",
            maxLevel: 5000
        },

        {
            name: "Security",
            knownLevels: "L87 = 503OcVt",
            maxLevel: 5000
        },

        {
            name: "WLAN",
            knownLevels: "L92 = 4.62DVt",
            maxLevel: 5000
        },

        {
            name: "Cryptography",
            knownLevels: "",
            maxLevel: 5000
        },

        {
            name: "Encryption",
            knownLevels: "",
            maxLevel: 5000
        },

        {
            name: "Decryption",
            knownLevels: "",
            maxLevel: 5000
        },

        {
            name: "Ceasar",
            knownLevels: "",
            maxLevel: 5000
        },

        {
            name: "Affine",
            knownLevels: "",
            maxLevel: 5000
        },

        {
            name: "Hill",
            knownLevels: "",
            maxLevel: 5000
        },

        {
            name: "Brute Force",
            knownLevels: "L21 = 1.54k, L80 = 22.4k, L624 = 1.44m",
            maxLevel: 1500
        },

        {
            name: "DDOS Attack",
            knownLevels: "L15 = 601, L57 = 7.66k, L473 = 459k",
            maxLevel: 1500
        },

        {
            name: "SQL Injection",
            knownLevels: "L9 = 187, L16 = 521, L37 = 2.39k, L323 = 131k",
            maxLevel: 1500
        },

        {
            name: "Unstoppable Hacker",
            knownLevels: "L1 = 7, L2 = 15, L5 = 62, L7 = 109, L10 = 203, L22 = 806, L62 = 5.16k, L198 = 42.1k, L525 = 247k, L1273 = 1.23m, L1367 = 1.4m",
            maxLevel: 1500
        },


        // ===================== Realm 1 / Awakend =====================

        {
            name: "Potential",
            knownLevels: "L10 = 11.6SxDe",
            maxLevel: 111
        },

        {
            name: "Limitless",
            knownLevels: "L5 = 86.6Sp",
            maxLevel: 500
        },

        {
            name: "Incomparable",
            knownLevels: "L3 = 510Qd",
            maxLevel: 550
        },

        {
            name: "Unfathomable",
            knownLevels: "L1 = 22m",
            maxLevel: 850
        },

        {
            name: "Unmatched",
            knownLevels: "",
            maxLevel: 1333
        },

        {
            name: "Unbelievable",
            knownLevels: "",
            maxLevel: 2000
        },

        {
            name: "Untouchable",
            knownLevels: "L8 = 653B",
            maxLevel: 5000
        },

        {
            name: "Unstoppable",
            knownLevels: "L1 = 545",
            maxLevel: 10000
        },

        {
            name: "Unrivaled",
            knownLevels: "",
            maxLevel: 12000
        },

        {
            name: "Unconquerable",
            knownLevels: "L450 = 553m, L6410 = 1.89T",
            maxLevel: 35000
        },

        {
            name: "Unforgettable",
            knownLevels: "L7 = 11, L9 = 13, L3134 = 1.76k",
            maxLevel: 100000
        },

        {
            name: "Otherworldly",
            knownLevels: "L946 = 13",
            maxLevel: 15000
        },

        {
            name: "Cosmic Origin",
            knownLevels: "L100 = 2.52k",
            maxLevel: 10000
        },


        // ===================== Realm 2 / Snowy =====================

        {
            name: "Snow",
            knownLevels: "",
            maxLevel: 500
        },

        {
            name: "Frost",
            knownLevels: "",
            maxLevel: 400
        },

        {
            name: "Ice",
            knownLevels: "",
            maxLevel: 300
        },

        {
            name: "Hail",
            knownLevels: "",
            maxLevel: 200
        },

        {
            name: "Glacier",
            knownLevels: "",
            maxLevel: 150
        },

        {
            name: "Blizzard",
            knownLevels: "",
            maxLevel: 115
        },

        {
            name: "Tundra",
            knownLevels: "",
            maxLevel: 95
        },

        {
            name: "Artic",
            knownLevels: "",
            maxLevel: 75
        },

        {
            name: "Permafrost",
            knownLevels: "",
            maxLevel: 50
        },

        {
            name: "Whiteout",
            knownLevels: "",
            maxLevel: 10
        },

        {
            name: "Icebound",
            knownLevels: "",
            maxLevel: 15
        },

        {
            name: "Everfrost",
            knownLevels: "",
            maxLevel: 10
        },


        // ===================== Realm 2 / Deepcore =====================

        {
            name: "Dust",
            knownLevels: "",
            maxLevel: 500
        },

        {
            name: "Pebble",
            knownLevels: "",
            maxLevel: 400
        },

        {
            name: "Hollow",
            knownLevels: "",
            maxLevel: 300
        },

        {
            name: "Echo",
            knownLevels: "",
            maxLevel: 200
        },

        {
            name: "Stalagmite",
            knownLevels: "",
            maxLevel: 150
        },

        {
            name: "Cavern",
            knownLevels: "",
            maxLevel: 115
        },

        {
            name: "Crystalborn",
            knownLevels: "",
            maxLevel: 95
        },

        {
            name: "Earthshaker",
            knownLevels: "",
            maxLevel: 75
        },

        {
            name: "Golemheart",
            knownLevels: "",
            maxLevel: 50
        },

        {
            name: "Stone Titan",
            knownLevels: "",
            maxLevel: 15
        },

        {
            name: "Cave Guardian",
            knownLevels: "",
            maxLevel: 25
        },

        {
            name: "Deep Spirit",
            knownLevels: "",
            maxLevel: 30
        },


        // ===================== Realm 2 / Shard =====================

        {
            name: "Air Shard",
            knownLevels: "",
            maxLevel: 75
        },

        {
            name: "Water Shard",
            knownLevels: "",
            maxLevel: 250
        },

        {
            name: "Earth Shard",
            knownLevels: "",
            maxLevel: 240
        },

        {
            name: "Fire Shard",
            knownLevels: "",
            maxLevel: 230
        },

        {
            name: "Ice Shard",
            knownLevels: "",
            maxLevel: 200
        },

        {
            name: "Poison Shard",
            knownLevels: "",
            maxLevel: 185
        },

        {
            name: "Metal Shard",
            knownLevels: "",
            maxLevel: 175
        },

        {
            name: "Light Shard",
            knownLevels: "",
            maxLevel: 160
        },

        {
            name: "Shadow Shard",
            knownLevels: "",
            maxLevel: 150
        },

        {
            name: "Galactic Shard",
            knownLevels: "",
            maxLevel: 100
        },

        {
            name: "Elemental Shard",
            knownLevels: "",
            maxLevel: 75
        },

        {
            name: "Dragon Shard",
            knownLevels: "L22 = 45.6k, L42 = 307k",
            maxLevel: 50
        },


        // ===================== Realm 2 / Winter =====================

        {
            name: "Icey",
            knownLevels: "",
            maxLevel: 145
        },

        {
            name: "Snowflake",
            knownLevels: "L15 = 20.9T, L39 = 315Qd, L45 = 1.35Qn, L107 = 9.44Sx",
            maxLevel: 150
        },

        {
            name: "Cold",
            knownLevels: "L1 = 2.88k, L2 = 302k, L3 = 8.02m, L7 = 18.79B, L25 = 6.67Qd, L31 = 61.1Qd, L85 = 2.16Sx",
            maxLevel: 155
        },

        {
            name: "Freezing",
            knownLevels: "L1 = 3.32k, L2 = 377k, L6 = 6.4B, L15 = 64.2T, L48 = 12.6Qn, L88 = 7.81Sx, L131 = 539Sx",
            maxLevel: 160
        },

        {
            name: "Frozen",
            knownLevels: "L1 = 3.83k, L3 = 14.2m, L6 = 9.66B, L9 = 574B, L20 = 2.43Qd, L81 = 8.26Sx, L139 = 2.9Sp",
            maxLevel: 165
        },

        {
            name: "The North",
            knownLevels: "L1 = 4.46k, L3 = 19.2m, L6 = 14.8B, L10 = 2.88T, L20 = 4.75Qd, L85 = 37.1Sx, L132 = 4.84Sp",
            maxLevel: 170
        },

        {
            name: "Snowman",
            knownLevels: "L1 = 5.2k, L3 = 26.29m, L6 = 23.1B, L10 = 4.97T, L21 = 16.29Qd, L72 = 15.8Sx, L170 = 258Sp",
            maxLevel: 175
        },

        {
            name: "Ice Age",
            knownLevels: "L1 = 6.12k, L3 = 36.4m, L6 = 36.5B, L14 = 361T, L45 = 199Qn, L128 = 33Sp",
            maxLevel: 180
        },

        {
            name: "Frozen Water",
            knownLevels: "L1 = 545, L7 = 114m, L30 = 9.31T, L68 = 6.47Qd, L104 = 197Qd, L184 = 19.6Qn",
            maxLevel: 185
        },

        {
            name: "Winter Wonder",
            knownLevels: "L2 = 110, L3 = 343, L4 = 804, L5 = 1.6k, L6 = 2.83k, L7 = 4.62k, L10 = 14.7k",
            maxLevel: null
        },

        {
            name: "Frostwave",
            knownLevels: "L1 = 9, L2 = 23, L3 = 49, L4 = 84",
            maxLevel: null
        },


        // ===================== Realm 2 / Lumber Jack =====================

        {
            name: "Tree",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Sap",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Log",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Timber",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Stick",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Hard Wood",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Forest",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Woodland",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Stump",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Deepwood",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Legends of the Woods",
            knownLevels: "L1 = 9, L2 = 25, L3 = 53",
            maxLevel: null
        },

        // ===================== Realm 3 / Dunes =====================

        {
            name: "Marrow",
            knownLevels: "",
            maxLevel: 500
        },

        {
            name: "Femur",
            knownLevels: "",
            maxLevel: 350
        },

        {
            name: "Skull",
            knownLevels: "",
            maxLevel: 200
        },

        {
            name: "Dune",
            knownLevels: "",
            maxLevel: 200
        },

        {
            name: "Oasis",
            knownLevels: "",
            maxLevel: 200
        },

        {
            name: "Mirage",
            knownLevels: "",
            maxLevel: 200
        },

        {
            name: "Sunspire",
            knownLevels: "",
            maxLevel: 200
        },

        {
            name: "Eternal Sand",
            knownLevels: "",
            maxLevel: 200
        },

        {
            name: "Sphinx",
            knownLevels: "",
            maxLevel: 7500
        },

        {
            name: "Anubis",
            knownLevels: "",
            maxLevel: 50
        },

        {
            name: "Ancient Fragment",
            knownLevels: "L28 = 8.27k",
            maxLevel: 65
        },


        // ===================== Realm 3 / Sunfire =====================

        {
            name: "Ashen",
            knownLevels: "",
            maxLevel: 6500
        },

        {
            name: "Parched",
            knownLevels: "",
            maxLevel: 6000
        },

        {
            name: "Cactus",
            knownLevels: "",
            maxLevel: 5500
        },

        {
            name: "Scorch",
            knownLevels: "",
            maxLevel: 5000
        },

        {
            name: "Spark",
            knownLevels: "",
            maxLevel: 4500
        },

        {
            name: "Flare",
            knownLevels: "",
            maxLevel: 4250
        },

        {
            name: "Desert Jewel",
            knownLevels: "",
            maxLevel: 4000
        },

        {
            name: "Solar Titan",
            knownLevels: "",
            maxLevel: 3750
        },

        {
            name: "Immortal Sun",
            knownLevels: "",
            maxLevel: 3500
        },

        {
            name: "Pharaoh",
            knownLevels: "",
            maxLevel: 75
        },

        {
            name: "Horus",
            knownLevels: "L45 = 274k",
            maxLevel: 80
        },

        {
            name: "Secrets of Egypt",
            knownLevels: "L18 = 9.88k, L48 = 134k",
            maxLevel: 60
        },


        // ===================== Realm 3 / Sunstorm Prism =====================

        {
            name: "Cinderfall",
            knownLevels: "",
            maxLevel: 35000
        },

        {
            name: "Shadowflare",
            knownLevels: "",
            maxLevel: 25000
        },

        {
            name: "Dawnshard",
            knownLevels: "",
            maxLevel: 20000
        },

        {
            name: "Lumina",
            knownLevels: "",
            maxLevel: 12500
        },

        {
            name: "Pyrestone",
            knownLevels: "L8261 = 53.8m",
            maxLevel: 10000
        },

        {
            name: "Helios",
            knownLevels: "",
            maxLevel: 5000
        },

        {
            name: "Starforge",
            knownLevels: "L288 = 106k",
            maxLevel: 2000
        },

        {
            name: "Celestia",
            knownLevels: "L45 = 8.55k",
            maxLevel: 750
        },

        {
            name: "Eternis",
            knownLevels: "L15 = 64",
            maxLevel: 45
        },

        {
            name: "Omnira",
            knownLevels: "L5 = 11, L27 = 55",
            maxLevel: 35
        },


        // ===================== Realm 3 / Mini Noobinial =====================

        {
            name: "Mini Noob",
            knownLevels: "L183 = 24.3QnDe, L18565 = 86.7NoVt",
            maxLevel: 30000
        },

        {
            name: "Noob",
            knownLevels: "L121 = 16.5TDe, L14142 = 5.46SpVt",
            maxLevel: 25000
        },

        {
            name: "Big Noob",
            knownLevels: "L29 = 5.24Sp, L10781 = 461Vt",
            maxLevel: 22500
        },

        {
            name: "Huge Noob",
            knownLevels: "L1 = 2.61k, L10918 = 7.13TDe",
            maxLevel: 20000
        },

        {
            name: "Giant Noob",
            knownLevels: "L3172 = 6.29Qd, L4750 = 35.69Qd, L6991 = 189Qd",
            maxLevel: 17500
        },

        {
            name: "Colossal Noob",
            knownLevels: "L10 = 6, L47 = 13, L75 = 17, L199 = 31, L235 = 31, L334 = 41, L898 = 70",
            maxLevel: 12500
        },

        {
            name: "Biggest Noob of all time",
            knownLevels: "L2 = 3, L14 = 7, L23 = 8, L57 = 14, L75 = 16, L94 = 19, L149 = 24, L287 = 35",
            maxLevel: 5000
        },

        {
            name: "The Ultimate Noob",
            knownLevels: "L5 = 18, L101 = 630, L344 = 2.8k, L2423 = 30.4k",
            maxLevel: 10000
        },

        {
            name: "The Worst",
            knownLevels: "L1 = 58, L2 = 582, L4 = 9.44k, L5 = 24.9k, L6 = 55.8k, L7 = 112k, L10 = 573k",
            maxLevel: null
        },


        // ===================== Realm 4 / Starlight =====================

        {
            name: "Moonlight",
            knownLevels: "L4 = 3.39Qd",
            maxLevel: 650
        },

        {
            name: "Sunlight",
            knownLevels: "L2 = 3.49B",
            maxLevel: 500
        },

        {
            name: "Invasion",
            knownLevels: "L1 = 297k",
            maxLevel: 450
        },

        {
            name: "Alien",
            knownLevels: "",
            maxLevel: 400
        },

        {
            name: "Universe",
            knownLevels: "L9 = 1.95Qd",
            maxLevel: 375
        },

        {
            name: "Gravity",
            knownLevels: "L2 = 8.19m",
            maxLevel: 350
        },

        {
            name: "Dimensional",
            knownLevels: "",
            maxLevel: 325
        },

        {
            name: "Meteor",
            knownLevels: "",
            maxLevel: 300
        },

        {
            name: "Nebula",
            knownLevels: "",
            maxLevel: 275
        },

        {
            name: "Supernova",
            knownLevels: "",
            maxLevel: 525
        },

        {
            name: "Galactic Chaos",
            knownLevels: "",
            maxLevel: 500
        },

        {
            name: "Chaotic Destruction",
            knownLevels: "L45 = 1.01k",
            maxLevel: 200
        },


        // ===================== Realm 4 / Cosma =====================

        {
            name: "Asteroid",
            knownLevels: "",
            maxLevel: 750
        },

        {
            name: "Comet",
            knownLevels: "",
            maxLevel: 700
        },

        {
            name: "Satellite",
            knownLevels: "",
            maxLevel: 650
        },

        {
            name: "Orbit",
            knownLevels: "",
            maxLevel: 575
        },

        {
            name: "Cluster",
            knownLevels: "",
            maxLevel: 500
        },

        {
            name: "Quasar",
            knownLevels: "",
            maxLevel: 400
        },

        {
            name: "Pulsar",
            knownLevels: "",
            maxLevel: 300
        },

        {
            name: "Black Hole",
            knownLevels: "",
            maxLevel: 250
        },

        {
            name: "Magnetar",
            knownLevels: "",
            maxLevel: 475
        },

        {
            name: "Event Horizon",
            knownLevels: "",
            maxLevel: 450
        },

        {
            name: "Elemental Creation",
            knownLevels: "L30 = 176",
            maxLevel: 100
        },


        // ===================== Realm 4 / Light =====================

        {
            name: "White",
            knownLevels: "",
            maxLevel: 15
        },

        {
            name: "Divine Light",
            knownLevels: "",
            maxLevel: 65
        },

        {
            name: "Daylight",
            knownLevels: "",
            maxLevel: 75
        },

        {
            name: "Elemental Of Light",
            knownLevels: "",
            maxLevel: 100
        },

        {
            name: "Protected",
            knownLevels: "",
            maxLevel: 150
        },

        {
            name: "Creation",
            knownLevels: "L12 = 137Qn, L52 = 6.56No",
            maxLevel: 200
        },

        {
            name: "Angelic Goodness",
            knownLevels: "L5 = 50.7m",
            maxLevel: 250
        },

        {
            name: "Absolute Divinity",
            knownLevels: "L3 = 91, L31 = 25.5k, L36 = 37.2k, L57 = 120k",
            maxLevel: 100
        },

        {
            name: "Light Genesis",
            knownLevels: "L4 = 112, L21 = 4.29k, L22 = 4.76k, L26 = 6.98k, L43 = 22.2k",
            maxLevel: 100
        },

        {
            name: "Ultimate Light",
            knownLevels: "L2 = 22, L3 = 46",
            maxLevel: 250
        },


        // ===================== Realm 4 / Dark =====================

        {
            name: "Black",
            knownLevels: "",
            maxLevel: 15
        },

        {
            name: "Infinite Darkness",
            knownLevels: "",
            maxLevel: 65
        },

        {
            name: "Midnight",
            knownLevels: "",
            maxLevel: 75
        },

        {
            name: "Dark Elemental",
            knownLevels: "",
            maxLevel: 100
        },

        {
            name: "Doomed",
            knownLevels: "",
            maxLevel: 150
        },

        {
            name: "Destruction",
            knownLevels: "",
            maxLevel: 200
        },

        {
            name: "Demonic Evil",
            knownLevels: "L14 = 287B",
            maxLevel: 250
        },

        {
            name: "Absolute Darkness",
            knownLevels: "L7 = 121, L67 = 7.13k",
            maxLevel: 100
        },

        {
            name: "Dark Genesis",
            knownLevels: "L1 = 6, L10 = 148, L11 = 173, L28 = 811",
            maxLevel: 75
        },

        {
            name: "Ultimate Darkness",
            knownLevels: "L1 = 5",
            maxLevel: 200
        },


        // ===================== Realm 5 / Underwater =====================

        {
            name: "Water",
            knownLevels: "",
            maxLevel: 250
        },

        {
            name: "Bubbles",
            knownLevels: "",
            maxLevel: 250
        },

        {
            name: "Pond",
            knownLevels: "",
            maxLevel: 250
        },

        {
            name: "Lake",
            knownLevels: "",
            maxLevel: 250
        },

        {
            name: "River",
            knownLevels: "",
            maxLevel: 250
        },

        {
            name: "Pool",
            knownLevels: "",
            maxLevel: 250
        },

        {
            name: "Sea",
            knownLevels: "",
            maxLevel: 250
        },

        {
            name: "Ocean",
            knownLevels: "",
            maxLevel: 250
        },

        {
            name: "Deep Sea",
            knownLevels: "",
            maxLevel: 250
        },

        {
            name: "Tidal Wave",
            knownLevels: "",
            maxLevel: 250
        },

        {
            name: "Tsunami",
            knownLevels: "",
            maxLevel: 500
        },

        {
            name: "Infinite Flood",
            knownLevels: "L29 = 29, L100 = 79",
            maxLevel: 450
        },


        // ===================== Realm 5 / Altantis =====================

        {
            name: "Underwater",
            knownLevels: "",
            maxLevel: 250
        },

        {
            name: "Ancient City",
            knownLevels: "",
            maxLevel: 250
        },

        {
            name: "Mermaid",
            knownLevels: "",
            maxLevel: 250
        },

        {
            name: "Sea Monument",
            knownLevels: "",
            maxLevel: 250
        },

        {
            name: "Fish",
            knownLevels: "",
            maxLevel: 250
        },

        {
            name: "Coral",
            knownLevels: "",
            maxLevel: 250
        },

        {
            name: "Sea Shell",
            knownLevels: "",
            maxLevel: 250
        },

        {
            name: "Pearl",
            knownLevels: "",
            maxLevel: 250
        },

        {
            name: "Natural Disaster",
            knownLevels: "",
            maxLevel: 250
        },

        {
            name: "Secrets of Atlantis",
            knownLevels: "",
            maxLevel: 100
        },

        {
            name: "Poseidon",
            knownLevels: "L385 = 4",
            maxLevel: 500
        },

        {
            name: "Lord of Atlantis",
            knownLevels: "L13 = 4, L229 = 15",
            maxLevel: 375
        },


        // ===================== Realm 5 / Aquatic Prism =====================

        {
            name: "Water Molecule",
            knownLevels: "",
            maxLevel: 75
        },

        {
            name: "Aqua",
            knownLevels: "",
            maxLevel: 25000
        },

        {
            name: "Atlantic",
            knownLevels: "",
            maxLevel: 20000
        },

        {
            name: "Take a Shower",
            knownLevels: "",
            maxLevel: 15000
        },

        {
            name: "Low Tide",
            knownLevels: "",
            maxLevel: 10000
        },

        {
            name: "Underwater Crystal",
            knownLevels: "",
            maxLevel: 7500
        },

        {
            name: "Oceanic Wonder",
            knownLevels: "",
            maxLevel: 5000
        },

        {
            name: "Submerged",
            knownLevels: "",
            maxLevel: 3500
        },

        {
            name: "Water Elemental",
            knownLevels: "",
            maxLevel: 2500
        },

        {
            name: "Whirlpool",
            knownLevels: "L163 = 192",
            maxLevel: 200
        },

        {
            name: "Prismatic Water",
            knownLevels: "L64 = 37",
            maxLevel: 175
        },

        {
            name: "Prismatic Ocean",
            knownLevels: "L33 = 14",
            maxLevel: 150
        },


        // ===================== Realm 5 / Mini Non Noobinial =====================

        {
            name: "Pro",
            knownLevels: "L3 = 377B, L26425 = 7.96SxVt, L78355 = 3.21NoVt",
            maxLevel: 165000
        },

        {
            name: "Very Pro",
            knownLevels: "L21610 = 5.46QdVt, L67620 = 1.77SpVt",
            maxLevel: 150000
        },

        {
            name: "Insanely Pro",
            knownLevels: "L4880 = 144QnDe, L14824 = 371SpDe, L20329 = 24.6OcDe",
            maxLevel: 150000
        },

        {
            name: "Dedicated Pro",
            knownLevels: "L407 = 1.06Sx, L2525 = 1.33Oc, L5396 = 457Oc, L19024 = 7.44De",
            maxLevel: 125000
        },

        {
            name: "Awakened Pro",
            knownLevels: "L1 = 7, L10 = 241, L317 = 147k, L335 = 163k, L1150 = 1.66m, L15171 = 213m",
            maxLevel: 100000
        },

        {
            name: "One of the Best",
            knownLevels: "L1 = 2, L2 = 2, L5 = 3, L12 = 5, L40 = 8, L5742 = 70",
            maxLevel: 200000
        },

        {
            name: "The Best",
            knownLevels: "L1 = 2, L5 = 3, L792 = 25",
            maxLevel: 25000
        },

        {
            name: "Infinite Skill",
            knownLevels: "L52 = 34.4k, L152 = 414k, L9705 = 6.7b, L56454 = 408b, L412027 = 42.1T, L5749421 = 19.7Qd, L11923047 = 108Qd, L16019866 = 216Qd, L51751500 = 3.33Qn, L103252713 = 16.7Qn",
            maxLevel: null
        },

        {
            name: "The Absolute Best",
            knownLevels: "L1 = 101, L3 = 8.81k, L5 = 108k, L6 = 276k, L8 = 1.25m, L11 = 6.89m, L14 = 25.5m",
            maxLevel: null
        },


        // ===================== Realm 6 / Ares =====================

        {
            name: "Warrior",
            knownLevels: "",
            maxLevel: 25000
        },

        {
            name: "Clash",
            knownLevels: "",
            maxLevel: 25000
        },

        {
            name: "Bloodshed",
            knownLevels: "",
            maxLevel: 25000
        },

        {
            name: "Rage",
            knownLevels: "",
            maxLevel: 25000
        },

        {
            name: "Valor",
            knownLevels: "",
            maxLevel: 25000
        },

        {
            name: "Carnage",
            knownLevels: "L16 = 1.98m",
            maxLevel: 25000
        },

        {
            name: "Dominion",
            knownLevels: "L6 = 48.4k",
            maxLevel: 25000
        },

        {
            name: "Conquest",
            knownLevels: "L4 = 865",
            maxLevel: 1000
        },

        {
            name: "War Eternal",
            knownLevels: "L2 = 10",
            maxLevel: 25000
        },

        {
            name: "War Immortal",
            knownLevels: "",
            maxLevel: 25000
        },

        {
            name: "Wrath Eternal",
            knownLevels: "",
            maxLevel: 25000
        },

        {
            name: "Wrath Immortal",
            knownLevels: "L906 = 3.33k, L1531 = 5.88k, L10072 = 45.2k",
            maxLevel: 25000
        },


        // ===================== Realm 6 / Apollo =====================

        {
            name: "Whisper",
            knownLevels: "",
            maxLevel: 25000
        },

        {
            name: "Glow",
            knownLevels: "",
            maxLevel: 25000
        },

        {
            name: "Lyric",
            knownLevels: "",
            maxLevel: 25000
        },

        {
            name: "Pulse",
            knownLevels: "",
            maxLevel: 25000
        },

        {
            name: "Harmony",
            knownLevels: "",
            maxLevel: 25000
        },

        {
            name: "Shine",
            knownLevels: "",
            maxLevel: 25000
        },

        {
            name: "Oracle",
            knownLevels: "",
            maxLevel: 25000
        },

        {
            name: "Divinity",
            knownLevels: "",
            maxLevel: 25000
        },

        {
            name: "Solar Crown",
            knownLevels: "",
            maxLevel: 25000
        },

        {
            name: "Beyond The Stars",
            knownLevels: "",
            maxLevel: 25000
        },

        {
            name: "Beyond The Galaxy",
            knownLevels: "",
            maxLevel: 25000
        },

        {
            name: "Beyond The Multiverse",
            knownLevels: "L1014 = 10.5k, L1026 = 10.7k, L1169 = 12.5k, L19627 = 392k",
            maxLevel: 25000
        },


        // ===================== Realm 6 / Zeus =====================

        {
            name: "Bolt",
            knownLevels: "",
            maxLevel: 25000
        },

        {
            name: "Cloud",
            knownLevels: "",
            maxLevel: 25000
        },

        {
            name: "Storm",
            knownLevels: "",
            maxLevel: 25000
        },

        {
            name: "Thunder",
            knownLevels: "",
            maxLevel: 25000
        },

        {
            name: "Charge",
            knownLevels: "",
            maxLevel: 25000
        },

        {
            name: "Strike",
            knownLevels: "",
            maxLevel: 25000
        },

        {
            name: "Tempest",
            knownLevels: "",
            maxLevel: 25000
        },

        {
            name: "Skyking",
            knownLevels: "L23649 = 570m",
            maxLevel: 25000
        },

        {
            name: "Olympian",
            knownLevels: "L18609 = 36.7m",
            maxLevel: 25000
        },

        {
            name: "Thunder Lord",
            knownLevels: "",
            maxLevel: 5000
        },

        {
            name: "Eternal Thunder",
            knownLevels: "L3243 = 105k",
            maxLevel: 4000
        },

        {
            name: "Godlike Lightning",
            knownLevels: "L59 = 672, L183 = 3.18k",
            maxLevel: 5000
        },


        // ===================== Realm 6 / Colloseum =====================

        {
            name: "Strength",
            knownLevels: "",
            maxLevel: 55
        },

        {
            name: "Health",
            knownLevels: "",
            maxLevel: 60
        },

        {
            name: "Mobility",
            knownLevels: "",
            maxLevel: 65
        },

        {
            name: "Defence",
            knownLevels: "",
            maxLevel: 75
        },

        {
            name: "Combat",
            knownLevels: "",
            maxLevel: 175
        },

        {
            name: "Battle",
            knownLevels: "",
            maxLevel: 160
        },

        {
            name: "Showdown",
            knownLevels: "",
            maxLevel: 145
        },

        {
            name: "Powerful Chakra",
            knownLevels: "L21 = 1.32k, L28 = 2.31k, L85 = 20.39k",
            maxLevel: 130
        },

        {
            name: "Powerful Aura",
            knownLevels: "L12 = 311, L16 = 521, L54 = 4.79k",
            maxLevel: 115
        },

        {
            name: "Powerful Duelist",
            knownLevels: "L6 = 85, L8 = 138, L29 = 1.32k",
            maxLevel: 100
        },

        {
            name: "Powerful Champion",
            knownLevels: "L1 = 6, L2 = 15, L3 = 26, L4 = 40, L6 = 77, L16 = 406, L33 = 1.43k",
            maxLevel: 85
        },


        // ===================== Realm 7 / Sakura =====================

        {
            name: "Bud",
            knownLevels: "",
            maxLevel: 145
        },

        {
            name: "Blossom",
            knownLevels: "",
            maxLevel: 150
        },

        {
            name: "Petal",
            knownLevels: "",
            maxLevel: 155
        },

        {
            name: "Bloom",
            knownLevels: "",
            maxLevel: 160
        },

        {
            name: "Hanami",
            knownLevels: "",
            maxLevel: 165
        },

        {
            name: "Spring Breeze",
            knownLevels: "",
            maxLevel: 170
        },

        {
            name: "Cherry Spirit",
            knownLevels: "",
            maxLevel: 175
        },

        {
            name: "Eternal Sakura",
            knownLevels: "",
            maxLevel: 180
        },

        {
            name: "Cherry Blossom",
            knownLevels: "",
            maxLevel: 185
        },

        {
            name: "Divine Petals",
            knownLevels: "",
            maxLevel: 100
        },

        {
            name: "Untouchable Sakura",
            knownLevels: "L10 = 182, L20 = 596, L30 = 1.21k, L47 = 2.66k, L73 = 5.77k, L214 = 38.79k",
            maxLevel: null
        },


        // ===================== Realm 7 / Torii =====================

        {
            name: "Gate",
            knownLevels: "",
            maxLevel: 425
        },

        {
            name: "Shrine",
            knownLevels: "",
            maxLevel: 400
        },

        {
            name: "Lantern",
            knownLevels: "",
            maxLevel: 375
        },

        {
            name: "Offering",
            knownLevels: "",
            maxLevel: 350
        },

        {
            name: "Sacred Rope",
            knownLevels: "",
            maxLevel: 325
        },

        {
            name: "Kami",
            knownLevels: "",
            maxLevel: 300
        },

        {
            name: "Divine Gate",
            knownLevels: "L14 = 378, L21 = 778",
            maxLevel: 275
        },

        {
            name: "Torii Lord",
            knownLevels: "",
            maxLevel: 250
        },

        {
            name: "Destiny",
            knownLevels: "",
            maxLevel: 225
        },

        {
            name: "The True Path",
            knownLevels: "",
            maxLevel: 200
        },

        {
            name: "Divine Gates",
            knownLevels: "L2 = 15, L3 = 28, L4 = 45, L5 = 64, L12 = 289, L33 = 1.75k, L83 = 9.32k",
            maxLevel: null
        },


        // ===================== Realm 7 / Bushido =====================

        {
            name: "Honor",
            knownLevels: "",
            maxLevel: 850
        },

        {
            name: "Discipline",
            knownLevels: "",
            maxLevel: 825
        },

        {
            name: "Courage",
            knownLevels: "",
            maxLevel: 800
        },

        {
            name: "Loyalty",
            knownLevels: "",
            maxLevel: 775
        },

        {
            name: "Katana",
            knownLevels: "",
            maxLevel: 750
        },

        {
            name: "Ronin",
            knownLevels: "",
            maxLevel: 725
        },

        {
            name: "Shogun",
            knownLevels: "L265 = 36Sp",
            maxLevel: 700
        },

        {
            name: "Way of the Warrior",
            knownLevels: "L53 = 39.4T",
            maxLevel: 675
        },

        {
            name: "Fight Strategy",
            knownLevels: "L2 = 65, L6 = 1.11k",
            maxLevel: 650
        },

        {
            name: "Eternal Style",
            knownLevels: "L1 = 14, L2 = 54, L3 = 138, L4 = 281",
            maxLevel: 625
        },

        {
            name: "Ultimate Weapons",
            knownLevels: "L3 = 31, L5 = 72, L6 = 99, L15 = 507, L25 = 1.29k",
            maxLevel: null
        },


        // ===================== Realm 7 / Oni =====================

        {
            name: "Horn",
            knownLevels: "",
            maxLevel: 100
        },

        {
            name: "Club",
            knownLevels: "",
            maxLevel: 95
        },

        {
            name: "Mask",
            knownLevels: "",
            maxLevel: 90
        },

        {
            name: "Fury",
            knownLevels: "",
            maxLevel: 85
        },

        {
            name: "Demon",
            knownLevels: "",
            maxLevel: 80
        },

        {
            name: "Inferno",
            knownLevels: "",
            maxLevel: 75
        },

        {
            name: "Oni Lord",
            knownLevels: "",
            maxLevel: 70
        },

        {
            name: "Oni King",
            knownLevels: "",
            maxLevel: 65
        },

        {
            name: "Oni of Darkness",
            knownLevels: "",
            maxLevel: 60
        },

        {
            name: "Oni of Doom",
            knownLevels: "",
            maxLevel: 55
        },

        {
            name: "Oni Supreme",
            knownLevels: "L1 = 7, L3 = 33, L11 = 338, L12 = 396, L16 = 679, L17 = 762",
            maxLevel: null
        },


        // ===================== Events / Football =====================

        {
            name: "Scuff",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Fade",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Stitch",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Kickoff",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Dribble",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Tackle",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Corner",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Volley",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Header",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Finale",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Victory",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Iconic",
            knownLevels: "",
            maxLevel: null
        },


        // ===================== Events / Spooky =====================

        {
            name: "Creepy",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Haunted",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Ghastly",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Wicked",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Cursed",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Spectral",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Zombie",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Treats",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Spooky",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Revenant",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Lich",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Necromancer",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Banshee",
            knownLevels: "",
            maxLevel: null
        },


        // ===================== Events / Pumpkin =====================

        {
            name: "Nightfall",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Black Cat",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Raven",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Pumpkin",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Tombstone",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Graveyard",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Coven",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Cobweb",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Scarecrow",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Coffin",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Witch Fire",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Ghost Rider",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Headless Horseman",
            knownLevels: "",
            maxLevel: null
        },


        // ===================== Events / Witch =====================

        {
            name: "Broomstick",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Cauldron",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Hex Dust",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Nightbrew",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Crow",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Spellbound",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Moonhex",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Spell Book",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Covenmist",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Hagshadow",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Witchbane",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Eldritch",
            knownLevels: "",
            maxLevel: null
        },


        // ===================== Events / Thanksgiving =====================

        {
            name: "Harvest",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Cranberry",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Cornucopia",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Gravy",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Pilgrim",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Maple",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Harvest King",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Harvest Lord",
            knownLevels: "",
            maxLevel: null
        },


        // ===================== Events / Turkey =====================

        {
            name: "Gobbler",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Drumstick",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Wishbone",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Roasted",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Turkey",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Turkey Lord",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Eternal Feast",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Harvest Crown",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Thanksgiving",
            knownLevels: "",
            maxLevel: null
        },

        {
            name: "Gratitude",
            knownLevels: "",
            maxLevel: null
        },

    ];

    // ---- Do not edit below this line ---------------------------------------
    // Keeps only the runes that have costs entered, and warns about names
    // that are not a drop in runes.js.

    var known = {};
    (RS.RuneDatabase || []).forEach(function (realm) {
        realm.openingRunes.forEach(function (rune) {
            rune.drops.forEach(function (d) { known[d.name.toLowerCase()] = true; });
        });
    });

    RS.RuneLevels = data.filter(function (e) {
        if (RS.RuneDatabase && !known[e.name.toLowerCase()] && window.console) {
            console.warn("runeLevels.js: \"" + e.name + "\" is not a drop in runes.js");
        }
        return String(e.knownLevels || "").trim() !== "";
    });
})();
