/**
 * ============================================================================
 * ROYAL GOLDEN 51ST ANNIVERSARY — CENTRALIZED INVITATION CONFIGURATION
 * ============================================================================
 * Edit ONLY this file to personalise names, dates, venue details, memories,
 * photographs, music, and RSVP/Map links across the entire website.
 *
 * HOW TO REPLACE PHOTOGRAPHS:
 * 1. Place your four photographs inside: assets/images/
 *    Recommended: JPG or WebP, ~1200px wide, under 500KB each for fast mobile loading.
 * 2. Name them photo-1.jpg, photo-2.jpg, photo-3.jpg, photo-4.jpg
 *    (or update the `image` paths in `memories` below).
 *
 * HOW TO ADD BACKGROUND MUSIC:
 * 1. Place a royalty-free instrumental MP3 file at: assets/music/background-music.mp3
 * 2. If the file is missing, the website will still work smoothly without errors.
 * ============================================================================
 */

window.INVITATION_CONFIG = {
  // Couple & Milestone Details
  anniversaryNumber: "51",
  anniversaryTitle: "51 Glorious Years",
  grandfatherName: "Vijay Chitmulwar",
  grandmotherName: "Surekha Chitmulwar",

  // Envelope (Section 1)
  envelope: {
    eyebrow: "A SPECIAL INVITATION",
    subtitle: "A Letter From Our Hearts",
    instruction: "Tap to Open",
    sealMonogram: "51", // Initials or milestone number shown on the gold wax seal
  },

  // Formal Invitation Letter (Section 2)
  letter: {
    heading: "A Lifetime of Love & Togetherness",
    intro: "With immense happiness and gratitude, we invite you to celebrate",
    milestoneHeadline: "51 Glorious Years",
    milestoneSubtext: "of love, companionship, laughter and countless beautiful memories.",
    closingBody: "Together with our family, we invite you to join us in celebrating this beautiful milestone.",
    signOff: "With love, from the family.",
    continueButtonText: "Continue to Our Memories",
  },

  // Vintage Memory Notebook (Section 3) — Exactly 4 Photographs
  memoriesSectionTitle: "Our Cherished Memories",
  memoriesContinueButtonText: "Continue to the Celebration",
  memories: [
    {
      image: "WhatsApp Image 2026-12-18 at 14.57.20.jpeg",
      alt: "Photograph 1 — Where It All Began",
      heading: "Where It All Began",
      caption: "Every beautiful journey begins with a moment. This was the beginning of a lifetime of togetherness.",
      yearLabel: "Chapter I",
    },
    {
      image: "2.jpeg",
      alt: "Photograph 2 — Memories That Last Forever",
      heading: "Memories That Last Forever",
      caption: "Through every season of life, every smile and every challenge, their journey continued to grow.",
      yearLabel: "Chapter II",
    },
    {
      image: "3.jpeg",
      alt: "Photograph 3 — A Family Built With Love",
      heading: "A Family Built With Love",
      caption: "A lifetime of love, care and togetherness, reflected in the beautiful family they created.",
      yearLabel: "Chapter III",
    },
    {
      image: "assets/images/photo-4.jpg",
      alt: "Photograph 4 — 51 Years and Counting",
      heading: "51 Years and Counting",
      caption: "Fifty-one years later, the memories continue and the love only grows stronger.",
      yearLabel: "Chapter IV",
    },
  ],

  // Final Celebration Invitation (Section 4)
  celebration: {
    heading: "Let Us Celebrate Together!",
    supportingMessage: "Join us as we celebrate 51 beautiful years of love, companionship and togetherness.",
    eventDate: "24th January 2027",
    eventTime: "7:00PM onwards",
    venueName: "Royal Palm Banquet Hall",
    venueAddress: "Royal Palm Banquet Hall,Plot no.495,Ashirwad nagar,Nagpur",

    // Google Maps Link — Replace with your actual Google Maps share URL
    googleMapsUrl: "https://maps.app.goo.gl/s2vWqUx59SmUvVza6",

    // Footer
    footerLine1: "Your presence is the greatest gift.",
    footerLine2: "We look forward to celebrating this special milestone with you!",
    footerSignature: "Made with love by the family ❤️",
  },

  // Background Music
  music: {
    src: "assets/music/background-music.mp3",
    targetVolume: 0.35,
  },
};
