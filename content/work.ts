// Everything Omid makes lives here. Add a photograph series, a T-shirt or a new app
// by appending an entry: it shows up on the Featured carousel (if `featured`), the
// All Apps index and gets its own page at /work/<slug>.

export type Discipline = "Apps" | "Photography" | "Apparel";

export type Credit = { name: string; username: string };

export type Work = {
  slug: string;
  title: string;
  discipline: Discipline;
  year: number;
  /** Short category badge for quick scanning from Instagram. */
  category?: string;
  /** One line, shown on cards and the index. */
  line: string;
  /** A short paragraph for the project page. */
  summary: string;
  highlights: string[];
  platforms?: string;
  /** Square artwork (app icon, garment flat, etc.) in /public. */
  mark?: string;
  /** Wide atmosphere image in /public. */
  cover: string;
  /** CSS object-position class for optimal focal framing. */
  coverPosition?: string;
  coverCredit?: Credit;
  /** Direct App Store link for 1-tap download from Instagram bio. */
  appStore?: string;
  /** Companion website, if one exists. */
  site?: { label: string; href: string };
  featured?: boolean;
};

export const work: Work[] = [
  {
    slug: "elham",
    title: "Elham",
    discipline: "Apps",
    year: 2026,
    category: "Photography",
    line: "Turn a camera roll into a post.",
    summary:
      "You do not need a better camera. Elham picks your strongest shots, checks the set for mood and order, and gets a post ready in under a minute so you stop overthinking and publish.",
    highlights: [
      "Instant second opinion on your strongest shots and carousel order",
      "Visual critique for balance, colour tone and crop",
      "Try a sample set or your own photos in 60 seconds, no sign-up",
      "Photos stay private on your iPhone",
    ],
    platforms: "iPhone",
    mark: "/apps/elham.png",
    cover: "/photos/elham.jpg",
    coverPosition: "object-[50%_58%]",
    appStore: "https://apps.apple.com/app/id6841548640",
    site: { label: "Visit Elham site", href: "https://elham-app-jramini12s-projects.vercel.app" },
    featured: true,
  },
  {
    slug: "hearth",
    title: "Hearth",
    discipline: "Apps",
    year: 2026,
    category: "Reading Room",
    line: "A quiet dark room for your EPUB and PDF books.",
    summary:
      "Pull the brass chain to switch on the lamp, flick the lighter to light a crackling brick fireplace, and settle into your own books with zero glare or feeds. Six laid paper tones, eight book typefaces, notebooks and a turntable on the bottom shelf.",
    highlights: [
      "Read your own EPUB and PDF books by warm lamplight and firelight",
      "Pull the brass chain, flick the Zippo lighter and tend the fire",
      "Six laid paper tones, eight typefaces and a vinyl turntable crate",
      "No account, no ads, everything stays private on your device",
    ],
    platforms: "iPhone, iPad",
    mark: "/apps/hearth.png",
    cover: "/photos/hearth.jpg",
    coverPosition: "object-[50%_55%]",
    appStore: "https://apps.apple.com/app/id6844985492",
    site: { label: "Visit Hearth site", href: "https://hearth-site-two.vercel.app" },
    featured: true,
  },
  {
    slug: "kit-universe",
    title: "Kit Universe",
    discipline: "Apps",
    year: 2026,
    category: "Football Shirts",
    line: "Your shirts deserve a showroom, not a drawer.",
    summary:
      "Take one photo of a football shirt. Kit Universe cuts it out cleanly onto archival paper, catalogues every detail from nameset and patches to where you wore it, and puts your collection in a 3D showroom.",
    highlights: [
      "Automatic shirt cut-outs from a single photo",
      "Interactive 3D showroom to browse your own collection",
      "Auto-detected sets, world map and collection stats",
      "Works offline, with spreadsheet import and CSV export",
    ],
    platforms: "iPhone",
    mark: "/apps/kit-universe.png",
    cover: "/photos/kit-universe-drawer.jpg",
    coverPosition: "object-[50%_46%]",
    appStore: "https://apps.apple.com/app/id6804428517",
    site: { label: "Visit Kit Universe site", href: "https://kit-universe-site-jramini12s-projects.vercel.app" },
    featured: true,
  },
  {
    slug: "away-day",
    title: "Away Day",
    discipline: "Apps",
    year: 2026,
    category: "Football Travel",
    line: "Weekend European football trips, matches first.",
    summary:
      "Pick a weekend, see every fixture across Europe that fits it, and stack a real trip with flights, hotels and matchday logistics in one place. Once you can see yourself in the stands, booking it is the easy part.",
    highlights: [
      "Search by weekend first across Europe’s top leagues",
      "Compare real return flights, stays and double-header routes",
      "Club guides, stadium transport and matchday tips built in",
      "Built for weekenders chasing floodlights, not spreadsheets",
    ],
    platforms: "iPhone",
    mark: "/apps/away-day.png",
    cover: "/photos/away-day.jpg",
    coverPosition: "object-[50%_72%]",
    appStore: "https://apps.apple.com/app/id6843848412",
    site: { label: "awaydayfootball.com", href: "https://awaydayfootball.com" },
    featured: true,
  },
  {
    slug: "flick",
    title: "Flick",
    discipline: "Apps",
    year: 2026,
    category: "Photo Cleaner",
    line: "Clean photos two minutes at a time.",
    summary:
      "Nobody wants to clear 14,000 photos in one sitting. Flick deals your camera roll like a deck of cards in bite-sized sprints. Start with 15 while the kettle boils, swipe left to bin, right to keep, and empty the bin in one tap.",
    highlights: [
      "Start with 15: two-minute sprints instead of an endless backlog",
      "Swipe left to bin, right to keep, up to favourite",
      "Reviewable bin with one-tap batch delete and space reclaimed",
      "Everything stays on your iPhone",
    ],
    platforms: "iPhone",
    mark: "/apps/flick.png",
    cover: "/photos/flick.jpg",
    coverPosition: "object-center",
    coverCredit: { name: "Annie Spratt", username: "anniespratt" },
    appStore: "https://apps.apple.com/app/id6819374958",
    site: { label: "Visit Flick site", href: "https://flick-site-five.vercel.app" },
    featured: true,
  },
  {
    slug: "posted",
    title: "Posted for Two",
    discipline: "Apps",
    year: 2026,
    category: "Shared Home",
    line: "A shared home for two. No scoreboards.",
    summary:
      "See your home together in one living cutaway: rooms fade quietly when chores wait and bloom back to colour the moment either of you ticks one off. No points, no keeping score, just thanks, plus a tiny first step when a job feels too big.",
    highlights: [
      "A living house that reflects what needs attention today",
      "No points or scoreboards, just quiet hand-offs and thanks",
      "Break dreaded chores into one tiny first step to get moving",
      "iPhone, iPad, Mac, Apple Watch and widgets synced privately via iCloud",
    ],
    platforms: "iPhone, iPad, Mac, Apple Watch",
    mark: "/apps/posted.png",
    cover: "/photos/posted-home.jpg",
    coverPosition: "object-[50%_62%]",
    appStore: "https://apps.apple.com/app/id6817521511",
    site: { label: "Visit Posted for Two site", href: "https://posted-for-two.vercel.app" },
    featured: true,
  },
  {
    slug: "pocket-xi",
    title: "Pocket XI",
    discipline: "Apps",
    year: 2026,
    category: "Football Cards",
    line: "Scan football cards into a pocket binder.",
    summary:
      "Point your camera at a football card to auto-crop, straighten and log player, club and set in seconds. Keep your whole collection searchable in your pocket instead of stuffed in shoeboxes.",
    highlights: [
      "Instant camera scanner that crops and identifies cards",
      "Organised binder by club, season, rarity and set",
      "Search your collection offline at swaps and fairs",
      "Companion guides and checklists on footballcardscollection.com",
    ],
    platforms: "iPhone",
    mark: "/apps/pocket-xi.png",
    cover: "/photos/pocket-xi.jpg",
    coverPosition: "object-center",
    coverCredit: { name: "Alex Simpson", username: "m_simpsan" },
    appStore: "https://apps.apple.com/app/id6818995641",
    site: { label: "footballcardscollection.com", href: "https://footballcardscollection.com" },
    featured: true,
  },
  {
    slug: "dpsi-law",
    title: "DPSI Law",
    discipline: "Apps",
    year: 2026,
    category: "Exam Prep",
    line: "Exam prep for UK legal interpreters.",
    summary:
      "Built for UK candidates preparing for the Diploma in Public Service Interpreting, Law option. Spaced-repetition flashcards for legal vocabulary in any language pair, courtroom dialogue to rehearse out loud, and steady daily practice.",
    highlights: [
      "Flashcards scheduled by spaced repetition",
      "Any language pair, with your own terms and context",
      "Speaking drills for courtroom and police station dialogue",
      "Built specifically around the DPSI Law exam",
    ],
    platforms: "iPhone",
    mark: "/apps/dpsi-law.png",
    cover: "/photos/dpsi-law.jpg",
    coverPosition: "object-center",
    coverCredit: { name: "Chris Bischoff", username: "cbischoff" },
    appStore: "https://apps.apple.com/app/id6759697681",
    site: { label: "dpsilaw.com", href: "https://dpsilaw.com" },
    featured: true,
  },
  {
    slug: "watchkeeper",
    title: "Watchkeeper",
    discipline: "Apps",
    year: 2026,
    category: "Exam Prep",
    line: "Day Skipper theory and COLREGs, studied visually.",
    summary:
      "Study for Day Skipper shorebased theory by watching how lights, buoys, foghorns, tides and compasses behave. Orbit 3D vessels at night to learn their lights, then test yourself with timed mock papers. It all works offline with no account.",
    highlights: [
      "Orbit 28 vessels in 3D and watch their light sectors switch on and off",
      "Flashing IALA buoys for Region A and Region B, plus foghorn signals",
      "Drag a live tidal curve and practise worked compass conversions",
      "210 practice questions and timed Paper 1 mock exams, fully offline",
    ],
    platforms: "iPhone, iPad",
    mark: "/apps/watchkeeper.png",
    cover: "/photos/watchkeeper.jpg",
    coverPosition: "object-center",
    appStore: "https://apps.apple.com/app/id6847372028",
    featured: true,
  },
  {
    slug: "legato",
    title: "Legato",
    discipline: "Apps",
    year: 2026,
    category: "Piano Lessons",
    line: "Piano lessons that hear you play.",
    summary:
      "Put your iPhone on the music stand and play the piano you already have. Legato hears each note through the microphone or reads it from a MIDI keyboard, and the song waits until you find the right key. Start at middle C, or pick a song from Apple Music and Legato writes out the tune at your level.",
    highlights: [
      "Lessons start at middle C with one hand and add a little each time",
      "Pick an Apple Music song and Legato writes out the tune at the level you choose",
      "Slow a song down and loop the bar that trips you up",
      "Switch between falling notes and real sheet music, with no account and no ads",
    ],
    platforms: "iPhone",
    mark: "/apps/legato.png",
    cover: "/photos/legato.jpg",
    coverPosition: "object-[72%_50%]",
    appStore: "https://apps.apple.com/app/id6823665018",
    site: { label: "Visit Legato site", href: "https://legato-site-zeta.vercel.app" },
    featured: true,
  },
];

export const disciplines: Discipline[] = ["Apps", "Photography", "Apparel"];

export const featured = work.filter((w) => w.featured);

export function getWork(slug: string) {
  return work.find((w) => w.slug === slug);
}
