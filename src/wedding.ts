/** Edit the ceremony clock time, bank details, and photo paths before sharing. */
export const wedding = {
  partnerOne: "Thaw",
  partnerTwo: "Thwe",
  dateISO: "2026-12-30T23:59:59+07:00",
  dateLine: "Wednesday, 30 December 2026",
  dateDisplay: "30 December 2026",
  dateNumeric: "30.12.2026",
  timeLine: "8:30 AM – 1:00 PM",
  venueName: "No. 24 The Glass House",
  city: "Bangkok, Thailand",
  address: "24, 1 Borommaratchachonnani Rd, Khwaeng Chim Phli, Taling Chan, Bangkok 10170",
  mapUrl: "https://maps.app.goo.gl/RcQhJiZdD2N8EpVg9",
  phone: "+66 061 896 0283",
  phoneHref: "tel:+66618960283",
  dressCode: "Dress comfortably",
  message:
    "Thaw and Thwe request the pleasure of your company as they celebrate their marriage and begin this new chapter, surrounded by the people they love most.",
  locationLead:
    "Set in a quiet corner of Bangkok, No. 24 The Glass House will be the setting for our celebration, filled with morning light and surrounded by the gardens of the city.",
  locationNote:
    "We recommend arriving a little early to settle 9:30 AM and main ceremony starts at 10:00 AM with your appreciated presence.",
  transport: {
    nearby:
      "Taling Chan Station on the Red Line is near for guests travelling on the Red Line, and a taxi is still needed from the station. Please check the most comfortable station before you come. Taking a taxi from Taling Chan Station may be difficult, so Bang Wa Station on the Silom Line or the MRT Blue Line may be the best way.",
    advice:
      "Please go to Bang Wa Station on the Silom Line (Exit 3) or the MRT Blue Line, then call a taxi — Grab or Bolt — from the station to the venue. Station to venue takes approximately 10 minutes by car or motorbike. Don't try to walk as it is too far. Ha Ha Ha!",
  },
  photos: {
    cover: "/images/couple.jpeg",
    venue: "/images/venue.jpeg",
    venueArrival: [
      { src: "/images/primary_zone.jpeg", label: "Primary", alt: "The main room, set with long tables and the ceremony backdrop" },
      { src: "/images/secondary_zone.jpeg", label: "Secondary", alt: "The glass room looking onto the garden tables" },
    ],
    dressCode: "/images/dress-code.jpeg",
    guestPalette: "/images/DRESS_CODE.jpg",
  },
  schedule: [
    {
      time: "10:00 AM",
      title: "Welcome & Guest Registration",
      detail: "Please arrive by 9:50 AM at least. A welcome drink and coffee as guests arrive.",
      icon: "drink",
    },
    {
      time: "10:30 AM",
      title: "Wedding Ceremony",
      detail: "Our marriage ceremony, held in the Myanmar traditional way. Please take your seats by 10:20 AM.",
      icon: "ceremony",
    },
    {
      time: "11:10 AM",
      title: "Wedding Exit Ceremony",
      detail: "Our wedding exit ceremony, guests spread flowers to the bride and groom.",
      icon: "wedding-exit",
    },
    {
      time: "11:30 AM",
      title: "Lunch",
      detail: "A Thai buffet.",
      icon: "meal",
    },
    {
      time: "12:25 PM",
      title: "Bouquet Toss & Photo Session or activities",
      detail: "A little time for photographs together.",
      icon: "bouquet",
    },
    {
      time: "12:30 PM",
      title: "Guest Exit & Photo Session",
      detail: "The celebration comes to a close.",
      icon: "guest-exit",
    },
  ],
  hotels: [] as { name: string; detail: string; code: string; dates: string }[],
  gift: {
    note: "Your presence at our wedding is the greatest gift of all. However, if you wish to honor us with a gift, a contribution towards our upcoming relocation and new chapter abroad would be warmly appreciated, as we are unable to carry physical items with us.",
    transferNote:
      "A transfer is optional, if that is easier for you. Please write your name on the note field. \"Name + Wedding Gift\".",
    accounts: [
      {
        audience: "People in Thailand",
        bank: "Siam Commercial Bank (SCB)",
        accountName: "MISTER THAW ZIN MYO",
        detailLabel: "Account number",
        detail: "032-492961-9",
        copyLabel: "Copy account number",
      },
      {
        audience: "People from Myanmar",
        bank: "KPay",
        accountName: "Thaw Zi Myo",
        detailLabel: "Phone number",
        detail: "099 696 466 04",
        copyLabel: "Copy phone number",
      },
    ],
  },
  rsvpBy: "Please reply by 10 December.",
  rsvpEmail: "thawzinmyo777@gmail.com",
  musicSrc: "/audio/Alex_Warren_Ordinary_Wedding_Version.mp3",
};
