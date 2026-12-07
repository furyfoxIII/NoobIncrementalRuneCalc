// Rune Simulator — furyfoxIII
(function () {

window.RS = window.RS || {};

RS.RuneDatabase = [

    {
        name: "Realm 1",
        openingRunes: [
            {
                name: "Basic",

                cost: {
                    currency: "Fire",
                    amount: "41.4"
                },

                drops: [
                    {
                        name: "Rookie",
                        baseChance: "1.25",
                        type: "Basic",
                        cap: "1.25"
                    },

                    {
                        name: "Learner",
                        baseChance: "6.67",
                        type: "Basic",
                        cap: "6.67"
                    },
                    
                    {
                        name: "Trained",
                        baseChance: "33.29",
                        type: "Basic",
                        cap: "10"
                    },
                    
                    {
                        name: "Skilled",
                        baseChance: "200",
                        type: "Basic",
                        cap: "10"
                    },
                    
                    {
                        name: "Expert",
                        baseChance: "50K",
                        type: "Basic",
                        cap: "10"
                    },
                    
                    {
                        name: "Master",
                        baseChance: "1M",
                        type: "Basic",
                        cap: "10"
                    },
                    
                    {
                        name: "Grandmaster",
                        baseChance: "40M",
                        type: "Basic",
                        cap: "10"
                    },
                    
                    {
                        name: "Celestial",
                        baseChance: "625B",
                        type: "Basic",
                        cap: "15.1"
                    },
                    
                    {
                        name: "Immortal",
                        baseChance: "500Sp",
                        type: "Basic",
                        cap: "468"
                    },
                    
                    {
                        name: "Shadow",
                        baseChance: "2.5Sx",
                        type: "Noobinial"
                    },
                    
                    {
                        name: "Phantom",
                        baseChance: "2.5Oc",
                        type: "Noobinial"
                    },
                    
                    {
                        name: "Atomic",
                        baseChance: "300QdDe",
                        type: "Noobinial"
                    },
                    
                    {
                        name: "Chronos Core",
                        baseChance: "3.5QnDe",
                        type: "Noobinial"
                    },
                ]

            },

            {
                name: "Super",

                cost: {
                    currency: "Cash",
                    amount: "20.7K"
                },

                drops: [
                    {
                        name: "Initiate",
                        baseChance: "1.11",
                        type: "Basic",
                        cap: "1.11"
                    },

                    {
                        name: "Adept",
                        baseChance: "13.3",
                        type: "Basic",
                        cap: "10"
                    },

                    {
                        name: "Veteran",
                        baseChance: "50",
                        type: "Basic",
                        cap: "10"
                    },

                    {
                        name: "Elite",
                        baseChance: "5K",
                        type: "Basic",
                        cap: "10"
                    },

                    {
                        name: "Champion",
                        baseChance: "200K",
                        type: "Basic",
                        cap: "10"
                    },

                    {
                        name: "Ascended",
                        baseChance: "2M",
                        type: "Basic",
                        cap: "10"
                    },

                    {
                        name: "Transcendent",
                        baseChance: "50M",
                        type: "Basic",
                        cap: "10"
                    },

                    {
                        name: "Universal",
                        baseChance: "20Qn",
                        type: "Basic",
                        cap: "85.1"
                    },

                    {
                        name: "Omnipotent",
                        baseChance: "12.5Oc",
                        type: "Basic",
                        cap: "645"
                    },

                    {
                        name: "Eclipse",
                        baseChance: "250Sx",
                        type: "Noobinial"
                    },

                    {
                        name: "Void",
                        baseChance: "2.5No",
                        type: "Noobinial"
                    },

                    {
                        name: "Primordial",
                        baseChance: "5UDe",
                        type: "Noobinial"
                    },

                    {
                        name: "Oblivion Sigil",
                        baseChance: "300QnDe",
                        type: "Noobinial"
                    },
                ]
            },

            {
                name: "Advanced",

                cost: {
                    currency: "Bread",
                    amount: "20.7"
                },

                drops: [
                    {
                        name: "Little",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },

                    {
                        name: "Lesser",
                        baseChance: "100K",
                        type: "Basic",
                        cap: "10"
                    },

                    {
                        name: "Standard",
                        baseChance: "1M",
                        type: "Basic",
                        cap: "10"
                    },

                    {
                        name: "Greater",
                        baseChance: "50M",
                        type: "Basic",
                        cap: "10"
                    },

                    {
                        name: "Superior",
                        baseChance: "200M",
                        type: "Basic",
                        cap: "10"
                    },

                    {
                        name: "Prime",
                        baseChance: "100B",
                        type: "Basic",
                        cap: "12.6"
                    },

                    {
                        name: "Apex",
                        baseChance: "1T",
                        type: "Basic",
                        cap: "15.8"
                    },

                    {
                        name: "Ethereal",
                        baseChance: "50T",
                        type: "Basic",
                        cap: "23.4"
                    },

                    {
                        name: "Divine",
                        baseChance: "200Qd",
                        type: "Basic",
                        cap: "53.7"
                    },

                    {
                        name: "Infinite",
                        baseChance: "17.5Oc",
                        type: "Basic",
                        cap: "667"
                    },

                    {
                        name: "Abyss",
                        baseChance: "25Sp",
                        type: "Noobinial"
                    },

                    {
                        name: "Enigma",
                        baseChance: "2.5De",
                        type: "Noobinial"
                    },

                    {
                        name: "Seraphim's Tear",
                        baseChance: "100TDe",
                        type: "Noobinial"
                    },

                    {
                        name: "Aetherion",
                        baseChance: "12.5SxDe",
                        type: "Noobinial"
                    },
                ]
            },

            {
                name: "Cosmic Prism",

                cost: {
                    currency: "Prism",
                    amount: "2.49"
                },

                drops: [
                    {
                        name: "Luscent",
                        baseChance: "2.5",
                        type: "Basic",
                        cap: "2.5"
                    },

                    {
                        name: "Chroma",
                        baseChance: "4",
                        type: "Basic",
                        cap: "4"
                    },

                    {
                        name: "Fractal",
                        baseChance: "20",
                        type: "Basic",
                        cap: "20"
                    },

                    {
                        name: "Refraction",
                        baseChance: "100",
                        type: "Basic",
                        cap: "100"
                    },

                    {
                        name: "Tessellation",
                        baseChance: "200",
                        type: "Basic",
                        cap: "200"
                    },

                    {
                        name: "Hyperlight",
                        baseChance: "333",
                        type: "Basic",
                        cap: "333"
                    },

                    {
                        name: "Prism God",
                        baseChance: "1K",
                        type: "Basic",
                        cap: "1K"
                    },

                    {
                        name: "Void Glass",
                        baseChance: "1M",
                        type: "Basic",
                        cap: "1M"
                    },

                    {
                        name: "Godshard",
                        baseChance: "100M",
                        type: "Noobinial"
                    },

                    {
                        name: "Ultimate Shard",
                        baseChance: "250B",
                        type: "Noobinial"
                    },
                ]
            },

            {
                name: "Hacker",

                cost: {
                    currency: "HackPoints",
                    amount: "352"
                },

                drops: [
                    {
                        name: "Script",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },
                    
                    {
                        name: "Protocol",
                        baseChance: "100Qd",
                        type: "Basic",
                        cap: "50.1"
                    },
                    
                    {
                        name: "Cypher",
                        baseChance: "10Sx",
                        type: "Basic",
                        cap: "158"
                    },
                    
                    {
                        name: "Expliot",
                        baseChance: "1000Sp",
                        type: "Basic",
                        cap: "501"
                    },
                    
                    {
                        name: "Kernel",
                        baseChance: "1No",
                        type: "Basic",
                        cap: "1K"
                    },
                    
                    {
                        name: "Root",
                        baseChance: "1De",
                        type: "Basic",
                        cap: "2K"
                    },
                    
                    {
                        name: "Backdoor",
                        baseChance: "1UDe",
                        type: "Basic",
                        cap: "3.98k"
                    },
                    
                    {
                        name: "Rootkit",
                        baseChance: "1Oc",
                        type: "Noobinial"
                    },
                    
                    {
                        name: "Masterkey",
                        baseChance: "20Oc",
                        type: "Noobinial"
                    },
                    
                    {
                        name: "Stuxnet",
                        baseChance: "52.4No",
                        type: "Noobinial"
                    },
                    
                    {
                        name: "Glitched",
                        baseChance: "50Vt",
                        type: "Basic",
                        cap: "2.95m"
                    },
                    
                    {
                        name: "Firewall",
                        baseChance: "20TVt",
                        type: "Basic",
                        cap: "21.4m"
                    },
                    
                    {
                        name: "Connor Hacked It",
                        baseChance: "75SxVt",
                        type: "Basic",
                        cap: "194m"
                    },
                    
                    {
                        name: "Anti-Cheat",
                        baseChance: "2OcVt",
                        type: "Basic"
                    },
                    
                    {
                        name: "Unstoppable Virus",
                        baseChance: "1DVt",
                        type: "Noobinial"
                    }
                ]
            },

            {
                name: "Pro Hacker",

                cost: {
                    currency: "HackPoints",
                    amount: "5.0e299"
                },

                drops: [
                    {
                        name: "Network",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },
                    
                    {
                        name: "Security",
                        baseChance: "1NoVt",
                        type: "Basic"
                    },
                    
                    {
                        name: "WLAN",
                        baseChance: "100QnTg",
                        type: "Basic"
                    },
                    
                    {
                        name: "Cryptography",
                        baseChance: "10Dqg",
                        type: "Basic"
                    },
                    
                    {
                        name: "Encryption",
                        baseChance: "1Noqg",
                        type: "Basic"
                    },
                    
                    {
                        name: "Decryption",
                        baseChance: "10QnQg",
                        type: "Basic"
                    },
                    
                    {
                        name: "Ceasar",
                        baseChance: "1.5SpQg",
                        type: "Basic"
                    },
                    
                    {
                        name: "Affine",
                        baseChance: "10SpQg",
                        type: "Basic"
                    },
                    
                    {
                        name: "Hill",
                        baseChance: "75SpQg",
                        type: "Basic"
                    },
                    
                    {
                        name: "Brute Force",
                        baseChance: "5QnTg",
                        type: "Noobinial"
                    },
                    
                    {
                        name: "DDOS Attack",
                        baseChance: "20QnTg",
                        type: "Noobinial"
                    },
                    
                    {
                        name: "SQL Injection",
                        baseChance: "100QnTg",
                        type: "Noobinial"
                    },
                    
                    {
                        name: "Unstoppable Hacker",
                        baseChance: "500QnTg",
                        type: "Noobinial"
                    }
                ]
            },

            {
                name: "Awakend",

                cost: {
                    currency: "Blaze",
                    amount: "8.3e214"
                },

                drops: [
                    {
                        name: "Potential",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },
                    
                    {
                        name: "Limitless",
                        baseChance: "1QdVt",
                        type: "Basic",
                        cap: "31.6m"
                    },
                    
                    {
                        name: "Incomparable",
                        baseChance: "1SpVt",
                        type: "Basic"
                    },
                    
                    {
                        name: "Unfathomable",
                        baseChance: "1000NoVt",
                        type: "Basic"
                    },
                    
                    {
                        name: "Unmatched",
                        baseChance: "1TTg",
                        type: "Basic"
                    },
                    
                    {
                        name: "Unbelievable",
                        baseChance: "1SxTg",
                        type: "Basic"
                    },
                    
                    {
                        name: "Untouchable",
                        baseChance: "1NoTg",
                        type: "Basic"
                    },
                    
                    {
                        name: "Unstoppable",
                        baseChance: "1Dqg",
                        type: "Basic"
                    },
                    
                    {
                        name: "Unrivaled",
                        baseChance: "1Qnqg",
                        type: "Basic"
                    },
                    
                    {
                        name: "Unconquerable",
                        baseChance: "500Spqg",
                        type: "Basic"
                    },
                    
                    {
                        name: "Unforgettable",
                        baseChance: "500Qg",
                        type: "Basic"
                    },
                    
                    {
                        name: "Otherworldly",
                        baseChance: "1UTg",
                        type: "Noobinial"
                    },
                    
                    {
                        name: "Cosmic Origin",
                        baseChance: "10QdTg",
                        type: "Noobinial"
                    }
                ]
            }
        ]
    },

    {
        name: "Realm 2",
        openingRunes: [
            {
                name: "Snowy",

                cost: {
                    currency: "Ice",
                    amount: "827.99K"
                },

                drops: [
                    {
                        name: "Snow",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },

                    {
                        name: "Frost",
                        baseChance: "1Qn",
                        type: "Basic",
                        cap: "63.1"
                    },

                    {
                        name: "Ice",
                        baseChance: "100Qn",
                        type: "Basic",
                        cap: "100"
                    },

                    {
                        name: "Hail",
                        baseChance: "2Sx",
                        type: "Basic",
                        cap: "135"
                    },

                    {
                        name: "Glacier",
                        baseChance: "100Sp",
                        type: "Basic",
                        cap: "398"
                    },

                    {
                        name: "Blizzard",
                        baseChance: "500DDe",
                        type: "Basic",
                        cap: "14.8k"
                    },

                    {
                        name: "Tundra",
                        baseChance: "2QdDe",
                        type: "Basic",
                        cap: "33.9k"
                    },

                    {
                        name: "Artic",
                        baseChance: "400OcDe",
                        type: "Basic",
                        cap: "912k"
                    },

                    {
                        name: "Permafrost",
                        baseChance: "190Vt",
                        type: "Basic",
                        cap: "3.37m"
                    },

                    {
                        name: "Whiteout",
                        baseChance: "500SxDe",
                        type: "Noobinial"
                    },

                    {
                        name: "Icebound",
                        baseChance: "500SpDe",
                        type: "Noobinial"
                    },

                    {
                        name: "Everfrost",
                        baseChance: "150OcDe",
                        type: "Noobinial"
                    },
                ]
            },

            {
                name: "Deepcore",

                cost: {
                    currency: "Gem",
                    amount: "20.7K"
                },

                drops: [
                    {
                        name: "Dust",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },

                    {
                        name: "Pebble",
                        baseChance: "10Sx",
                        type: "Basic",
                        cap: "158"
                    },

                    {
                        name: "Hollow",
                        baseChance: "20Sx",
                        type: "Basic",
                        cap: "170"
                    },

                    {
                        name: "Echo",
                        baseChance: "10Sp",
                        type: "Basic",
                        cap: "316"
                    },

                    {
                        name: "Stalagmite",
                        baseChance: "200Sp",
                        type: "Basic",
                        cap: "427"
                    },

                    {
                        name: "Cavern",
                        baseChance: "50Oc",
                        type: "Basic",
                        cap: "741"
                    },

                    {
                        name: "Crystalborn",
                        baseChance: "10No",
                        type: "Basic",
                        cap: "1.26K"
                    },

                    {
                        name: "Earthshaker",
                        baseChance: "10De",
                        type: "Basic",
                        cap: "2.5K"
                    },

                    {
                        name: "Golemheart",
                        baseChance: "100UDe",
                        type: "Basic",
                        cap: "6.31k"
                    },

                    {
                        name: "Stone Titan",
                        baseChance: "1.5No",
                        type: "Noobinial"
                    },

                    {
                        name: "Cave Guardian",
                        baseChance: "3De",
                        type: "Noobinial"
                    },

                    {
                        name: "Deep Spirit",
                        baseChance: "200De",
                        type: "Noobinial"
                    },
                ]
            },

            {
                name: "Shard",

                cost: {
                    currency: "Gem",
                    amount: "249T"
                },

                drops: [
                    {
                        name: "Air Shard",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },

                    {
                        name: "Water Shard",
                        baseChance: "1.5QdVt",
                        type: "Basic",
                        cap: "32.9m"
                    },

                    {
                        name: "Earth Shard",
                        baseChance: "400QnVt",
                        type: "Basic",
                        cap: "115m"
                    },

                    {
                        name: "Fire Shard",
                        baseChance: "75SpVt",
                        type: "Basic"
                    },

                    {
                        name: "Ice Shard",
                        baseChance: "12NoVt",
                        type: "Basic"
                    },

                    {
                        name: "Poison Shard",
                        baseChance: "125UTg",
                        type: "Basic"
                    },

                    {
                        name: "Metal Shard",
                        baseChance: "150TTg",
                        type: "Basic"
                    },

                    {
                        name: "Light Shard",
                        baseChance: "32.5QdTg",
                        type: "Basic"
                    },

                    {
                        name: "Shadow Shard",
                        baseChance: "4QnTg",
                        type: "Basic"
                    },

                    {
                        name: "Galactic Shard",
                        baseChance: "2.5QdVt",
                        type: "Noobinial"
                    },

                    {
                        name: "Elemental Shard",
                        baseChance: "40QdVt",
                        type: "Noobinial"
                    },

                    {
                        name: "Dragon Shard",
                        baseChance: "600QdVt",
                        type: "Noobinial"
                    },
                ]
            },

            {
                name: "Winter",

                cost: {
                    currency: "Ice",
                    amount: "1.0e145"
                },

                drops: [
                    {
                        name: "Icey",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },

                    {
                        name: "Snowflake",
                        baseChance: "10OcVt",
                        type: "Basic"
                    },

                    {
                        name: "Cold",
                        baseChance: "10DTg",
                        type: "Basic"
                    },

                    {
                        name: "Freezing",
                        baseChance: "100SxTg",
                        type: "Basic"
                    },

                    {
                        name: "Frozen",
                        baseChance: "1Uqg",
                        type: "Basic"
                    },

                    {
                        name: "The North",
                        baseChance: "10Qnqg",
                        type: "Basic"
                    },

                    {
                        name: "Snowman",
                        baseChance: "100Noqg",
                        type: "Basic"
                    },

                    {
                        name: "Ice Age",
                        baseChance: "1QdQg",
                        type: "Basic"
                    },

                    {
                        name: "Frozen Water",
                        baseChance: "100OcQg",
                        type: "Basic"
                    },

                    {
                        name: "Winter Wonder",
                        baseChance: "3Qdsg",
                        type: "Basic"
                    },

                    {
                        name: "Frostwave",
                        baseChance: "2qg",
                        type: "Noobinial"
                    }
                ]
            },

            {
                name: "Lumber Jack",

                cost: {
                    currency: "Wood",
                    amount: "5e117"
                },

                drops: [
                    {
                        name: "Tree",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },

                    {
                        name: "Sap",
                        baseChance: "20OcVt",
                        type: "Basic"
                    },

                    {
                        name: "Log",
                        baseChance: "35TTg",
                        type: "Basic"
                    },

                    {
                        name: "Timber",
                        baseChance: "60OcTg",
                        type: "Basic"
                    },

                    {
                        name: "Stick",
                        baseChance: "100Tqg",
                        type: "Basic"
                    },

                    {
                        name: "Hard Wood",
                        baseChance: "150Ocqg",
                        type: "Basic"
                    },

                    {
                        name: "Forest",
                        baseChance: "225TQg",
                        type: "Basic"
                    },

                    {
                        name: "Woodland",
                        baseChance: "300OcQg",
                        type: "Basic"
                    },

                    {
                        name: "Stump",
                        baseChance: "17.5Qdsg",
                        type: "Basic"
                    },

                    {
                        name: "Deepwood",
                        baseChance: "200Qdsg",
                        type: "Basic"
                    },

                    {
                        name: "Legends of the Woods",
                        baseChance: "10qg",
                        type: "Noobinial"
                    }
                ]
            }
        ]
    },

    {
        name: "Realm 3",

        openingRunes: [

            {
                name: "Dunes",

                cost: {
                    currency: "Bones",
                    amount: "82.8K"
                },


                drops: [

                    {
                        name: "Marrow",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },

                    {
                        name: "Femur",
                        baseChance: "333K",
                        type: "Basic",
                        cap: "10"
                    },

                    {
                        name: "Skull",
                        baseChance: "1B",
                        type: "Basic",
                        cap: "10"
                    },

                    {
                        name: "Dune",
                        baseChance: "375B",
                        type: "Basic",
                        cap: "14.4"
                    },

                    {
                        name: "Oasis",
                        baseChance: "43.5Qd",
                        type: "Basic",
                        cap: "46.1"
                    },

                    {
                        name: "Mirage",
                        baseChance: "250Qn",
                        type: "Basic",
                        cap: "110"
                    },

                    {
                        name: "Sunspire",
                        baseChance: "4.29Sp",
                        type: "Basic",
                        cap: "291"
                    },

                    {
                        name: "Eternal Sand",
                        baseChance: "5.08Oc",
                        type: "Basic",
                        cap: "590"
                    },

                    {
                        name: "Sphinx",
                        baseChance: "30DDe",
                        type: "Noobinial"
                    },

                    {
                        name: "Anubis",
                        baseChance: "75NoDe",
                        type: "Noobinial"
                    },

                    {
                        name: "Ancient Fragment",
                        baseChance: "35Vt",
                        type: "Noobinial"
                    }

                ]

            },

            {
                name: "Sunfire",

                cost: {
                    currency: "Sand",
                    amount: "82.8"
                },

                drops: [
                    {
                        name: "Ashen",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },
                    
                    {
                        name: "Parched",
                        baseChance: "43.5M",
                        type: "Basic",
                        cap: "10"
                    },
                    
                    {
                        name: "Cactus",
                        baseChance: "6.9B",
                        type: "Basic",
                        cap: "10"
                    },
                    
                    {
                        name: "Scorch",
                        baseChance: "3.65T",
                        type: "Basic",
                        cap: "18"
                    },
                    
                    {
                        name: "Spark",
                        baseChance: "44.6Sx",
                        type: "Basic",
                        cap: "184"
                    },
                    
                    {
                        name: "Flare",
                        baseChance: "4.34Oc",
                        type: "Basic",
                        cap: "581"
                    },
                    
                    {
                        name: "Desert Jewel",
                        baseChance: "7.52UDe",
                        type: "Basic",
                        cap: "4.87k"
                    },
                    
                    {
                        name: "Solar Titan",
                        baseChance: "2.67QdDe",
                        type: "Basic",
                        cap: "34.9k"
                    },
                    
                    {
                        name: "Immortal Sun",
                        baseChance: "3.94SpDe",
                        type: "Basic",
                        cap: "288k"
                    },
                    
                    {
                        name: "Pharaoh",
                        baseChance: "200NoDe",
                        type: "Noobinial",
                    },
                    
                    {
                        name: "Horus",
                        baseChance: "1.5Vt",
                        type: "Noobinial",
                    },
                    
                    {
                        name: "Secrets of Egypt",
                        baseChance: "300Vt",
                        type: "Noobinial",
                    },
                ]
            },

            {
                name: "Sunstorm Prism",
                
                cost: {
                    currency: "Prism",
                    amount: "4.13"
                },

                drops: [
                    {
                        name: "Cinderfall",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },

                    {
                        name: "Shadowflare",
                        baseChance: "1.5B",
                        type: "Basic",
                        cap: "10"
                    },

                    {
                        name: "Dawnshard",
                        baseChance: "75B",
                        type: "Basic",
                        cap: "12.2"
                    },

                    {
                        name: "Lumina",
                        baseChance: "1.5T",
                        type: "Basic",
                        cap: "16.5"
                    },

                    {
                        name: "Pyrestone",
                        baseChance: "22.5T",
                        type: "Basic",
                        cap: "21.6"
                    },

                    {
                        name: "Helios",
                        baseChance: "500T",
                        type: "Basic",
                        cap: "29.5"
                    },

                    {
                        name: "Starforge",
                        baseChance: "20Qd",
                        type: "Basic",
                        cap: "42.7"
                    },

                    {
                        name: "Celestia",
                        baseChance: "1.5Qn",
                        type: "Basic",
                        cap: "65.7"
                    },

                    {
                        name: "Eternis",
                        baseChance: "75T",
                        type: "Noobinial",
                    },

                    {
                        name: "Omnira",
                        baseChance: "1.25Qd",
                        type: "Noobinial",
                    },
                ]
            },

            {
                name: "Mini Noobinial",
                
                cost: {
                    currency: "Sand",
                    amount: "827.99Vt"
                },

                drops: [
                    {
                        name: "Mini Noob",
                        baseChance: "1.01",
                        type: "Noobinial"
                    },

                    {
                        name: "Noob",
                        baseChance: "2M",
                        type: "Noobinial"
                    },

                    {
                        name: "Big Noob",
                        baseChance: "25Sp",
                        type: "Noobinial"
                    },

                    {
                        name: "Huge Noob",
                        baseChance: "350QnDe",
                        type: "Noobinial"
                    },

                    {
                        name: "Giant Noob",
                        baseChance: "75QdVt",
                        type: "Noobinial"
                    },

                    {
                        name: "Colossal Noob",
                        baseChance: "400NoVt",
                        type: "Noobinial"
                    },

                    {
                        name: "Biggest Noob of all time",
                        baseChance: "2.5Tg",
                        type: "Noobinial"
                    },

                    {
                        name: "The Ultimate Noob",
                        baseChance: "1QdTg",
                        type: "Noobinial"
                    },

                    {
                        name: "The Worst",
                        baseChance: "150OcTg",
                        type: "Noobinial"
                    }
                ]
            }

        ]

    },

    {
        name: "Realm 4",

        openingRunes: [

            {
                name: "Starlight",

                cost: {
                    currency: "Moon",
                    amount: "82.8"
                },


                drops: [
                    {
                        name: "Moonlight",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },

                    {
                        name: "Sunlight",
                        baseChance: "500DDe",
                        type: "Basic",
                        cap: "3.71k"
                    },

                    {
                        name: "Invasion",
                        baseChance: "80DDe",
                        type: "Basic",
                        cap: "12.3k"
                    },

                    {
                        name: "Alien",
                        baseChance: "225QdDe",
                        type: "Basic",
                        cap: "54.4k"
                    },

                    {
                        name: "Universe",
                        baseChance: "925SpDe",
                        type: "Basic",
                        cap: "497k"
                    },

                    {
                        name: "Gravity",
                        baseChance: "15UVt",
                        type: "Basic",
                        cap: "5.22m"
                    },

                    {
                        name: "Dimensional",
                        baseChance: "1QnVt",
                        type: "Basic",
                        cap: "62.09m"
                    },

                    {
                        name: "Meteor",
                        baseChance: "75UTg",
                        type: "Basic"
                    },

                    {
                        name: "Nebula",
                        baseChance: "2DTg",
                        type: "Basic"
                    },

                    {
                        name: "Supernova",
                        baseChance: "125DVt",
                        type: "Noobinial"
                    },

                    {
                        name: "Galactic Chaos",
                        baseChance: "1.25TVt",
                        type: "Noobinial"
                    },

                    {
                        name: "Chaotic Destruction",
                        baseChance: "3Qnvt",
                        type: "Noobinial"
                    }
                ]

            },

            {
                name: "Cosma",

                cost: {
                    currency: "Knowledge",
                    amount: "4.13M"
                },


                drops: [
                    {
                        name: "Asteroid",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },

                    {
                        name: "Comet",
                        baseChance: "150UDe",
                        type: "Basic",
                        cap: "6.57k"
                    },
                    
                    {
                        name: "Satellite",
                        baseChance: "3QdDe",
                        type: "Basic",
                        cap: "35.29k"
                    },
                    
                    {
                        name: "Orbit",
                        baseChance: "700SxDe",
                        type: "Basic",
                        cap: "242k"
                    },
                    
                    {
                        name: "Cluster",
                        baseChance: "17.5NoDe",
                        type: "Basic",
                        cap: "1.33m"
                    },
                    
                    {
                        name: "Quasar",
                        baseChance: "525QdVt",
                        type: "Basic",
                        cap: "59.2m"
                    },
                    
                    {
                        name: "Pulsar",
                        baseChance: "250DTg",
                        type: "Basic"
                    },
                    
                    {
                        name: "Black Hole",
                        baseChance: "10TTg",
                        type: "Basic"
                    },
                    
                    {
                        name: "Magnetar",
                        baseChance: "3.75TVt",
                        type: "Noobinial"
                    },
                    
                    {
                        name: "Event Horizon",
                        baseChance: "25TVt",
                        type: "Noobinial"
                    },
                    
                    {
                        name: "Elemental Creation",
                        baseChance: "35QnVt",
                        type: "Noobinial"
                    }
                ]

            },

            {
                name: "Light",

                cost: {
                    currency: "Yang",
                    amount: "25Qd"
                },


                drops: [
                    {
                        name: "White",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },

                    {
                        name: "Divine Light",
                        baseChance: "15NoDe",
                        type: "Basic",
                        cap: "1.31m"
                    },

                    {
                        name: "Daylight",
                        baseChance: "1TVt",
                        type: "Basic",
                        cap: "15.8m"
                    },

                    {
                        name: "Elemental Of Light",
                        baseChance: "1SpVt",
                        type: "Basic"
                    },

                    {
                        name: "Protected",
                        baseChance: "1UTg",
                        type: "Basic"
                    },

                    {
                        name: "Creation",
                        baseChance: "1QnTg",
                        type: "Basic"
                    },

                    {
                        name: "Angelic Goodness",
                        baseChance: "200OcTg",
                        type: "Basic"
                    },

                    {
                        name: "Absolute Divinity",
                        baseChance: "12.5SxVt",
                        type: "Noobinial"
                    },

                    {
                        name: "Light Genesis",
                        baseChance: "92.5SxVt",
                        type: "Noobinial"
                    },

                    {
                        name: "Ultimate Light",
                        baseChance: "200SpVt",
                        type: "Noobinial"
                    }
                ]

            },

            {
                name: "Dark",

                cost: {
                    currency: "Yin",
                    amount: "25Qd"
                },


                drops: [
                    {
                        name: "Black",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },

                    {
                        name: "Infinite Darkness",
                        baseChance: "1Vt",
                        type: "Basic",
                        cap: "2m"
                    },

                    {
                        name: "Midnight",
                        baseChance: "1TVt",
                        type: "Basic",
                        cap: "15.8m"
                    },

                    {
                        name: "Dark Elemental",
                        baseChance: "1SpVt",
                        type: "Basic"
                    },

                    {
                        name: "Doomed",
                        baseChance: "1UTg",
                        type: "Basic"
                    },

                    {
                        name: "Destruction",
                        baseChance: "1QnTg",
                        type: "Basic"
                    },

                    {
                        name: "Demonic Evil",
                        baseChance: "200OcTg",
                        type: "Basic"
                    },

                    {
                        name: "Absolute Darkness",
                        baseChance: "250SxVt",
                        type: "Noobinial"
                    },

                    {
                        name: "Dark Genesis",
                        baseChance: "5SpVt",
                        type: "Noobinial"
                    },

                    {
                        name: "Ultimate Darkness",
                        baseChance: "1.25OcVt",
                        type: "Noobinial"
                    }
                ]

            }
        ]
    },

    {
        name: "Realm 5",
        openingRunes: [

            {
                name: "Underwater",
                cost: {
                    currency: "Bubbles",
                    amount: "82.8"
                },

                drops: [
                    {
                        name: "Water",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },
                    
                    {
                        name: "Bubbles",
                        baseChance: "10B",
                        type: "Basic",
                        cap: "10"
                    },
                    
                    {
                        name: "Pond",
                        baseChance: "10Qd",
                        type: "Basic",
                        cap: "39.79"
                    },
                    
                    {
                        name: "Lake",
                        baseChance: "10Sx",
                        type: "Basic",
                        cap: "158"
                    },
                    
                    {
                        name: "River",
                        baseChance: "1No",
                        type: "Basic",
                        cap: "1k"
                    },
                    
                    {
                        name: "Pool",
                        baseChance: "10DDe",
                        type: "Basic",
                        cap: "10k"
                    },
                    
                    {
                        name: "Sea",
                        baseChance: "10SxDe",
                        type: "Basic",
                        cap: "158k"
                    },
                    
                    {
                        name: "Ocean",
                        baseChance: "100NoDe",
                        type: "Basic",
                        cap: "1.58m"
                    },
                    
                    {
                        name: "Deep Sea",
                        baseChance: "10UVt",
                        type: "Basic",
                        cap: "5.01m"
                    },
                    
                    {
                        name: "Tidal Wave",
                        baseChance: "3.33OcVt",
                        type: "Noobinial"
                    },
                    
                    {
                        name: "Tsunami",
                        baseChance: "3.33NoVt",
                        type: "Noobinial"
                    },
                    
                    {
                        name: "Infinite Flood",
                        baseChance: "200NoVt",
                        type: "Noobinial"
                    }
                ]
            },

            {
                name: "Altantis",
                cost: {
                    currency: "Water",
                    amount: "800Sx"
                },

                drops: [
                    {
                        name: "Underwater",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },

                    {
                        name: "Ancient City",
                        baseChance: "10Qd",
                        type: "Basic",
                        cap: "39.79"
                    },

                    {
                        name: "Mermaid",
                        baseChance: "10Sx",
                        type: "Basic",
                        cap: "158"
                    },

                    {
                        name: "Sea Monument",
                        baseChance: "1No",
                        type: "Basic",
                        cap: "1k"
                    },

                    {
                        name: "Fish",
                        baseChance: "10DDe",
                        type: "Basic",
                        cap: "10k"
                    },

                    {
                        name: "Coral",
                        baseChance: "10SxDe",
                        type: "Basic",
                        cap: "158k"
                    },

                    {
                        name: "Sea Shell",
                        baseChance: "100NoDe",
                        type: "Basic",
                        cap: "1.58m"
                    },

                    {
                        name: "Pearl",
                        baseChance: "1TVt",
                        type: "Basic",
                        cap: "15.8m"
                    },

                    {
                        name: "Natural Disaster",
                        baseChance: "10SxVt",
                        type: "Basic",
                        cap: "158m"
                    },

                    {
                        name: "Secrets of Atlantis",
                        baseChance: "222OcVt",
                        type: "Noobinial"
                    },

                    {
                        name: "Poseidon",
                        baseChance: "88NoVt",
                        type: "Noobinial"
                    },

                    {
                        name: "Lord of Atlantis",
                        baseChance: "1.11Tg",
                        type: "Noobinial"
                    }
                ]
            },

            {
                name: "Aquatic Prism",
                cost: {
                    currency: "Prism",
                    amount: "6.63"
                },

                drops: [
                    {
                        name: "Water Molecule",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },

                    {
                        name: "Aqua",
                        baseChance: "350Oc",
                        type: "Basic",
                        cap: "900"
                    },
                    
                    {
                        name: "Atlantic",
                        baseChance: "3.25No",
                        type: "Basic",
                        cap: "1.12k"
                    },
                    
                    {
                        name: "Take a Shower",
                        baseChance: "35No",
                        type: "Basic",
                        cap: ""
                    },
                    
                    {
                        name: "Low Tide",
                        baseChance: "444No",
                        type: "Basic",
                        cap: ""
                    },
                    
                    {
                        name: "Underwater Crystal",
                        baseChance: "5De",
                        type: "Basic",
                        cap: ""
                    },
                    
                    {
                        name: "Oceanic Wonder",
                        baseChance: "35De",
                        type: "Basic",
                        cap: ""
                    },
                    
                    {
                        name: "Submerged",
                        baseChance: "500De",
                        type: "Basic",
                        cap: ""
                    },
                    
                    {
                        name: "Water Elemental",
                        baseChance: "1.25TDe",
                        type: "Basic",
                        cap: ""
                    },
                    
                    {
                        name: "Whirlpool",
                        baseChance: "2Sx",
                        type: "Noobinial"
                    },
                    
                    {
                        name: "Prismatic Water",
                        baseChance: "10Sx",
                        type: "Noobinial"
                    },
                    
                    {
                        name: "Prismatic Ocean",
                        baseChance: "40Sx",
                        type: "Noobinial"
                    }
                ]
            },

            {
                name: "Mini Non Noobinial",
                cost: {
                    currency: "Coral",
                    amount: "207"
                },

                drops: [
                    {
                        name: "Pro",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },
                    
                    {
                        name: "Very Pro",
                        baseChance: "200OcDe",
                        type: "Basic",
                        cap: "851k"
                    },
                    
                    {
                        name: "Insanely Pro",
                        baseChance: "200OcVt",
                        type: "Basic",
                        cap: ""
                    },
                    
                    {
                        name: "Dedicated Pro",
                        baseChance: "200OcTg",
                        type: "Basic",
                        cap: ""
                    },
                    
                    {
                        name: "Awakened Pro",
                        baseChance: "50Ocqg",
                        type: "Basic",
                        cap: ""
                    },
                    
                    {
                        name: "One of the Best",
                        baseChance: "200Qg",
                        type: "Basic",
                        cap: ""
                    },
                    
                    {
                        name: "The Best",
                        baseChance: "4UQg",
                        type: "Basic",
                        cap: ""
                    },
                    
                    {
                        name: "Infinite Skill",
                        baseChance: "690SxQg",
                        type: "Basic",
                        cap: ""
                    },
                    
                    {
                        name: "The Absolute Best",
                        baseChance: "200Tsg",
                        type: "Basic",
                        cap: ""
                    }
                ]
            }
        ]
    },

    {
        name: "Realm 6",
        openingRunes: [
            {
                name: "Ares",

                cost: {
                    currency: "Glory",
                    amount: "501T"
                },

                drops: [
                    {
                        name: "Warrior",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },

                    {
                        name: "Clash",
                        baseChance: "1QdVt",
                        type: "Basic",
                        cap: "31.6m"
                    },

                    {
                        name: "Bloodshed",
                        baseChance: "10DTg",
                        type: "Basic"
                    },

                    {
                        name: "Rage",
                        baseChance: "100qg",
                        type: "Basic"
                    },

                    {
                        name: "Valor",
                        baseChance: "1Noqg",
                        type: "Basic"
                    },

                    {
                        name: "Carnage",
                        baseChance: "10Qg",
                        type: "Basic"
                    },

                    {
                        name: "Dominion",
                        baseChance: "1UQg",
                        type: "Basic"
                    },

                    {
                        name: "Conquest",
                        baseChance: "100UQg",
                        type: "Basic"
                    },

                    {
                        name: "War Eternal",
                        baseChance: "10DQg",
                        type: "Basic"
                    },

                    {
                        name: "War Immortal",
                        baseChance: "2.5DTg",
                        type: "Noobinial"
                    },

                    {
                        name: "Wrath Eternal",
                        baseChance: "15DTg",
                        type: "Noobinial"
                    },

                    {
                        name: "Wrath Immortal",
                        baseChance: "10TTg",
                        type: "Noobinial"
                    }
                ]
            },

            {
                name: "Apollo",

                cost: {
                    currency: "Radiance",
                    amount: "501Sx"
                },

                drops: [
                    {
                        name: "Whisper",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },

                    {
                        name: "Glow",
                        baseChance: "20QdVt",
                        type: "Basic",
                        cap: "42.7m"
                    },

                    {
                        name: "Lyric",
                        baseChance: "300DTg",
                        type: "Basic"
                    },

                    {
                        name: "Pulse",
                        baseChance: "4Uqg",
                        type: "Basic"
                    },

                    {
                        name: "Harmony",
                        baseChance: "50Noqg",
                        type: "Basic"
                    },

                    {
                        name: "Shine",
                        baseChance: "100Qg",
                        type: "Basic"
                    },

                    {
                        name: "Oracle",
                        baseChance: "2DQg",
                        type: "Basic"
                    },

                    {
                        name: "Divinity",
                        baseChance: "50DQg",
                        type: "Basic"
                    },

                    {
                        name: "Solar Crown",
                        baseChance: "1TQg",
                        type: "Basic"
                    },

                    {
                        name: "Beyond The Stars",
                        baseChance: "9.75DTg",
                        type: "Noobinial"
                    },

                    {
                        name: "Beyond The Galaxy",
                        baseChance: "35DTg",
                        type: "Noobinial"
                    },

                    {
                        name: "Beyond The Multiverse",
                        baseChance: "35TTg",
                        type: "Noobinial"
                    }
                ]
            },

            {
                name: "Zeus",

                cost: {
                    currency: "Thunder",
                    amount: "6.1e249"
                },

                drops: [
                    {
                        name: "Bolt",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },

                    {
                        name: "Cloud",
                        baseChance: "10SpVt",
                        type: "Basic"
                    },

                    {
                        name: "Storm",
                        baseChance: "20DTg",
                        type: "Basic"
                    },

                    {
                        name: "Thunder",
                        baseChance: "30SpTg",
                        type: "Basic"
                    },

                    {
                        name: "Charge",
                        baseChance: "50Dqg",
                        type: "Basic"
                    },

                    {
                        name: "Strike",
                        baseChance: "75Spqg",
                        type: "Basic"
                    },

                    {
                        name: "Tempest",
                        baseChance: "50TQg",
                        type: "Basic"
                    },

                    {
                        name: "Skyking",
                        baseChance: "1QdQg",
                        type: "Basic"
                    },

                    {
                        name: "Olympian",
                        baseChance: "20QdQg",
                        type: "Basic"
                    },

                    {
                        name: "Thunder Lord",
                        baseChance: "3.5TTg",
                        type: "Noobinial"
                    },

                    {
                        name: "Eternal Thunder",
                        baseChance: "150TTg",
                        type: "Noobinial"
                    },

                    {
                        name: "Godlike Lightning",
                        baseChance: "100QdTg",
                        type: "Noobinial"
                    }
                ]
            },

            {
                name: "Colloseum",

                cost: {
                    currency: "Glory",
                    amount: "1e590"
                },

                drops: [
                    {
                        name: "Strength",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },

                    {
                        name: "Health",
                        baseChance: "10QdTg",
                        type: "Basic"
                    },

                    {
                        name: "Mobility",
                        baseChance: "15Dqg",
                        type: "Basic"
                    },

                    {
                        name: "Defence",
                        baseChance: "22.5Qg",
                        type: "Basic"
                    },

                    {
                        name: "Combat",
                        baseChance: "35OcQg",
                        type: "Basic"
                    },

                    {
                        name: "Battle",
                        baseChance: "2.75NoQg",
                        type: "Basic"
                    },

                    {
                        name: "Showdown",
                        baseChance: "200NoQg",
                        type: "Basic"
                    },

                    {
                        name: "Powerful Chakra",
                        baseChance: "7.5SxTg",
                        type: "Noobinial"
                    },

                    {
                        name: "Powerful Aura",
                        baseChance: "50SxTg",
                        type: "Noobinial"
                    },

                    {
                        name: "Powerful Duelist",
                        baseChance: "350SxTg",
                        type: "Noobinial"
                    },

                    {
                        name: "Powerful Champion",
                        baseChance: "2SpTg",
                        type: "Noobinial"
                    }
                ]
            }
        ]
    },

    {
        name: "Realm 7",
        openingRunes: [
            {
                name: "Sakura",

                cost: {
                    currency: "SakuraPetals",
                    amount: "1T"
                },

                drops: [
                    {
                        name: "Bud",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },

                    {
                        name: "Blossom",
                        baseChance: "1SpVt",
                        type: "Basic"
                    },

                    {
                        name: "Petal",
                        baseChance: "1UTg",
                        type: "Basic"
                    },

                    {
                        name: "Bloom",
                        baseChance: "1QnTg",
                        type: "Basic"
                    },

                    {
                        name: "Hanami",
                        baseChance: "1NoTg",
                        type: "Basic"
                    },

                    {
                        name: "Spring Breeze",
                        baseChance: "1Tqg",
                        type: "Basic"
                    },

                    {
                        name: "Cherry Spirit",
                        baseChance: "1Spqg",
                        type: "Basic"
                    },

                    {
                        name: "Eternal Sakura",
                        baseChance: "1UQg",
                        type: "Basic"
                    },

                    {
                        name: "Cherry Blossom",
                        baseChance: "1QnQg",
                        type: "Basic"
                    },

                    {
                        name: "Divine Petals",
                        baseChance: "25sg",
                        type: "Basic"
                    },

                    {
                        name: "Untouchable Sakura",
                        baseChance: "10OcTg",
                        type: "Noobinial"
                    }
                ]
            },

            {
                name: "Torii",

                cost: {
                    currency: "ToriiSeals",
                    amount: "5T"
                },

                drops: [
                    {
                        name: "Gate",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },

                    {
                        name: "Shrine",
                        baseChance: "10SpVt",
                        type: "Basic"
                    },

                    {
                        name: "Lantern",
                        baseChance: "15UTg",
                        type: "Basic"
                    },

                    {
                        name: "Offering",
                        baseChance: "22.5QnTg",
                        type: "Basic"
                    },

                    {
                        name: "Sacred Rope",
                        baseChance: "35NoTg",
                        type: "Basic"
                    },

                    {
                        name: "Kami",
                        baseChance: "52.5Tqg",
                        type: "Basic"
                    },

                    {
                        name: "Divine Gate",
                        baseChance: "75Spqg",
                        type: "Basic"
                    },

                    {
                        name: "Torii Lord",
                        baseChance: "120UQg",
                        type: "Basic"
                    },

                    {
                        name: "Destiny",
                        baseChance: "175QnQg",
                        type: "Basic"
                    },

                    {
                        name: "The True Path",
                        baseChance: "250sg",
                        type: "Basic"
                    },

                    {
                        name: "Divine Gates",
                        baseChance: "75OcTg",
                        type: "Noobinial"
                    }
                ]
            },

            {
                name: "Bushido",

                cost: {
                    currency: "DojoScrolls",
                    amount: "50Qd"
                },

                drops: [
                    {
                        name: "Honor",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },

                    {
                        name: "Discipline",
                        baseChance: "1OcVt",
                        type: "Basic"
                    },

                    {
                        name: "Courage",
                        baseChance: "4TTg",
                        type: "Basic"
                    },

                    {
                        name: "Loyalty",
                        baseChance: "15OcTg",
                        type: "Basic"
                    },

                    {
                        name: "Katana",
                        baseChance: "55Tqg",
                        type: "Basic"
                    },

                    {
                        name: "Ronin",
                        baseChance: "200Ocqg",
                        type: "Basic"
                    },

                    {
                        name: "Shogun",
                        baseChance: "750TQg",
                        type: "Basic"
                    },

                    {
                        name: "Way of the Warrior",
                        baseChance: "2.75OcQg",
                        type: "Basic"
                    },

                    {
                        name: "Fight Strategy",
                        baseChance: "125Usg",
                        type: "Basic"
                    },

                    {
                        name: "Eternal Style",
                        baseChance: "1Dsg",
                        type: "Basic"
                    },

                    {
                        name: "Ultimate Weapons",
                        baseChance: "625OcTg",
                        type: "Noobinial"
                    }
                ]
            },

            {
                name: "Oni",

                cost: {
                    currency: "SpiritOrbs",
                    amount: "500Qn"
                },

                drops: [
                    {
                        name: "Horn",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },

                    {
                        name: "Club",
                        baseChance: "2OcVt",
                        type: "Basic"
                    },

                    {
                        name: "Mask",
                        baseChance: "10TTg",
                        type: "Basic"
                    },

                    {
                        name: "Fury",
                        baseChance: "50OcTg",
                        type: "Basic"
                    },

                    {
                        name: "Demon",
                        baseChance: "250Tqg",
                        type: "Basic"
                    },

                    {
                        name: "Inferno",
                        baseChance: "1.25Noqg",
                        type: "Basic"
                    },

                    {
                        name: "Oni Lord",
                        baseChance: "6QdQg",
                        type: "Basic"
                    },

                    {
                        name: "Oni King",
                        baseChance: "30NoQg",
                        type: "Basic"
                    },

                    {
                        name: "Oni of Darkness",
                        baseChance: "10Dsg",
                        type: "Basic"
                    },

                    {
                        name: "Oni of Doom",
                        baseChance: "50Dsg",
                        type: "Basic"
                    },

                    {
                        name: "Oni Supreme",
                        baseChance: "5NoTg",
                        type: "Noobinial"
                    }
                ]
            }
        ]
    },

    {
        name: "Events",
        clones: false, // event runes have no clone mechanic
        openingRunes: [
            {
                name: "Football",
                cost: {
                    currency: "Goal",
                    amount: "99.4B",
                },

                drops: [
                    {
                        name: "Scuff",
                        baseChance: "1.12",
                        type: "Basic",
                        cap: "1.12"
                    },

                    {
                        name: "Fade",
                        baseChance: "10",
                        type: "Basic",
                        cap: "10"
                    },

                    {
                        name: "Stitch",
                        baseChance: "1K",
                        type: "Basic",
                        cap: "10"
                    },

                    {
                        name: "Kickoff",
                        baseChance: "100K",
                        type: "Basic",
                        cap: "10"
                    },

                    {
                        name: "Dribble",
                        baseChance: "10M",
                        type: "Basic",
                        cap: "10"
                    },

                    {
                        name: "Tackle",
                        baseChance: "1T",
                        type: "Basic",
                        cap: "15.8"
                    },

                    {
                        name: "Corner",
                        baseChance: "100Qd",
                        type: "Basic",
                        cap: "50.1"
                    },

                    {
                        name: "Volley",
                        baseChance: "10Sx",
                        type: "Basic"
                    },

                    {
                        name: "Header",
                        baseChance: "100No",
                        type: "Basic"
                    },

                    {
                        name: "Finale",
                        baseChance: "1Sx",
                        type: "Noobinial"
                    },

                    {
                        name: "Victory",
                        baseChance: "100Sx",
                        type: "Noobinial"
                    },

                    {
                        name: "Iconic",
                        baseChance: "2.5Sp",
                        type: "Noobinial"
                    },
                ]
            },

            {
                name: "Spooky",
                
                track: "Halloween",
                
                cost: {
                    currency: "SpookyOof",
                    amount: "8.27M",
                },

                drops: [
                    {
                        name: "Creepy",
                        baseChance: "1.11",
                        type: "Basic",
                        cap: "1.11"
                    },

                    {
                        name: "Haunted",
                        baseChance: "10",
                        type: "Basic",
                        cap: "10"
                    },

                    {
                        name: "Ghastly",
                        baseChance: "5K",
                        type: "Basic",
                        cap: "10"
                    },

                    {
                        name: "Wicked",
                        baseChance: "75K",
                        type: "Basic",
                        cap: "10"
                    },

                    {
                        name: "Cursed",
                        baseChance: "1M",
                        type: "Basic",
                        cap: "10"
                    },

                    {
                        name: "Spectral",
                        baseChance: "15M",
                        type: "Basic",
                        cap: "10"
                    },

                    {
                        name: "Zombie",
                        baseChance: "500M",
                        type: "Basic",
                        cap: "10"
                    },

                    {
                        name: "Treats",
                        baseChance: "20B",
                        type: "Basic",
                        cap: "10.7"
                    },

                    {
                        name: "Spooky",
                        baseChance: "500B",
                        type: "Basic",
                        cap: "14.8"
                    },

                    {
                        name: "Revenant",
                        baseChance: "333Qd",
                        type: "Noobinial"
                    },

                    {
                        name: "Lich",
                        baseChance: "125Qn",
                        type: "Noobinial"
                    },

                    {
                        name: "Necromancer",
                        baseChance: "250Sx",
                        type: "Noobinial"
                    },

                    {
                        name: "Banshee",
                        baseChance: "5UDe",
                        type: "Noobinial"
                    }
                ]
            },

            {
                name: "Pumpkin",
                track: "Halloween",

                cost: {
                    currency: "Pumpkin",
                    amount: "207OcVt",
                },

                drops: [
                    {
                        name: "Nightfall",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },

                    {
                        name: "Black Cat",
                        baseChance: "250M",
                        type: "Basic",
                        cap: "10"
                    },

                    {
                        name: "Raven",
                        baseChance: "50B",
                        type: "Basic",
                        cap: "11.7"
                    },

                    {
                        name: "Pumpkin",
                        baseChance: "10T",
                        type: "Basic",
                        cap: "20"
                    },

                    {
                        name: "Tombstone",
                        baseChance: "1.25Qd",
                        type: "Basic",
                        cap: "32.3"
                    },

                    {
                        name: "Graveyard",
                        baseChance: "35Qd",
                        type: "Basic",
                        cap: "45.1"
                    },

                    {
                        name: "Coven",
                        baseChance: "1Qn",
                        type: "Basic",
                        cap: "63.1"
                    },

                    {
                        name: "Cobweb",
                        baseChance: "20Qn",
                        type: "Basic"
                    },

                    {
                        name: "Scarecrow",
                        baseChance: "400Qn",
                        type: "Basic"
                    },

                    {
                        name: "Coffin",
                        baseChance: "6.5Qn",
                        type: "Noobinial"
                    },

                    {
                        name: "Witch Fire",
                        baseChance: "5Sx",
                        type: "Noobinial"
                    },

                    {
                        name: "Ghost Rider",
                        baseChance: "25Sp",
                        type: "Noobinial"
                    },

                    {
                        name: "Headless Horseman",
                        baseChance: "200DDe",
                        type: "Noobinial"
                    }
                ]
            },

            {
                name: "Witch",
                track: "Halloween",

                cost: {
                    currency: "Dark Magic",
                    amount: "1e120",
                },

                drops: [
                    {
                        name: "Broomstick",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },

                    {
                        name: "Cauldron",
                        baseChance: "100T",
                        type: "Basic",
                        cap: "25.1"
                    },

                    {
                        name: "Hex Dust",
                        baseChance: "200Sx",
                        type: "Basic"
                    },

                    {
                        name: "Nightbrew",
                        baseChance: "400No",
                        type: "Basic"
                    },

                    {
                        name: "Crow",
                        baseChance: "10UDe",
                        type: "Basic"
                    },

                    {
                        name: "Spellbound",
                        baseChance: "2.5DDe",
                        type: "Basic"
                    },

                    {
                        name: "Moonhex",
                        baseChance: "30DDe",
                        type: "Basic"
                    },

                    {
                        name: "Spell Book",
                        baseChance: "240DDe",
                        type: "Basic"
                    },

                    {
                        name: "Covenmist",
                        baseChance: "1.75TDe",
                        type: "Basic"
                    },

                    {
                        name: "Hagshadow",
                        baseChance: "75De",
                        type: "Noobinial"
                    },

                    {
                        name: "Witchbane",
                        baseChance: "750UDe",
                        type: "Noobinial"
                    },

                    {
                        name: "Eldritch",
                        baseChance: "150TDe",
                        type: "Noobinial"
                    }
                ]
            },

            {
                name: "Thanksgiving",
                track: "Thanksgiving",

                cost: {
                    currency: "TurkeyOof",
                    amount: "5.0e137",
                },

                drops: [
                    {
                        name: "Harvest",
                        baseChance: "1.05",
                        type: "Basic",
                        cap: "1.05"
                    },

                    {
                        name: "Cranberry",
                        baseChance: "20",
                        type: "Basic",
                        cap: "20"
                    },

                    {
                        name: "Cornucopia",
                        baseChance: "500",
                        type: "Basic",
                        cap: "500"
                    },

                    {
                        name: "Gravy",
                        baseChance: "500K",
                        type: "Basic"
                    },

                    {
                        name: "Pilgrim",
                        baseChance: "15M",
                        type: "Basic"
                    },

                    {
                        name: "Maple",
                        baseChance: "850M",
                        type: "Basic"
                    },

                    {
                        name: "Harvest King",
                        baseChance: "1Qn",
                        type: "Noobinial"
                    },

                    {
                        name: "Harvest Lord",
                        baseChance: "200Qn",
                        type: "Noobinial"
                    }
                ]
            },

            {
                name: "Turkey",
                track: "Thanksgiving",

                cost: {
                    currency: "Pie",
                    amount: "1T",
                },

                drops: [
                    {
                        name: "Gobbler",
                        baseChance: "1.01",
                        type: "Basic",
                        cap: "1.01"
                    },

                    {
                        name: "Drumstick",
                        baseChance: "300M",
                        type: "Basic"
                    },

                    {
                        name: "Wishbone",
                        baseChance: "5B",
                        type: "Basic"
                    },

                    {
                        name: "Roasted",
                        baseChance: "60B",
                        type: "Basic"
                    },

                    {
                        name: "Turkey",
                        baseChance: "2T",
                        type: "Basic"
                    },

                    {
                        name: "Turkey Lord",
                        baseChance: "35T",
                        type: "Basic"
                    },

                    {
                        name: "Eternal Feast",
                        baseChance: "750T",
                        type: "Basic"
                    },

                    {
                        name: "Harvest Crown",
                        baseChance: "15Qd",
                        type: "Basic"
                    },

                    {
                        name: "Thanksgiving",
                        baseChance: "12.5Qn",
                        type: "Noobinial"
                    },

                    {
                        name: "Gratitude",
                        baseChance: "3.5Sx",
                        type: "Noobinial"
                    }
                ]
            }
        ]
    }

];

// A realm can set `clones: false` to turn the clone mechanic off for all of
// its opening runes (see engine/clones.js). Stamp it onto each rune so the
// engine only needs the rune object it is already given.
RS.RuneDatabase.forEach(function (realm) {
    if (realm.clones === false) {
        realm.openingRunes.forEach(function (rune) {
            if (rune.clones === undefined) rune.clones = false;
        });
    }
});

})();
