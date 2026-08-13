// images.js — central map of every image used on the site.
// Every URL below is a real, freely-licensed photo served directly from
// Unsplash's CDN (images.unsplash.com/photo-<id>), not a placeholder
// service — chosen to actually match each room/exterior style. Swap any
// entry for your own licensed photography whenever you're ready; nothing
// else in the codebase needs to change.

const unsplash = (id, w = 1600, h = 1000) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

export const images = {
  heroVilla: unsplash("1580587771525-78b9dba3b914", 1920, 1080),
  aboutHouse: unsplash("1613490493576-7fde63acd811", 1000, 1200),

  exterior: {
    modernVilla: unsplash("1600596542815-ffad4c1539a9", 900, 700),
    glassHouse: unsplash("1512917774080-9991f1c4c750", 900, 700),
    luxuryMansion: unsplash("1531971589569-0d9370cbe1e5", 900, 700),
    farmHouse: unsplash("1591474200742-8e512e6f98f8", 900, 700),
    woodHouse: unsplash("1582268611958-ebfd161ef9cf", 900, 700),
    mountainHouse: unsplash("1613977257592-4871e5fcd7c4", 900, 700),
  },

  interior: {
    livingRoom: unsplash("1600210491892-03d54c0aaf87", 900, 700),
    kitchen: unsplash("1638886043487-72d203fa66b6", 900, 700),
    bedroom: unsplash("1562438668-bcf0ca6578f0", 900, 700),
    bathroom: unsplash("1638799869566-b17fa794c4de", 900, 700),
    diningRoom: unsplash("1596205030734-7f2bb470ef09", 900, 700),
    studyRoom: unsplash("1611095210561-67f0832b1ca3", 900, 700),
  },

  rooms: {
    livingRoomHero: unsplash("1583847268964-b28dc8f51f92", 1600, 1000),
    kitchenHero: unsplash("1683629357963-adf2b1fa9ad9", 1600, 1000),
    bedroomHero: unsplash("1640109478916-f445f8f19b11", 1600, 1000),
    bathroomHero: unsplash("1677553512940-f79af72efd1b", 1600, 1000),
    gardenHero: unsplash("1761024300151-eed15857ea31", 1600, 1000),
    parkingHero: unsplash("1678728994157-0bcb3309200f", 1600, 1000),
  },

  gallery: [
    { src: unsplash("1613977257365-aaae5a9817ff", 900, 900), caption: "Front facade at golden hour" },
    { src: unsplash("1618221195710-dd6b41faaea6", 900, 900), caption: "Living room fireplace corner" },
    { src: unsplash("1632583824020-937ae9564495", 900, 900), caption: "Kitchen island counter" },
    { src: unsplash("1512918728675-ed5a9ecdebfd", 900, 900), caption: "Primary bedroom nightstand" },
    { src: unsplash("1662624914003-9bb2095ca7a0", 900, 900), caption: "Rain shower bathroom" },
    { src: unsplash("1660936562796-bb5a8b0896c5", 900, 900), caption: "Garden fountain and path" },
    { src: unsplash("1624910985754-4a6ed65ae3f6", 900, 900), caption: "Covered two-car garage" },
    { src: unsplash("1631048501619-a27088a3bb70", 900, 900), caption: "Dining area, open to the kitchen" },
    { src: unsplash("1704775721959-dd68315cc5d5", 900, 900), caption: "Courtyard fountain at dusk" },
  ],
};
