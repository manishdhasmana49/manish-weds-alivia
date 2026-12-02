/* ==========================================================================
   WEDDING CONFIG: edit everything here. You never need to touch the code.

   - Search this file for TODO to find every detail still missing.
   - A value that starts with "TODO" is never shown to guests. They see a
     friendly "to be announced" instead, or the item is hidden.
   - Dates are YYYY-MM-DD. Times are 24-hour IST, e.g. "19:00" for 7:00 PM.
   - Use "" for time when an event has no time at all.
   - Keep the quotes and commas exactly as they are.
   ========================================================================== */
window.WEDDING = {
  couple: {
    groom: { name: "Manish", city: "Dehradun, Uttarakhand" },
    bride: { name: "Alivia", city: "Kolkata, West Bengal" },
  },

  hero: {
    // Landing-page background photo. Leave src as "" to show the illustrated hills.
    // Best: a wide, landscape photo with calm space on the left, e.g. "images/photos/hero.jpg".
    photo: { src: "images/photos/hero.jpg", mobile: "images/photos/hero-mobile.jpg", alt: "Manish and Alivia by the Hooghly with Howrah Bridge behind them" },
    countdownTo: "2027-01-23T18:30:00+05:30",
    hashtag: "TODO", // e.g. "#ManishWedsAlivia"
    greetingHindi: "शुभ विवाह",
    greetingBengali: "শুভ বিবাহ",
  },

  // Google Apps Script backend. See SETUP.md.
  // This page is public, so the token only keeps out casual bots.
  backend: {
    url: "https://script.google.com/macros/s/AKfycbwHmkY1pYDVzyekiUZ6QU5bv18Tg2yhdalp3JEw16MOiUmnSz0IX4DCuOH4dBV2h00diw/exec",
    token: "d910dc97082e4756bc61ad5bc89e0463",
  },

  // Section headings: the title is upright and the second line is italic.
  headings: {
    story: { label: "Our Story", title: "It began", italic: "on campus." },
    // Leave label as "" to show no small line above the heading.
    events: { label: "Events", title: "Celebrate", italic: "with us.", intro: "We cordially invite you to join us for the joyous occasion." },
    gallery: { label: "Milestones", title: "Every little step", italic: "led to this." },
    rsvp: { label: "", title: "Say you'll", italic: "be there." },
    contacts: { label: "Contacts", title: "In case you", italic: "need help." },
    places: { label: "While You're Here", title: "Stay a little,", italic: "explore a little." },
    faq: { label: "Good to Know", title: "Before", italic: "you pack." },
  },

  // Our Story is hidden until you add a paragraph or a photo.
  // photos: [{ src: "images/photos/us.jpg", alt: "Manish and Alivia in Mussoorie", caption: "Mussoorie, 2024" }]
  story: {
    paragraphs: [
      "Our story began at IIT Bombay in 2023, where Manish was pursuing his PhD in Climate Science and Alivia was doing a Master's in Interaction Design.",
      "What started as two people crossing paths on campus soon blossomed into a beautiful journey of its own. From little dates and visits across cities, we slowly became each other's favourite adventure. Two worlds came together — the Garhwal hills and the Bengal rivers — and found a home in each other.",
    ],
    photos: [
      { src: "images/photos/first-meet-2.jpg", alt: "Manish on a tree-lined campus road at IIT Bombay, taking a photo" },
      { src: "images/photos/first-meet-3.jpg", alt: "Alivia beneath a large tree on a sunlit campus road, taking a photo" },
      { src: "images/photos/convocation.jpg", alt: "Four photos from each other's convocations at IIT Bombay: two car selfies in convocation stoles, the two of them at IDC, and outside Convocation Hall" },
    ],
  },

  // Milestones ("Every little step led to this"). Hidden while captions are being written:
  // change showGallery to true to put the section back on the site.
  showGallery: false,

  // The photo gallery is hidden until you add at least one photo (same format as above).
  // Replace each "Caption coming soon" with your own caption. Use "" to show no caption.
  gallery: [
    { src: "images/photos/before-proposal.jpg", alt: "Manish and Alivia smiling together outdoors", caption: "Caption coming soon" },
    { src: "images/photos/after-proposal.jpg", alt: "Alivia showing her ring beside Manish on a boat at night", caption: "Caption coming soon" },
    { src: "images/photos/dehradun.jpg", alt: "Manish and Alivia with green hills behind them", caption: "Caption coming soon" },
    { src: "images/photos/concert.jpg", alt: "Manish and Alivia at an outdoor concert ground", caption: "Caption coming soon" },
    { src: "images/photos/bike.jpg", alt: "Alivia beside a motorcycle near a lake", caption: "Caption coming soon" },
    { src: "images/photos/himalayan.jpg", alt: "Manish and Alivia walking a hill path in red", caption: "Caption coming soon" },
    { src: "images/photos/together.jpg", alt: "Manish lifting Alivia in a blue sari among trees", caption: "Caption coming soon" },
    { src: "images/photos/lake.jpg", alt: "Manish and Alivia beside a lake under cloudy skies", caption: "Caption coming soon" },
    { src: "images/photos/colours.jpg", alt: "Manish and Alivia in sunglasses among colourful painted panels", caption: "Caption coming soon" },
  ],

  venues: {
    utalika: {
      name: "Utalika ~ The Condoville",
      city: "Kolkata",
      address: "TODO",
      mapUrl: "https://maps.app.goo.gl/3J1Gw5zXvWfZr61z9",
      embedUrl: "https://www.google.com/maps?q=22.4931013,88.4030684&z=15&output=embed",
    },
    swayambhu: {
      name: "Swayambhu Estate",
      city: "Dehradun",
      address: "TODO",
      mapUrl: "https://maps.app.goo.gl/ZpRoSwmcXQmHfBm1A",
      embedUrl: "https://www.google.com/maps?q=30.3030889,78.095255&z=15&output=embed",
    },
  },

  /* The agenda groups events by venue, then by day. Events at the same venue share one map.
     venue: a key from venues above, plain text, "TODO", or "" for none.
     venueHint: the city shown while venue is still "TODO".
     place: the hall or lawn inside the venue (optional).
     note: one or two lines about the event (optional).
     dressCode: "" shows no dress code line; "TODO" shows "Dress code to be shared".
     onwards: true adds "onwards" under the time.
     rsvp: false keeps an item (like lunch) out of the RSVP and photo lists.
     show: false hides an event everywhere. Delete it to bring the event back. */
  events: [
    { id: "arrivals", show: false, date: "2027-01-18", title: "Guests start arriving", time: "", venue: "TODO", venueHint: "Dehradun", dressCode: "", sides: ["groom"], rsvp: false },
    { id: "sundarkand", show: false, date: "2027-01-19", title: "Sundar Kand Pooja", time: "TODO", durationHours: 3, venue: "TODO", venueHint: "Dehradun", dressCode: "TODO", sides: ["groom"] },
    { id: "depart", show: false, date: "2027-01-20", title: "Depart Dehradun → Kolkata", time: "TODO", durationHours: 1, venue: "TODO", venueHint: "Dehradun station/airport", dressCode: "", sides: ["groom"], rsvp: false },
    { id: "arrive", show: false, date: "2027-01-22", title: "Arrive Kolkata (morning)", time: "", venue: "", dressCode: "", sides: ["groom"], rsvp: false },
    { id: "sursandhya", date: "2027-01-22", title: "Sur Sandhya", time: "17:00", onwards: true, durationHours: 5, venue: "utalika", place: "Royal Pavilion Hall",
      note: "Music, dance and a chance to get to know the couple.",
      dressCode: "Indo-western party attire",
      swatches: ["#0F6B4F", "#1F3F8A", "#9B1B30", "#5B2A86"], sides: ["groom", "bride"] },
    { id: "haldi", date: "2027-01-23", title: "Gaye Holud (Haldi)", time: "09:00", onwards: true, durationHours: 3, venue: "utalika", place: "Royal Pavilion Hall",
      dressCode: "Anything yellow, orange or pink", swatches: ["#F2C230", "#E8833A", "#E58FA6"], sides: ["groom", "bride"] },
    { id: "lunch", date: "2027-01-23", title: "Lunch", time: "12:00", onwards: true, durationHours: 2, venue: "utalika", dressCode: "", sides: ["groom", "bride"], rsvp: false },
    { id: "baraat", date: "2027-01-23", title: "Baraat arrives", time: "16:30", onwards: true, durationHours: 2, venue: "utalika", dressCode: "", sides: ["groom", "bride"], rsvp: false },
    { id: "wedding", date: "2027-01-23", title: "Wedding", time: "18:30", durationHours: 4, venue: "utalika", place: "Celebration Terrace, 3rd floor",
      note: "Dinner and the post-wedding reception follow in the Royal Pavilion Hall.",
      dressCode: "Come in your best Indian attire", sides: ["groom", "bride"] },
    { id: "reception", date: "2027-01-27", title: "Reception", time: "19:00", durationHours: 3, venue: "swayambhu", dressCode: "TODO", sides: ["groom", "bride"] },
  ],

  // Shown under the events as "Where to stay".
  travel: {
    // { name: "", city: "", sides: ["groom"], address: "", phone: "", mapUrl: "", note: "" }
    hotels: [],
  },

  // Each place gets a Google Maps link built from its name.
  places: [
    { city: "Kolkata", items: [
      { name: "Victoria Memorial", note: "The city's marble landmark, with a museum and gardens." },
      { name: "Howrah Bridge", note: "The great steel bridge over the Hooghly, and a symbol of the city." },
      { name: "Princep Ghat", note: "A riverside promenade on the Hooghly, lovely around sunset." },
      { name: "Dakshineswar Kali Temple", note: "A revered riverside temple on the Hooghly." },
      { name: "Indian Museum, Kolkata", label: "Indian Museum", note: "India's oldest museum, in the heart of the city." },
      { name: "Park Street, Kolkata", label: "Park Street", note: "Classic restaurants, bakeries and old Kolkata charm." },
      { name: "Darjeeling, West Bengal", label: "Darjeeling or Kalimpong", note: "Further off: hill stations in north Bengal. Take an overnight train or a flight to Bagdogra, then drive up." },
    ] },
    { city: "Dehradun", items: [
      { name: "Forest Research Institute, Dehradun", label: "Forest Research Institute", note: "A grand colonial-era campus set in wide green grounds." },
      { name: "Robber's Cave, Dehradun", label: "Robber's Cave (Guchhupani)", note: "A narrow gorge with a stream running through it. The water is cold in January." },
      { name: "Tapkeshwar Mahadev Temple, Dehradun", label: "Tapkeshwar Mahadev Temple", note: "A Shiva cave temple beside a small river." },
      { name: "Mindrolling Monastery, Dehradun", label: "Mindrolling Monastery", note: "A peaceful Tibetan Buddhist monastery with a towering stupa." },
      { name: "Sahastradhara, Dehradun", label: "Sahastradhara", note: "Limestone springs and waterfalls just outside the city." },
      { name: "Mussoorie", note: "The hill station above Dehradun, about an hour's drive away." },
    ] },
  ],


  rsvp: {
    closesAt: "TODO", // e.g. "2026-12-31T23:59:00+05:30"
    maxGuests: 10,
    foodOptions: ["Vegetarian", "Non-vegetarian"],
  },

  photos: {
    limitPerGuest: 5,
    maxLongEdge: 2000,
    jpegQuality: 0.82,
  },

  // Phone numbers: country code + number, digits only, e.g. "919876543210".
  contacts: {
    groom: [
      { name: "TODO", role: "TODO", phone: "TODO" },
    ],
    bride: [
      { name: "TODO", role: "TODO", phone: "TODO" },
    ],
  },

  faq: [
    // link is optional: it adds a link under the answer, with an optional note after it.
    // IMD does not allow its forecast to be embedded, so the weather answers link to its official page.
    { q: "What will the weather be like in Kolkata?", a: "January is Kolkata's pleasant winter season, typically about 14–26°C. Days are mild and evenings are cool, so a light shawl or jacket is enough.",
      link: { url: "https://city.imd.gov.in/citywx/responsive/", label: "Official IMD forecast", note: "Choose West Bengal, then Kolkata. IMD publishes seven days ahead." } },
    { q: "What will the weather be like in Dehradun?", a: "January in Dehradun is properly cold, typically about 5–20°C, with chilly mornings and nights. Please bring a warm coat, sweater and shawl, especially for the evening reception.",
      link: { url: "https://city.imd.gov.in/citywx/responsive/", label: "Official IMD forecast", note: "Choose Uttarakhand, then Dehradun. IMD publishes seven days ahead." } },
    { q: "What should I wear?", a: "Festive Indian or formal wear is always welcome. Any dress code is listed with its event in the Events section." },
    { q: "How do I share my photos?", a: "Open the Share Photos page or scan the QR code on your table. Each guest can upload up to 5 photos." },
    { q: "What about gifts?", a: "Your presence is our gift, and we would be truly happy to simply have you there to celebrate with us. If you would still like some direction, we have put together a short list of things we love.",
      link: { url: "wishlist.html", label: "A few things we love" } },
    { q: "Can I change my RSVP?", a: "Yes. Submit the form again with the same phone number and your earlier response will be updated." },
  ],

  site: {
    footer: "With love, Manish & Alivia",
  },
};
