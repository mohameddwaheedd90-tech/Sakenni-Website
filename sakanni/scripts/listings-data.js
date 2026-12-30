/* ==========================================================================
   SAKENNI - CENTRALIZED LISTINGS DATA
   Derived strictly from the existing site content (Home Page & Rental Rooms Page).
   Zero invented properties, ratings, awards, or fake statistics.
   ========================================================================== */

window.SAKENNI_LISTINGS = [
    // --- UAE Featured Apartment Areas (from original Home Page/index.html) ---
    {
        id: "uae-dubai",
        category: "apartment",
        region: "UAE",
        title: "Dubai",
        displayType: "Apartment Area",
        location: "Sheikh Zayed Road, Al Barsha, Dubai, UAE",
        shortLocation: "Al Barsha, Dubai",
        priceLabel: "$1,200 – $3,200",
        priceNumeric: 1200,
        priceUnit: "per month",
        bedsLabel: "Studio – 3 Beds",
        furnished: "ask",
        gender: "any",
        image: "../photos/dubai-residence.jpg",
        gallery: [
            "../photos/dubai-residence.jpg",
            "../photos/hero-residence.jpg",
            "../photos/room1.jpg"
        ],
        description:
            "Rental apartment options along Sheikh Zayed Road in Al Barsha, Dubai. Reach out directly through Sakenni to check current Studio to 3-bedroom availability, exact monthly pricing, and lease inclusions.",
        highlights: [
            "Location: Sheikh Zayed Road, Al Barsha, Dubai",
            "Unit range: Studio to 3 bedrooms",
            "Estimated monthly range: $1,200 – $3,200",
            "Direct inquiry for current availability and viewing details"
        ]
    },
    {
        id: "uae-abu-dhabi",
        category: "apartment",
        region: "UAE",
        title: "Abu Dhabi",
        displayType: "Apartment Area",
        location: "Al Raha Beach, Abu Dhabi, UAE",
        shortLocation: "Al Raha Beach, Abu Dhabi",
        priceLabel: "$1,200 – $3,200",
        priceNumeric: 1200,
        priceUnit: "per month",
        bedsLabel: "Studio – 4 Beds",
        furnished: "ask",
        gender: "any",
        image: "../photos/abudhabi-residence.jpg",
        gallery: [
            "../photos/abudhabi-residence.jpg",
            "../photos/coastal-residence.jpg",
            "../photos/room3.jpg"
        ],
        description:
            "Residential apartment options in Al Raha Beach, Abu Dhabi, ranging from studios up to 4-bedroom layouts. Contact Sakenni directly to confirm active listings and what is included in each unit.",
        highlights: [
            "Location: Al Raha Beach, Abu Dhabi",
            "Unit range: Studio to 4 bedrooms",
            "Estimated monthly range: $1,200 – $3,200",
            "Direct inquiry for current availability and viewing details"
        ]
    },
    {
        id: "uae-sharjah",
        category: "apartment",
        region: "UAE",
        title: "Sharjah",
        displayType: "Apartment Area",
        location: "Al Majaz, Sharjah, UAE",
        shortLocation: "Al Majaz, Sharjah",
        priceLabel: "$1,200 – $3,200",
        priceNumeric: 1200,
        priceUnit: "per month",
        bedsLabel: "Studio – 2 Beds",
        furnished: "ask",
        gender: "any",
        image: "../photos/sharjah-residence.jpg",
        gallery: [
            "../photos/sharjah-residence.jpg",
            "../photos/hero-residence.jpg",
            "../photos/room2.jpg"
        ],
        description:
            "Apartment rentals around Al Majaz in Sharjah, covering Studio to 2-bedroom layouts. Message Sakenni directly to confirm unit availability, monthly rates, and move-in timing.",
        highlights: [
            "Location: Al Majaz, Sharjah",
            "Unit range: Studio to 2 bedrooms",
            "Estimated monthly range: $1,200 – $3,200",
            "Direct inquiry for current availability and viewing details"
        ]
    },
    {
        id: "uae-ajman",
        category: "apartment",
        region: "UAE",
        title: "Ajman",
        displayType: "Apartment Area",
        location: "Al Bustan Area, Ajman, UAE",
        shortLocation: "Al Bustan, Ajman",
        priceLabel: "$1,200 – $3,200",
        priceNumeric: 1200,
        priceUnit: "per month",
        bedsLabel: "Studio – 2 Beds",
        furnished: "ask",
        gender: "any",
        image: "../photos/ajman-residence.jpg",
        gallery: [
            "../photos/ajman-residence.jpg",
            "../photos/coastal-residence.jpg",
            "../photos/room4.jpg"
        ],
        description:
            "Accessible apartment options in the Al Bustan Area of Ajman, featuring Studio to 2-bedroom units. Connect directly with Sakenni to review open listings and confirm terms.",
        highlights: [
            "Location: Al Bustan Area, Ajman",
            "Unit range: Studio to 2 bedrooms",
            "Estimated monthly range: $1,200 – $3,200",
            "Direct inquiry for current availability and viewing details"
        ]
    },

    // --- Cairo & Giza Rooms & Partitions (from original Rental Rooms Page/rooms.html) ---
    {
        id: "room-nasr-city-private",
        category: "room",
        region: "Cairo",
        type: "private_room",
        title: "Private Room",
        displayType: "Private Room",
        location: "Nasr City, Cairo",
        shortLocation: "Nasr City, Cairo",
        searchLocation: "nasr city",
        priceLabel: "2,500 EGP",
        priceNumeric: 2500,
        priceUnit: "per month",
        furnished: "yes",
        furnishedLabel: "Furnished",
        gender: "any",
        genderLabel: "Any gender",
        image: "../photos/room1.jpg",
        gallery: ["../photos/room1.jpg", "../photos/room7.jpg", "../photos/hero-residence.jpg"],
        description:
            "A furnished private room available for monthly rent in Nasr City, Cairo, open to any gender. Reach out via WhatsApp or the contact form to confirm included utilities, deposit terms, and viewing times.",
        highlights: [
            "Space type: Private room",
            "Location: Nasr City, Cairo",
            "Furnishing: Furnished",
            "Preference: Any gender"
        ]
    },
    {
        id: "room-maadi-partition",
        category: "room",
        region: "Cairo",
        type: "partition",
        title: "Partition",
        displayType: "Partition",
        location: "Maadi, Cairo",
        shortLocation: "Maadi, Cairo",
        searchLocation: "maadi",
        priceLabel: "1,400 EGP",
        priceNumeric: 1400,
        priceUnit: "per month",
        furnished: "yes",
        furnishedLabel: "Furnished",
        gender: "female",
        genderLabel: "Female only",
        image: "../photos/room2.jpg",
        gallery: ["../photos/room2.jpg", "../photos/room10.jpg", "../photos/room6.jpg"],
        description:
            "A furnished partition space inside a shared apartment in Maadi, Cairo, listed for female tenants only. Ideal for students or newcomers looking for an affordable option instead of renting a full apartment.",
        highlights: [
            "Space type: Partition in shared space",
            "Location: Maadi, Cairo",
            "Furnishing: Furnished",
            "Preference: Female only"
        ]
    },
    {
        id: "room-heliopolis-private",
        category: "room",
        region: "Cairo",
        type: "private_room",
        title: "Private Room",
        displayType: "Private Room",
        location: "Heliopolis, Cairo",
        shortLocation: "Heliopolis, Cairo",
        searchLocation: "heliopolis",
        priceLabel: "3,000 EGP",
        priceNumeric: 3000,
        priceUnit: "per month",
        furnished: "yes",
        furnishedLabel: "Furnished",
        gender: "any",
        genderLabel: "Any gender",
        image: "../photos/room3.jpg",
        gallery: ["../photos/room3.jpg", "../photos/room9.jpg", "../photos/coastal-residence.jpg"],
        description:
            "A furnished private room located in Heliopolis, Cairo, open to any gender. Contact Sakenni directly to confirm what utilities and household amenities are included before scheduling a visit.",
        highlights: [
            "Space type: Private room",
            "Location: Heliopolis, Cairo",
            "Furnishing: Furnished",
            "Preference: Any gender"
        ]
    },
    {
        id: "room-dokki-partition",
        category: "room",
        region: "Giza",
        type: "partition",
        title: "Partition",
        displayType: "Partition",
        location: "Dokki, Giza",
        shortLocation: "Dokki, Giza",
        searchLocation: "dokki",
        priceLabel: "1,200 EGP",
        priceNumeric: 1200,
        priceUnit: "per month",
        furnished: "no",
        furnishedLabel: "Unfurnished",
        gender: "female",
        genderLabel: "Female only",
        image: "../photos/room4.jpg",
        gallery: ["../photos/room4.jpg", "../photos/coastal-residence.jpg"],
        description:
            "An unfurnished partition space in Dokki, Giza, reserved for female tenants only. A practical low-cost option if you want to bring your own essentials into a shared apartment.",
        highlights: [
            "Space type: Partition in shared space",
            "Location: Dokki, Giza",
            "Furnishing: Unfurnished",
            "Preference: Female only"
        ]
    },
    {
        id: "room-october-private",
        category: "room",
        region: "Giza",
        type: "private_room",
        title: "Private Room",
        displayType: "Private Room",
        location: "6th of October, Giza",
        shortLocation: "6th of October, Giza",
        searchLocation: "6th of october",
        priceLabel: "2,200 EGP",
        priceNumeric: 2200,
        priceUnit: "per month",
        furnished: "no",
        furnishedLabel: "Unfurnished",
        gender: "male",
        genderLabel: "Male only",
        image: "../photos/room5.jpg",
        gallery: ["../photos/room5.jpg", "../photos/room4.jpg"],
        description:
            "An unfurnished private room in 6th of October, Giza, listed for male tenants only. Connect directly to check lease flexibility, shared spaces, and move-in availability.",
        highlights: [
            "Space type: Private room",
            "Location: 6th of October, Giza",
            "Furnishing: Unfurnished",
            "Preference: Male only"
        ]
    },
    {
        id: "room-zamalek-partition",
        category: "room",
        region: "Cairo",
        type: "partition",
        title: "Partition",
        displayType: "Partition",
        location: "Zamalek, Cairo",
        shortLocation: "Zamalek, Cairo",
        searchLocation: "zamalek",
        priceLabel: "1,800 EGP",
        priceNumeric: 1800,
        priceUnit: "per month",
        furnished: "yes",
        furnishedLabel: "Furnished",
        gender: "any",
        genderLabel: "Any gender",
        image: "../photos/room6.jpg",
        gallery: ["../photos/room6.jpg", "../photos/room2.jpg", "../photos/coastal-residence.jpg"],
        description:
            "A furnished partition space in Zamalek, Cairo, open to any gender. Reach out directly for current availability, apartment details, and viewing coordination.",
        highlights: [
            "Space type: Partition in shared space",
            "Location: Zamalek, Cairo",
            "Furnishing: Furnished",
            "Preference: Any gender"
        ]
    },
    {
        id: "room-mohandessin-private",
        category: "room",
        region: "Giza",
        type: "private_room",
        title: "Private Room",
        displayType: "Private Room",
        location: "Mohandessin, Giza",
        shortLocation: "Mohandessin, Giza",
        searchLocation: "mohandessin",
        priceLabel: "2,800 EGP",
        priceNumeric: 2800,
        priceUnit: "per month",
        furnished: "yes",
        furnishedLabel: "Furnished",
        gender: "female",
        genderLabel: "Female only",
        image: "../photos/room7.jpg",
        gallery: ["../photos/room7.jpg", "../photos/room1.jpg"],
        description:
            "A furnished private room in Mohandessin, Giza, listed for female tenants only. Message Sakenni directly to confirm utilities, house guidelines, and exact location details.",
        highlights: [
            "Space type: Private room",
            "Location: Mohandessin, Giza",
            "Furnishing: Furnished",
            "Preference: Female only"
        ]
    },
    {
        id: "room-nasr-city-partition",
        category: "room",
        region: "Cairo",
        type: "partition",
        title: "Partition",
        displayType: "Partition",
        location: "Nasr City, Cairo",
        shortLocation: "Nasr City, Cairo",
        searchLocation: "nasr city",
        priceLabel: "1,300 EGP",
        priceNumeric: 1300,
        priceUnit: "per month",
        furnished: "no",
        furnishedLabel: "Unfurnished",
        gender: "male",
        genderLabel: "Male only",
        image: "../photos/room8.jpg",
        gallery: ["../photos/room8.jpg", "../photos/room4.jpg"],
        description:
            "An unfurnished partition space in Nasr City, Cairo, listed for male tenants only. An affordable monthly option with direct communication to confirm move-in requirements.",
        highlights: [
            "Space type: Partition in shared space",
            "Location: Nasr City, Cairo",
            "Furnishing: Unfurnished",
            "Preference: Male only"
        ]
    },
    {
        id: "room-maadi-private",
        category: "room",
        region: "Cairo",
        type: "private_room",
        title: "Private Room",
        displayType: "Private Room",
        location: "Maadi, Cairo",
        shortLocation: "Maadi, Cairo",
        searchLocation: "maadi",
        priceLabel: "3,200 EGP",
        priceNumeric: 3200,
        priceUnit: "per month",
        furnished: "yes",
        furnishedLabel: "Furnished",
        gender: "any",
        genderLabel: "Any gender",
        image: "../photos/room9.jpg",
        gallery: ["../photos/room9.jpg", "../photos/room3.jpg"],
        description:
            "A furnished private room in Maadi, Cairo, open to any gender. Reach out directly to verify shared kitchen/bath access, bill arrangements, and viewing slots.",
        highlights: [
            "Space type: Private room",
            "Location: Maadi, Cairo",
            "Furnishing: Furnished",
            "Preference: Any gender"
        ]
    },
    {
        id: "room-heliopolis-partition",
        category: "room",
        region: "Cairo",
        type: "partition",
        title: "Partition",
        displayType: "Partition",
        location: "Heliopolis, Cairo",
        shortLocation: "Heliopolis, Cairo",
        searchLocation: "heliopolis",
        priceLabel: "1,500 EGP",
        priceNumeric: 1500,
        priceUnit: "per month",
        furnished: "yes",
        furnishedLabel: "Furnished",
        gender: "female",
        genderLabel: "Female only",
        image: "../photos/room10.jpg",
        gallery: ["../photos/room10.jpg", "../photos/room2.jpg"],
        description:
            "A furnished partition space in Heliopolis, Cairo, listed for female tenants only. Designed for simple, budget-friendly living with direct inquiry support through Sakenni.",
        highlights: [
            "Space type: Partition in shared space",
            "Location: Heliopolis, Cairo",
            "Furnishing: Furnished",
            "Preference: Female only"
        ]
    }
];

window.SAKENNI_CONTACT = {
    email: "hello@sakenni.com",
    whatsappNumber: "+971509207829",
    whatsappDisplay: "+971 50 920 7829",
    facebook: "https://www.facebook.com/profile.php?id=61592904162927&sk=about",
    instagram: "https://www.instagram.com/sakenni_sharing/?hl=en",
    whatsappUrl: "https://wa.me/971509207829"
};
