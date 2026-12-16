export interface InstrumentProgram {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  iconName: "vocals" | "guitar" | "keyboard" | "tabla" | "cajon";
}

export interface StudioHighlight {
  id: string;
  title: string;
  description: string;
  iconName: "user" | "award" | "studio" | "stage" | "family";
}

const PRIMARY_WHATSAPP_RAW = "919311740081";

export const SITE_CONFIG = {
  name: "Music Prowess",
  tagline: "Your Complete Musical Journey",
  subTagline: "From Learning to Performing",
  motto: "More Than Music",
  pillars: ["LEARN", "PLAY", "PERFORM"],
  turnPassionText: "Turn Your Passion Into Performance",
  communitySlogan: "MUSIC • CONFIDENCE • FRIENDSHIPS • A BRIGHTER YOU",
  stageBackdropQuote: "Good Music, Brighter People",
  shortDescription: "Your Complete Musical Journey in Sector 77, Noida. From learning fundamental technique to stage performance and studio recording.",

  founder: {
    name: "Manoj Punj",
    title: "Founder & Lead Mentor",
  },

  contact: {
    phone: "+91 93117 40081",
    phoneDisplay: "+91 93117 40081",
    whatsappRaw: PRIMARY_WHATSAPP_RAW,
    secondaryPhone: "+91 98719 97081",
    secondaryPhoneRaw: "919871997081",
    email: "contact@musicprowess.com",
    website: "www.musicprowess.com",
    websiteUrl: "https://www.musicprowess.com",
  },

  location: {
    apartment: "C 902, Prateek Wisteria",
    sector: "Sector 77",
    city: "Noida",
    state: "Uttar Pradesh",
    pincode: "201301",
    country: "India",
    fullAddress: "C 902, Prateek Wisteria, Sector 77, Noida, UP – 201301",
    googleMapsSearchUrl: "https://www.google.com/maps/search/?api=1&query=Prateek+Wisteria+Sector+77+Noida+Uttar+Pradesh+201301",
    operatingHours: "Monday – Sunday: 9:00 AM – 9:00 PM",
  },

  whatsappLinks: {
    generalEnquiry: `https://wa.me/${PRIMARY_WHATSAPP_RAW}?text=Hello%20Music%20Prowess!%20I%20want%20to%20know%20more%20about%20your%20music%20classes%20and%20studio%20in%20Sector%2077%2C%20Noida.`,
    bookDemo: (programName?: string) => 
      programName 
        ? `https://wa.me/${PRIMARY_WHATSAPP_RAW}?text=Hi%20Music%20Prowess!%20I%20would%20like%20to%20book%20a%20Free%20Demo%20Class%20for%20${encodeURIComponent(programName)}%20at%20Sector%2077%2C%20Noida.%20Please%20let%20me%20know%20the%20available%20slots.`
        : `https://wa.me/${PRIMARY_WHATSAPP_RAW}?text=Hi%20Music%20Prowess!%20I%20would%20like%20to%20book%20a%20Free%20Demo%20Class%20at%20your%20Sector%2077%2C%20Noida%20studio.%20Please%20share%20available%20slots.`,
  },

  // Exactly 5 instruments featured on the poster
  programs: [
    {
      id: "vocals",
      name: "Vocals",
      subtitle: "Voice Culture & Pitch Control",
      description: "Pitch training, diaphragmatic breathing, voice projection, and microphone technique across Indian & Western styles.",
      iconName: "vocals"
    },
    {
      id: "guitar",
      name: "Guitar",
      subtitle: "Acoustic, Electric & Classical",
      description: "Open & barre chords, fingerstyle picking, rhythmic strumming, soloing scales, and song accompaniment.",
      iconName: "guitar"
    },
    {
      id: "keyboard",
      name: "Keyboard",
      subtitle: "Piano, Scales & Harmony",
      description: "Two-hand coordination, note-reading, chord progressions, classical pieces, and contemporary keyboard playing.",
      iconName: "keyboard"
    },
    {
      id: "tabla",
      name: "Tabla",
      subtitle: "Traditional Indian Rhythm & Taals",
      description: "Fundamental Bols, Teentaal, Dadra, Keherwa, finger balance, and accompaniment for classical and semi-classical music.",
      iconName: "tabla"
    },
    {
      id: "cajon",
      name: "Cajon",
      subtitle: "Acoustic Box Drum & Grooves",
      description: "Bass tones, slap strokes, acoustic band groove accompaniment, tempo pocket discipline, and live jamming skills.",
      iconName: "cajon"
    }
  ] as InstrumentProgram[],

  // Exactly the 5 highlights from the flyer
  highlights: [
    {
      id: "personalised",
      title: "Personalised Classes",
      description: "Curriculum tailored to your pace, age, and individual musical goals.",
      iconName: "user"
    },
    {
      id: "expert",
      title: "Expert Guidance",
      description: "Mentorship by seasoned musicians and Founder Manoj Punj.",
      iconName: "award"
    },
    {
      id: "studio",
      title: "Studio Recording Facility",
      description: "Experience genuine studio microphones, acoustic isolation, and recording setup.",
      iconName: "studio"
    },
    {
      id: "stage",
      title: "Stage Performance Opportunities",
      description: "Transition from bedroom practice to confident live performances and recitals.",
      iconName: "stage"
    },
    {
      id: "all-ages",
      title: "All Age Groups Welcome",
      description: "Classes structured for kids, young learners, working adults, and passionate hobbyists.",
      iconName: "family"
    }
  ] as StudioHighlight[],
};
