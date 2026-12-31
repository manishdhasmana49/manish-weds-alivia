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
  // Each section is a paragraph followed by its photos.
  // layout "circles" shows round photos side by side; "arches" shows tall arches in a row.
  // A photo can have a caption: { src: "...", alt: "...", caption: "Mussoorie, 2024" }
  // position moves the crop when a face is cut off: "65% 50%" shifts it right (left/right, then up/down).
  story: {
    sections: [
      {
        text: "Our story began at IIT Bombay in 2023, where Manish was pursuing his PhD in Climate Science and Alivia was doing a Master's in Interaction Design.",
        layout: "circles",
        photos: [
          { src: "images/photos/first-meet-2.jpg", alt: "Manish on a tree-lined campus road at IIT Bombay, taking a photo" },
          { src: "images/photos/first-meet-3.jpg", alt: "Alivia beneath a large tree on a sunlit campus road, taking a photo" },
        ],
      },
      {
        text: "What started as two people crossing paths on campus soon blossomed into a beautiful journey of its own. From little dates and visits across cities, we slowly became each other's favourite adventure. Two worlds came together — the Garhwal hills and the Bengal rivers — and found a home in each other.",
        layout: "arches",
        photos: [
          { src: "images/photos/convocation-1.jpg", alt: "Manish and Alivia in a car selfie on convocation day, Alivia in a blue stole" },
          { src: "images/photos/convocation-2.jpg", alt: "Manish and Alivia in a car selfie on convocation day, Manish in a red stole", position: "77% 50%" },
          { src: "images/photos/convocation-3.jpg", alt: "Manish and Alivia at IDC, Alivia holding her degree folder" },
          { src: "images/photos/convocation-4.jpg", alt: "Manish and Alivia outside Convocation Hall at IIT Bombay", position: "8% 50%" },
        ],
      },
    ],
  },

  // Milestones ("Every little step led to this"). Hidden while captions are being written:
  // change showGallery to true to put the section back on the site.
  showGallery: true,

  // The photo gallery is hidden until you add at least one photo (same format as above).
  // Captions come from the numbered file names in pics/. Edit them freely; use "" to show no caption.
  // position moves the crop when a face is cut off: "65% 50%" shifts it right (left/right, then up/down).
  gallery: [
    { src: "images/photos/milestone-01.jpg", alt: "Manish and Alivia smiling in a selfie at night", caption: "First date in Bombay" },
    { src: "images/photos/milestone-02.jpg", alt: "Manish and Alivia sitting together in a cafe", caption: "In campus cafe", position: "47% 50%" },
    { src: "images/photos/milestone-03.jpg", alt: "Alivia and Manish at a prom photo booth", caption: "Prom night" },
    { src: "images/photos/milestone-04.jpg", alt: "Alivia and Manish smiling in a selfie in Manish's lab", caption: "in Manish's dept", position: "79% 50%" },
    { src: "images/photos/milestone-05.jpg", alt: "Alivia standing on a sunlit campus path in front of her department", caption: "Alivia's dept" },
    { src: "images/photos/milestone-06.jpg", alt: "Manish kissing Alivia on the forehead above the Mumbai skyline at night", caption: "Mumbai 2023" },
    { src: "images/photos/milestone-07.jpg", alt: "Alivia and Manish in a selfie in front of apartment towers", caption: "Bangalore 2024", position: "66% 50%" },
    { src: "images/photos/milestone-08.jpg", alt: "Alivia and Manish in a selfie on a lawn, both in yellow and orange", caption: "Manish's first Kolkata visit", position: "56% 50%" },
    { src: "images/photos/milestone-09.jpg", alt: "Manish and Alivia in a selfie with green hills behind them", caption: "Alivia's first Dehradun visit" },
    { src: "images/photos/milestone-10.jpg", alt: "Manish and Alivia in sunglasses at an outdoor concert ground", caption: "Linkin Park concert 2025" },
    { src: "images/photos/milestone-11.jpg", alt: "Manish and Alivia on Alivia's 27th birthday", caption: "Alivia's 27th birthday" },
    { src: "images/photos/milestone-12.jpg", alt: "Manish and Alivia smiling together outdoors", caption: "Before proposing to her" },
    { src: "images/photos/milestone-13.jpg", alt: "Alivia showing her ring beside Manish by the water at night", caption: "After proposing to her", position: "66% 50%" },
    { src: "images/photos/milestone-14.jpg", alt: "Manish and Alivia in Mussoorie", caption: "Mussoorie 2026" },
    { src: "images/photos/milestone-15.jpg", alt: "Manish and Alivia in Maldevta", caption: "in Garhwali attire, Maldevta" },
    { src: "images/photos/milestone-16.jpg", alt: "Alivia and Manish seated on a sofa before a floral backdrop at their engagement", caption: "Our engagement", position: "48% 50%" },
    { src: "images/photos/milestone-17.jpg", alt: "Manish taking a selfie by a lake while Alivia raises her hand into the frame", caption: "Goofiness in second nature" },
    { src: "images/photos/milestone-18.jpg", alt: "Manish and Alivia on a hike in Munnar", caption: "Munnar hike" },
    { src: "images/photos/milestone-19.jpg", alt: "Manish in yellow and Alivia in a navy sari at her aiburobhaat", caption: "Aiburobhaat" },
    { src: "images/photos/milestone-20.jpg", alt: "Manish and Alivia in a selfie in front of a white temple", caption: "Manish's first durga puja" },
    { src: "images/photos/milestone-21.jpg", alt: "Manish and Alivia in festive Bengali dress beside a pool", caption: "Durga puja at home" },
    { src: "images/photos/milestone-22.jpg", alt: "Manish and Alivia at their pre-wedding shoot", caption: "Latest date" },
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
    { id: "lunch", show: false, date: "2027-01-23", title: "Lunch", time: "12:00", onwards: true, durationHours: 2, venue: "utalika", dressCode: "", sides: ["groom", "bride"], rsvp: false },
    { id: "baraat", show: false, date: "2027-01-23", title: "Baraat arrives", time: "16:30", onwards: true, durationHours: 2, venue: "utalika", dressCode: "", sides: ["groom", "bride"], rsvp: false },
    { id: "wedding", date: "2027-01-23", title: "Wedding", time: "18:30", durationHours: 4, venue: "utalika", place: "Celebration Terrace, 3rd floor",
      note: "Dinner and the post-wedding reception follow in the Royal Pavilion Hall.",
      dressCode: "Come in your best Indian attire", sides: ["groom", "bride"] },
    { id: "reception", date: "2027-01-27", title: "Reception", time: "19:00", durationHours: 3, venue: "swayambhu", dressCode: "TODO", sides: ["groom", "bride"] },
  ],

  // Shown under the events as "Where to stay".
  travel: {
    // { name: "", city: "", sides: ["groom"], address: "", phone: "", mapUrl: "", embedUrl: "", note: "" }
    // embedUrl shows a small map beside the name. Leave sides out to show the hotel to everyone.
    hotels: [
      { name: "Hotel Sawood International", city: "Kolkata",
        mapUrl: "https://maps.app.goo.gl/Gix7jjHdmZEs8koq5",
        embedUrl: "https://www.google.com/maps?q=Hotel+Sawood+International,+Kolkata&z=15&output=embed" },
    ],
  },

  // Each place gets a Google Maps link built from its name.
  places: [
    { city: "Kolkata", items: [
      { name: "Victoria Memorial", note: "The city's marble landmark, with a museum and gardens." },
      { name: "Prinsep Ghat, Kolkata", label: "Prinsep Ghat & Howrah Bridge", note: "A riverside promenade on the Hooghly, lovely around sunset. Howrah Bridge, the great steel symbol of the city, is a short drive or boat ride upriver." },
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
      { name: "Mukesh Dhasmana", role: "Brother", phone: "916395349951" },
      { name: "Sateshwar Prasad Dhasmana", role: "Father", phone: "918273061240" },
    ],
    bride: [
      { name: "Debiprasad Bhakta", role: "Brother", phone: "919091521599" },
      { name: "Amitabha Chaudhuri", role: "Father", phone: "919434102617" },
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
