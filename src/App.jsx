import React, { useState, useEffect, useRef } from "react";
import {
  MapPin,
  Clock,
  Sparkles,
  Coffee,
  ArrowUpRight,
  Menu,
  X,
  Maximize2,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Images,
  ListOrdered,
  Star,
  MessageCircle,
  Mail,
} from "lucide-react";

const WHATSAPP_NUMBER = "6285725272734";
const EMAIL_ADDRESS = "Fluxofjoe@gmail.com";

function InstagramIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const MENU_ITEMS = [
  {
    id: 1,
    indexLabel: "★",
    eyebrow: "Bright / Playful / Fresh",
    name: "Sunset Pop",
    tagline: "Sunset Vibes in a Cup",
    description:
      "Bold espresso, kesegaran jeruk pilihan, dan secret foam creamy untuk sore hari.",
    ingredients: ["Bold Coffee", "Fresh Orange", "Secret Foam"],
    visualBg: "#f4b46b",
    image: "/image/Signature Menu/sunset-pop.png",
  },
  {
    id: 2,
    indexLabel: "★",
    eyebrow: "Citrusy / Zesty / Bold",
    name: "Orange Pop",
    tagline: "Orange Meets Cloudy Foam",
    description:
      "Kesegaran perasan jeruk pilihan berpadu secret cream foam yang lembut.",
    ingredients: ["Fresh Orange", "Secret Cream Foam"],
    visualBg: "#f8d46d",
    image: "/image/Signature Menu/orange-pop.png",
  },
  {
    id: 3,
    indexLabel: "★",
    eyebrow: "Comfort / Curious / Smooth",
    name: "Corn Star",
    tagline: "Sweet Meets Cheese",
    description:
      "Sensasi 'jasuke' dalam minuman creamy, gurih keju, dan manis yang pas.",
    ingredients: ["Sweet Corn", "Creamy Milk", "Cheese Cream"],
    visualBg: "#9ebbd7",
    image: "/image/Signature Menu/cornstar.png",
  },
];

const ARCHIVE_TABS = [
  { id: "all", label: "All notes / 08" },
  { id: "crew", label: "Behind the bar" },
  { id: "popup", label: "Pop-up moments" },
  { id: "street", label: "Street notes" },
];

const DOKUMENTASI_ITEMS = [
  {
    id: 1,
    category: "street",
    scribble: "UNIT / 001",
    code: "01—08",
    tag: "UNIT SALATIGA",
    title: "Bajaj Bar Operasional",
    description:
      "Konsep street coffee bajaj sejak 15 Mei 2026 di Jl. Yos Sudarso, Cungkup.",
    bgTone: "#0f1fa8",
    image: "/image/Hero & Unit Bajaj/Foto Unit saat operasional.PNG",
  },
  {
    id: 2,
    category: "crew",
    scribble: "CREW / 002",
    code: "02—08",
    tag: "BEHIND THE BAR",
    title: "Barista & Pelayanan",
    description:
      "Keseimbangan kualitas produk dan pelayanan ramah di setiap racikan.",
    bgTone: "#facc15",
    image: "/image/Event Popup/PASAR WANGI/Event.png",
  },
  {
    id: 3,
    category: "crew",
    scribble: "CUP / 003",
    code: "03—08",
    tag: "CREW & CUP",
    title: "Cup & Tim FLUX",
    description:
      "Dokumentasi gelas dan tim FLUX bersama pelanggan di lapangan.",
    bgTone: "#d9232e",
    image: "/image/Logo & Identitas/CUP-FLUX.png",
  },
  {
    id: 4,
    category: "popup",
    scribble: "POP-UP / 004",
    code: "04—08",
    tag: "EVENT POP-UP",
    title: "Layout Bajaj Event",
    description: "Penataan unit bajaj untuk kebutuhan kegiatan dan kolaborasi.",
    bgTone: "#0f1fa8",
    image: "/image/Event Popup/PASAR WANGI/S.png",
  },
  {
    id: 5,
    category: "street",
    scribble: "NIGHT / 005",
    code: "05—08",
    tag: "NIGHT VIBES",
    title: "Suasana Nongkrong Malam",
    description:
      "Momen santai sore hingga tengah malam bersama teman di spot Cungkup.",
    bgTone: "#facc15",
    image: "/image/Dokumentasi Operasional & Suasana/Pelanggan2.png",
  },
  {
    id: 6,
    category: "crew",
    scribble: "BREW / 006",
    code: "06—08",
    tag: "FRESH BREW",
    title: "Racikan Kopi & Non-Kopi",
    description:
      "Proses penyeduhan langsung dari dalam bar bajaj dengan bahan pilihan.",
    bgTone: "#d9232e",
    image: "/image/Signature Menu/Klepon.jpeg",
  },
  {
    id: 7,
    category: "popup",
    scribble: "COLLAB / 007",
    code: "07—08",
    tag: "COMMUNITY",
    title: "Temu & Kolaborasi",
    description:
      "Ruang terbuka untuk bertukar cerita, ide, dan karya bareng komunitas.",
    bgTone: "#0f1fa8",
    image: "/image/Event Popup/TODEA GARDEN & EATERY/F.png",
  },
  {
    id: 8,
    category: "street",
    scribble: "SPOT / 008",
    code: "08—08",
    tag: "STREET SPOT",
    title: "Sudut Jalan Yos Sudarso",
    description:
      "Kehadiran FLUX StreetCoffee yang menyatu dengan ritme jalanan Salatiga.",
    bgTone: "#facc15",
    image: "/image/Dokumentasi Operasional & Suasana/Sudut-Flux.png",
  },
];

const MENU_BOOK_PAGES = [
  {
    id: "spread-coffee",
    tabTitle: "COFFEE",
    pageNumber: "01",
    footerNote: "In Every Motion Flux Get A Notion • FLUX Coffee",
    left: {
      badge: "COFFEE",
      heading: "COFFEE SERIES (1/2)",
      subtitle: "Racikan kopi pilihan di street bar FLUX Salatiga.",
      items: [
        { name: "PALM SUGAR", price: "22K", meta: "Coffee Series" },
        { name: "POP CORN", price: "25K", meta: "Coffee Series" },
        { name: "KLEPON", price: "25K", meta: "Coffee Series" },
        { name: "VANILA", price: "22K", meta: "Coffee Series" },
        { name: "DAILYSCOTCH", price: "22K", meta: "Coffee Series" },
        { name: "DOLCE CAFE", price: "22K", meta: "Coffee Series" },
      ],
    },
    right: {
      badge: "COFFEE",
      heading: "COFFEE SERIES (2/2)",
      subtitle: "Varian rasa creamy, nutty, dan bold untuk harian.",
      items: [
        { name: "PISTACHIO", price: "22K", meta: "Coffee Series" },
        { name: "HAZELNUT", price: "22K", meta: "Coffee Series" },
        { name: "RUM", price: "22K", meta: "Coffee Series" },
        { name: "CREAM CHEESE", price: "22K", meta: "Coffee Series" },
        { name: "CARAMEL", price: "22K", meta: "Coffee Series" },
        { name: "DIRTY MATCHA", price: "25K", meta: "Coffee Series" },
      ],
    },
  },
  {
    id: "spread-non-coffee",
    tabTitle: "NON COFFEE",
    pageNumber: "02",
    footerNote: "In Every Motion Flux Get A Notion • FLUX Coffee",
    left: {
      badge: "NON COFFEE",
      heading: "NON COFFEE SERIES (1/2)",
      subtitle: "Pilihan matcha, red velvet, dan cokelat tanpa kopi.",
      items: [
        { name: "MATCHA", price: "23K", meta: "Non Coffee" },
        { name: "MATCHA PISTACHIO", price: "25K", meta: "Non Coffee" },
        { name: "REDVELVET", price: "23K", meta: "Non Coffee" },
        { name: "CHOCOLATE", price: "23K", meta: "Non Coffee" },
        { name: "CHOCO PISTACHIO", price: "25K", meta: "Non Coffee" },
        { name: "CHOCO RUM", price: "25K", meta: "Non Coffee" },
      ],
    },
    right: {
      badge: "NON COFFEE",
      heading: "NON COFFEE SERIES (2/2)",
      subtitle: "Varian cokelat gurih creamy penutup seri non-coffee.",
      items: [{ name: "CHOCO CHEESE", price: "25K", meta: "Non Coffee" }],
    },
  },
  {
    id: "spread-refreshment",
    tabTitle: "REFRESHMENT",
    pageNumber: "03",
    footerNote: "In Every Motion Flux Get A Notion • FLUX Coffee",
    left: {
      badge: "REFRESHMENT",
      heading: "REFRESHMENT SERIES",
      subtitle: "Kesegaran espresso, soda, buah, dan citrus.",
      items: [
        {
          name: "HYPERTONIC",
          price: "25K",
          meta: "Espresso, Soda, Lemon, Lychee",
        },
        {
          name: "TRIPLE PEACH",
          price: "25K",
          meta: "Espresso, Orange Juice, Peach",
        },
        {
          name: "BLACK LEMONADE",
          price: "23K",
          meta: "Espresso, Caramel, Lemon",
        },
      ],
    },
    right: {
      badge: "REFRESHMENT • CATATAN",
      heading: "SPARKLING & CITRUS",
      subtitle: "Diracik fresh untuk menemani sore hingga malam di Salatiga.",
      items: [],
      emptyNote:
        "Semua varian Refreshment menggunakan espresso pilihan dengan perpaduan soda, buah, dan citrus yang menyegarkan.",
    },
  },
  {
    id: "spread-tea-based",
    tabTitle: "TEA BASED",
    pageNumber: "04",
    footerNote: "In Every Motion Flux Get A Notion • FLUX Coffee",
    left: {
      badge: "TEA BASED",
      heading: "TEA BASED SERIES",
      subtitle: "Racikan teh hitam segar dengan sentuhan buah.",
      items: [
        {
          name: "LECYMONADE",
          price: "20K",
          meta: "Black Tea, Lychee, Lemon",
        },
        {
          name: "CLIFF",
          price: "20K",
          meta: "Black Tea, Lychee, Peach",
        },
        {
          name: "LYCHEE",
          price: "18K",
          meta: "Black Tea, Lychee",
        },
        {
          name: "PEACH",
          price: "18K",
          meta: "Black Tea, Peach",
        },
      ],
    },
    right: {
      badge: "TEA BASED • CATATAN",
      heading: "BLACK TEA INFUSION",
      subtitle: "Pilihan ringan non-kopi berbahan dasar daun teh hitam.",
      items: [],
      emptyNote:
        "Perpaduan seduhan black tea aromatik dengan buah leci, persik, dan perasan lemon segar.",
    },
  },
  {
    id: "spread-klasik-espresso",
    tabTitle: "KLASIK ESPRESSO",
    pageNumber: "05",
    footerNote: "In Every Motion Flux Get A Notion",
    left: {
      badge: "KLASIK ESPRESSO",
      heading: "KLASIK ESPRESSO",
      subtitle: "Karakter klasik kopi hitam dan susu espresso.",
      items: [
        { name: "AMERICANO", price: "18K", meta: "Klasik Espresso" },
        { name: "LATTE", price: "20K", meta: "Klasik Espresso" },
        { name: "CAPPUCINO", price: "20K", meta: "Klasik Espresso" },
        { name: "MOCHACCINO", price: "25K", meta: "Klasik Espresso" },
      ],
    },
    right: {
      badge: "KLASIK ESPRESSO • CATATAN",
      heading: "CLASSIC BAR ROAST",
      subtitle: "Menu klasik harian dari bar bajaj FLUX Coffee.",
      items: [],
      emptyNote:
        "Tersedia dalam penyajian dingin maupun hangat langsung dari street bar FLUX Salatiga.",
    },
  },
];

const MOBILE_MENU_SHEETS = MENU_BOOK_PAGES.flatMap((spread, spreadIndex) =>
  [
    {
      key: `${spread.id}-left`,
      spreadIndex,
      tabTitle: spread.left.badge,
      heading: spread.left.heading,
      subtitle: spread.left.subtitle,
      items: spread.left.items,
      surfaceTone: "cream",
      footerNote: spread.footerNote,
    },
    {
      key: `${spread.id}-right`,
      spreadIndex,
      tabTitle: spread.right.badge,
      heading: spread.right.heading,
      subtitle: spread.right.subtitle,
      items: spread.right.items,
      surfaceTone: "white",
      footerNote: spread.footerNote,
    },
  ].filter((sheet) => sheet.items.length > 0),
);

const toPublicImgSrc = (relativeFromPublicImage) =>
  encodeURI(`/image/${relativeFromPublicImage}`);

const buildFourGridPagesForChapter = ({
  chapterKey,
  chapterLabel,
  chapterTitle,
  ribbonTone,
  pages,
}) => {
  return pages.map((pageItem, pageIdx) => {
    const photos = (pageItem.photos || [])
      .slice(0, 4)
      .map((photoItem, slotIdx) => {
        const badgeText = photoItem.badge || `${pageIdx + 1}.${slotIdx + 1}`;
        return {
          id: `${chapterLabel.replace(/\s+/g, "-")}-P${pageIdx + 1}-${slotIdx + 1}`,
          badge: badgeText,
          src: toPublicImgSrc(photoItem.path),
          caption:
            photoItem.caption ||
            `${chapterTitle} • Hal ${pageIdx + 1} (${badgeText})`,
        };
      });

    return {
      id: `${chapterKey}-page-${pageIdx + 1}`,
      chapterKey,
      chapterLabel,
      chapterTitle,
      pageInChapter: pageIdx + 1,
      totalInChapter: pages.length,
      ribbonTone,
      subtitle: pageItem.subtitle,
      photos,
    };
  });
};

const CHAPTER_1_PAGES = buildFourGridPagesForChapter({
  chapterKey: "ch-1",
  chapterLabel: "CHAPTER I",
  chapterTitle: "Team's Flux",
  ribbonTone: "red",
  pages: [
    {
      subtitle: "Halaman 1 / 4 • Kekompakan tim dan kru di balik bar FLUX.",
      photos: [
        {
          badge: "★★★",
          path: "Dokumentasi Operasional & Suasana/Tim1(1).png",
          caption: "Tim1.png • Team's Flux",
        },
        {
          badge: "★★★",
          path: "Dokumentasi Operasional & Suasana/Tim2.png",
          caption: "Tim2.png • Team's Flux",
        },
        {
          badge: "★★★",
          path: "Dokumentasi Operasional & Suasana/Tim3(3).png",
          caption: "Tim3.png • Team's Flux",
        },
        {
          badge: "★★★",
          path: "Dokumentasi Operasional & Suasana/Tim4.png",
          caption: "Tim4.png • Team's Flux",
        },
      ],
    },
    {
      subtitle: "Halaman 2 / 4 • Persiapan racikan dan ritme kerja tim.",
      photos: [
        {
          badge: "★★★",
          path: "Dokumentasi Operasional & Suasana/Tim5.png",
          caption: "Tim5.png • Team's Flux",
        },
        {
          badge: "★★★",
          path: "Dokumentasi Operasional & Suasana/Barista.jpg",
          caption: "Barista.jpg • Team's Flux",
        },
        {
          badge: "★★★",
          path: "Dokumentasi Operasional & Suasana/Foto Crew.JPG",
          caption: "Foto Crew.JPG • Team's Flux",
        },
        {
          badge: "★★★",
          path: "Dokumentasi Operasional & Suasana/Foto Produk Cup dengan crew.jpg",
          caption: "Foto Produk Cup dengan crew.jpg • Team's Flux",
        },
      ],
    },
    {
      subtitle: "Halaman 3 / 4 • Momen santai dan kebersamaan kru FLUX.",
      photos: [
        {
          badge: "★★★",
          path: "Event Popup/PASAR WANGI/PW4.png",
          caption: "Pelanggan.PNG • Team's Flux",
        },
        {
          badge: "★★★",
          path: "Dokumentasi Operasional & Suasana/Tim3(4).png",
          caption: "Pelanggan (2).PNG • Team's Flux",
        },
        {
          badge: "★★★",
          path: "Logo & Identitas/Logo dan Bendera Flux.png",
          caption: "Pelanggan (3).PNG • Team's Flux",
        },
        {
          badge: "★★★",
          path: "Dokumentasi Operasional & Suasana/malam.png",
          caption: "malam.png • Team's Flux",
        },
      ],
    },
    {
      subtitle: "Halaman 4 / 4 • Energi gerak tim menemani tiap langkah.",
      photos: [
        {
          badge: "★★★",
          path: "Dokumentasi Operasional & Suasana/Foto Alat dan Bar.PNG",
          caption: "Foto Alat dan Bar.PNG • Team's Flux",
        },
        {
          badge: "★★★",
          path: "Dokumentasi Operasional & Suasana/Foto Menu.jpg",
          caption: "Foto Menu.jpg • Team's Flux",
        },
        {
          badge: "★★★",
          path: "Dokumentasi Operasional & Suasana/Sudut-Flux.png",
          caption: "Sudut-Flux.png • Team's Flux",
        },
        {
          badge: "★★★",
          path: "Hero & Unit Bajaj/Foto Crew dan Bajaj.JPG",
          caption: "Foto Crew dan Bajaj.JPG • Team's Flux",
        },
      ],
    },
  ],
});

const CHAPTER_2_PAGES = buildFourGridPagesForChapter({
  chapterKey: "ch-2",
  chapterLabel: "CHAPTER II",
  chapterTitle: "Pop-Up Event",
  ribbonTone: "yellow",
  pages: [
    {
      subtitle: "Halaman 1 / 4 • Dokumentasi Pop-Up Event Pasar Wangi.",
      photos: [
        { badge: "★★★", path: "Event Popup/PASAR WANGI/PW2.png" },
        { badge: "★★★", path: "Event Popup/PASAR WANGI/Barista.png" },
        {
          badge: "★★★",
          path: "Event Popup/PASAR WANGI/Event.png",
        },
        { badge: "★★★", path: "Event Popup/PASAR WANGI/PW5.png" },
      ],
    },
    {
      subtitle: "Halaman 2 / 4 • Dokumentasi Pop-Up Event Warung Kinasih.",
      photos: [
        { badge: "★★★", path: "Event Popup/WARUNG KINASIH/C.png" },
        { badge: "★★★", path: "Event Popup/WARUNG KINASIH/A.png" },
        { badge: "★★★", path: "Event Popup/WARUNG KINASIH/B.png" },
        { badge: "★★★", path: "Event Popup/WARUNG KINASIH/D.png" },
      ],
    },
    {
      subtitle: "Halaman 3 / 4 • Dokumentasi Pop-Up Event Pardis Barber Shop.",
      photos: [
        { badge: "★★★", path: "Event Popup/PARDIS BARBERSHOP/B.png" },
        { badge: "★★★", path: "Event Popup/PARDIS BARBERSHOP/A.png" },
        { badge: "★★★", path: "Event Popup/PARDIS BARBERSHOP/D.png" },
        { badge: "★★★", path: "Event Popup/PARDIS BARBERSHOP/C.png" },
      ],
    },
    {
      subtitle: "Halaman 4 / 4 • Dokumentasi Pop-Up Event TODEA GARDEN.",
      photos: [
        {
          badge: "★★★",
          path: "Event Popup/TODEA GARDEN & EATERY/A.png",
        },
        {
          badge: "★★★",
          path: "Event Popup/TODEA GARDEN & EATERY/K.png",
        },
        {
          badge: "★★★",
          path: "Event Popup/TODEA GARDEN & EATERY/B.png",
        },
        {
          badge: "★★★",
          path: "Event Popup/TODEA GARDEN & EATERY/I.png",
        },
      ],
    },
  ],
});

const CHAPTER_3_PAGES = buildFourGridPagesForChapter({
  chapterKey: "ch-3",
  chapterLabel: "CHAPTER III",
  chapterTitle: "Holidays and Observances",
  ribbonTone: "blue",
  pages: [
    {
      subtitle: "Halaman 1 / 4 • Perayaan Halloween.",
      photos: [
        {
          badge: "★★★",
          path: "Hero & Unit Bajaj/Layout Bajaj Event Halloween.jpeg",
          caption: "Layout Bajaj Event Halloween.jpeg • Halloween",
        },
        { badge: "★★★", path: "Ilustrasi Khas FLUX/bajaj-flux.png" },
        {
          badge: "★★★",
          path: "Ilustrasi Khas FLUX/bajaj-flux.png",
        },
        {
          badge: "★★★",
          path: "Ilustrasi Khas FLUX/bajaj-flux.png",
        },
      ],
    },
    {
      subtitle:
        "Halaman 2 / 4 • Suasana liburan dan hangatnya pertemuan di bar.",
      photos: [
        { badge: "★★★", path: "Ilustrasi Khas FLUX/bajaj-flux.png" },
        { badge: "★★★", path: "Ilustrasi Khas FLUX/bajaj-flux.png" },
        { badge: "★★★", path: "Ilustrasi Khas FLUX/bajaj-flux.png" },
        {
          badge: "★★★",
          path: "Ilustrasi Khas FLUX/bajaj-flux.png",
        },
      ],
    },
    {
      subtitle: "Halaman 3 / 4 • Potongan perayaan dan momen spesial FLUX.",
      photos: [
        { badge: "★★★", path: "Ilustrasi Khas FLUX/bajaj-flux.png" },
        { badge: "★★★", path: "Ilustrasi Khas FLUX/bajaj-flux.png" },
        { badge: "★★★", path: "Ilustrasi Khas FLUX/bajaj-flux.png" },
        {
          badge: "★★★",
          path: "Ilustrasi Khas FLUX/bajaj-flux.png",
        },
      ],
    },
    {
      subtitle: "Halaman 4 / 4 • Arsip perayaan penutup chapter dokumentasi.",
      photos: [
        {
          badge: "★★★",
          path: "Ilustrasi Khas FLUX/bajaj-flux.png",
        },
        { badge: "★★★", path: "Ilustrasi Khas FLUX/bajaj-flux.png" },
        { badge: "★★★", path: "Ilustrasi Khas FLUX/bajaj-flux.png" },
        {
          badge: "★★★",
          path: "Ilustrasi Khas FLUX/bajaj-flux.png",
        },
      ],
    },
  ],
});

const DOC_CHAPTER_LIST = [
  {
    key: "ch-1",
    chapterIndex: 0,
    label: "CHAPTER I",
    title: "Team's Flux",
    desc: "4 halaman • 16 grid foto tim & kru FLUX",
    startPageIdx: 0,
  },
  {
    key: "ch-2",
    chapterIndex: 1,
    label: "CHAPTER II",
    title: "Pop-Up Event",
    desc: "4 halaman • 16 grid foto Pasar Wangi & event pop-up",
    startPageIdx: 4,
  },
  {
    key: "ch-3",
    chapterIndex: 2,
    label: "CHAPTER III",
    title: "Holidays and Observances",
    desc: "4 halaman • 16 grid foto hari besar & momen spesial",
    startPageIdx: 8,
  },
];

const ALL_12_DOC_PAGES = [
  ...CHAPTER_1_PAGES,
  ...CHAPTER_2_PAGES,
  ...CHAPTER_3_PAGES,
];

const DOC_NUMBERED_PAGES = [
  { number: 1, type: "elementArt", key: "doc-page-1" },
  { number: 2, type: "toc", key: "doc-page-2" },
  ...ALL_12_DOC_PAGES.map((page, idx) => ({
    number: idx + 3,
    type: "chapterPage",
    key: `doc-page-${idx + 3}`,
    page,
  })),
];

const DOC_MOBILE_STEPS = DOC_NUMBERED_PAGES;

const DOC_DESKTOP_SPREADS = Array.from(
  { length: Math.ceil(DOC_NUMBERED_PAGES.length / 2) },
  (_, spreadIdx) => ({
    id: `doc-spread-${spreadIdx}`,
    left: DOC_NUMBERED_PAGES[spreadIdx * 2],
    right: DOC_NUMBERED_PAGES[spreadIdx * 2 + 1] || null,
  }),
);

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedPoster, setSelectedPoster] = useState(null);
  const [archiveFilter, setArchiveFilter] = useState("all");

  // State buku menu lengkap: "frontCover" | "pages" | "backCover"
  const [bookModalOpen, setBookModalOpen] = useState(false);
  const [bookStage, setBookStage] = useState("frontCover");
  const [isCoverSwinging, setIsCoverSwinging] = useState(false);
  const [activePageIndex, setActivePageIndex] = useState(0);
  const [mobileSheetIndex, setMobileSheetIndex] = useState(0);
  const [flippingSheet, setFlippingSheet] = useState(null);

  // State buku dokumentasi: "frontCover" | "pages" | "backCover"
  const [docModalOpen, setDocModalOpen] = useState(false);
  const [docStage, setDocStage] = useState("frontCover");
  const [isDocCoverSwinging, setIsDocCoverSwinging] = useState(false);
  const [docDesktopSpreadIndex, setDocDesktopSpreadIndex] = useState(0);
  const [docMobileStepIndex, setDocMobileStepIndex] = useState(0);
  const [docFlippingSheet, setDocFlippingSheet] = useState(null);
  const [zoomedDocPhoto, setZoomedDocPhoto] = useState(null);

  const swingTimerRef = useRef(null);
  const flipTimerRef = useRef(null);
  const commitStageTimerRef = useRef(null);

  const docSwingTimerRef = useRef(null);
  const docFlipTimerRef = useRef(null);
  const docCommitTimerRef = useRef(null);

  const clearBookTimers = () => {
    if (swingTimerRef.current) clearTimeout(swingTimerRef.current);
    if (flipTimerRef.current) clearTimeout(flipTimerRef.current);
    if (commitStageTimerRef.current) clearTimeout(commitStageTimerRef.current);
  };

  const clearDocTimers = () => {
    if (docSwingTimerRef.current) clearTimeout(docSwingTimerRef.current);
    if (docFlipTimerRef.current) clearTimeout(docFlipTimerRef.current);
    if (docCommitTimerRef.current) clearTimeout(docCommitTimerRef.current);
  };

  useEffect(() => {
    return () => {
      clearBookTimers();
      clearDocTimers();
    };
  }, []);

  const isDesktopViewport = () =>
    typeof window !== "undefined" && window.innerWidth >= 768;

  const openBookCover = () => {
    clearBookTimers();
    setSelectedPoster(null);
    setDocModalOpen(false);
    setBookStage("frontCover");
    setIsCoverSwinging(false);
    setFlippingSheet(null);
    setActivePageIndex(0);
    setMobileSheetIndex(0);
    setBookModalOpen(true);
  };

  const handleOpenBookFromCover = () => {
    if (isCoverSwinging || bookStage === "pages") return;
    setIsCoverSwinging(true);
    swingTimerRef.current = setTimeout(() => {
      setActivePageIndex(0);
      setMobileSheetIndex(0);
      setFlippingSheet(null);
      setBookStage("pages");
      setIsCoverSwinging(false);
    }, 380);
  };

  const handleBackToCover = () => {
    clearBookTimers();
    setFlippingSheet(null);
    setIsCoverSwinging(false);
    setBookStage("frontCover");
  };

  const handleNextPage = () => {
    if (flippingSheet) return;
    const desktop = isDesktopViewport();

    if (desktop) {
      const outgoingPage = MENU_BOOK_PAGES[activePageIndex];
      const isLastSpread = activePageIndex === MENU_BOOK_PAGES.length - 1;

      clearBookTimers();
      setFlippingSheet({
        direction: "next",
        scope: "desktop",
        page: outgoingPage,
      });

      commitStageTimerRef.current = setTimeout(() => {
        if (isLastSpread) {
          setBookStage("backCover");
        } else {
          setActivePageIndex((prev) => prev + 1);
        }
      }, 180);

      flipTimerRef.current = setTimeout(() => {
        setFlippingSheet(null);
      }, 430);
      return;
    }

    const outgoingSheet = MOBILE_MENU_SHEETS[mobileSheetIndex];
    const isLastMobileSheet =
      mobileSheetIndex === MOBILE_MENU_SHEETS.length - 1;

    clearBookTimers();
    setFlippingSheet({
      direction: "next",
      scope: "mobile",
      sheet: outgoingSheet,
    });

    commitStageTimerRef.current = setTimeout(() => {
      if (isLastMobileSheet) {
        setBookStage("backCover");
      } else {
        const nextIdx = mobileSheetIndex + 1;
        setMobileSheetIndex(nextIdx);
        setActivePageIndex(MOBILE_MENU_SHEETS[nextIdx].spreadIndex);
      }
    }, 180);

    flipTimerRef.current = setTimeout(() => {
      setFlippingSheet(null);
    }, 430);
  };

  const handlePrevPage = () => {
    if (flippingSheet) return;
    const desktop = isDesktopViewport();

    if (desktop) {
      const outgoingPage = MENU_BOOK_PAGES[activePageIndex];

      clearBookTimers();
      setFlippingSheet({
        direction: "prev",
        scope: "desktop",
        page: outgoingPage,
      });

      commitStageTimerRef.current = setTimeout(() => {
        if (activePageIndex === 0) {
          setBookStage("frontCover");
        } else {
          setActivePageIndex((prev) => prev - 1);
        }
      }, 180);

      flipTimerRef.current = setTimeout(() => {
        setFlippingSheet(null);
      }, 430);
      return;
    }

    const outgoingSheet = MOBILE_MENU_SHEETS[mobileSheetIndex];

    clearBookTimers();
    setFlippingSheet({
      direction: "prev",
      scope: "mobile",
      sheet: outgoingSheet,
    });

    commitStageTimerRef.current = setTimeout(() => {
      if (mobileSheetIndex === 0) {
        setBookStage("frontCover");
      } else {
        const prevIdx = mobileSheetIndex - 1;
        setMobileSheetIndex(prevIdx);
        setActivePageIndex(MOBILE_MENU_SHEETS[prevIdx].spreadIndex);
      }
    }, 180);

    flipTimerRef.current = setTimeout(() => {
      setFlippingSheet(null);
    }, 430);
  };

  const goToPage = (targetSpreadIndex) => {
    if (flippingSheet) return;
    const desktop = isDesktopViewport();
    const foundMobileIdx = MOBILE_MENU_SHEETS.findIndex(
      (sheet) => sheet.spreadIndex === targetSpreadIndex,
    );
    const targetMobileIdx = foundMobileIdx >= 0 ? foundMobileIdx : 0;
    const direction = desktop
      ? targetSpreadIndex >= activePageIndex
        ? "next"
        : "prev"
      : targetMobileIdx >= mobileSheetIndex
        ? "next"
        : "prev";

    clearBookTimers();
    setFlippingSheet({
      direction,
      scope: desktop ? "desktop" : "mobile",
      page: MENU_BOOK_PAGES[activePageIndex],
      sheet: MOBILE_MENU_SHEETS[mobileSheetIndex],
    });

    commitStageTimerRef.current = setTimeout(() => {
      setBookStage("pages");
      setActivePageIndex(targetSpreadIndex);
      setMobileSheetIndex(targetMobileIdx);
    }, 180);

    flipTimerRef.current = setTimeout(() => {
      setFlippingSheet(null);
    }, 430);
  };

  const handleBackToLastPageFromBackCover = () => {
    clearBookTimers();
    setFlippingSheet(null);
    setActivePageIndex(MENU_BOOK_PAGES.length - 1);
    setMobileSheetIndex(Math.max(0, MOBILE_MENU_SHEETS.length - 1));
    setBookStage("pages");
  };

  const closeFullMenuBook = () => {
    clearBookTimers();
    setFlippingSheet(null);
    setIsCoverSwinging(false);
    setBookModalOpen(false);
  };

  const openDocBookCover = () => {
    clearDocTimers();
    setSelectedPoster(null);
    setBookModalOpen(false);
    setZoomedDocPhoto(null);
    setDocStage("frontCover");
    setIsDocCoverSwinging(false);
    setDocFlippingSheet(null);
    setDocDesktopSpreadIndex(0);
    setDocMobileStepIndex(0);
    setDocModalOpen(true);
  };

  const handleOpenDocFromCover = () => {
    if (isDocCoverSwinging || docStage === "pages") return;
    setIsDocCoverSwinging(true);
    docSwingTimerRef.current = setTimeout(() => {
      setDocDesktopSpreadIndex(0);
      setDocMobileStepIndex(0);
      setDocFlippingSheet(null);
      setDocStage("pages");
      setIsDocCoverSwinging(false);
    }, 380);
  };

  const handleNextDocPage = () => {
    if (docFlippingSheet) return;
    const desktop = isDesktopViewport();

    if (desktop) {
      const isLastSpread =
        docDesktopSpreadIndex === DOC_DESKTOP_SPREADS.length - 1;
      clearDocTimers();
      setDocFlippingSheet({
        direction: "next",
        scope: "desktop",
        spread: DOC_DESKTOP_SPREADS[docDesktopSpreadIndex],
      });

      docCommitTimerRef.current = setTimeout(() => {
        if (isLastSpread) {
          setDocStage("backCover");
        } else {
          setDocDesktopSpreadIndex((prev) => prev + 1);
        }
      }, 180);

      docFlipTimerRef.current = setTimeout(() => {
        setDocFlippingSheet(null);
      }, 430);
      return;
    }

    const isLastMobile = docMobileStepIndex === DOC_MOBILE_STEPS.length - 1;
    clearDocTimers();
    setDocFlippingSheet({
      direction: "next",
      scope: "mobile",
      step: DOC_MOBILE_STEPS[docMobileStepIndex],
    });

    docCommitTimerRef.current = setTimeout(() => {
      if (isLastMobile) {
        setDocStage("backCover");
      } else {
        setDocMobileStepIndex((prev) => prev + 1);
      }
    }, 180);

    docFlipTimerRef.current = setTimeout(() => {
      setDocFlippingSheet(null);
    }, 430);
  };

  const handlePrevDocPage = () => {
    if (docFlippingSheet) return;
    const desktop = isDesktopViewport();

    if (desktop) {
      clearDocTimers();
      setDocFlippingSheet({
        direction: "prev",
        scope: "desktop",
        spread: DOC_DESKTOP_SPREADS[docDesktopSpreadIndex],
      });

      docCommitTimerRef.current = setTimeout(() => {
        if (docDesktopSpreadIndex === 0) {
          setDocStage("frontCover");
        } else {
          setDocDesktopSpreadIndex((prev) => prev - 1);
        }
      }, 180);

      docFlipTimerRef.current = setTimeout(() => {
        setDocFlippingSheet(null);
      }, 430);
      return;
    }

    clearDocTimers();
    setDocFlippingSheet({
      direction: "prev",
      scope: "mobile",
      step: DOC_MOBILE_STEPS[docMobileStepIndex],
    });

    docCommitTimerRef.current = setTimeout(() => {
      if (docMobileStepIndex === 0) {
        setDocStage("frontCover");
      } else {
        setDocMobileStepIndex((prev) => prev - 1);
      }
    }, 180);

    docFlipTimerRef.current = setTimeout(() => {
      setDocFlippingSheet(null);
    }, 430);
  };

  const jumpToDocChapter = (chapterIndex) => {
    if (docFlippingSheet) return;
    const targetChapter = DOC_CHAPTER_LIST[chapterIndex];
    if (!targetChapter) return;

    const targetPageNumberIdx = targetChapter.startPageIdx + 2;
    const targetDesktopSpread = Math.floor(targetPageNumberIdx / 2);

    clearDocTimers();
    setDocFlippingSheet({
      direction: "next",
      scope: isDesktopViewport() ? "desktop" : "mobile",
      spread: DOC_DESKTOP_SPREADS[docDesktopSpreadIndex],
      step: DOC_MOBILE_STEPS[docMobileStepIndex],
    });

    docCommitTimerRef.current = setTimeout(() => {
      setDocStage("pages");
      setDocMobileStepIndex(targetPageNumberIdx);
      setDocDesktopSpreadIndex(targetDesktopSpread);
    }, 180);

    docFlipTimerRef.current = setTimeout(() => {
      setDocFlippingSheet(null);
    }, 430);
  };

  const handleBackToDocCover = () => {
    clearDocTimers();
    setDocFlippingSheet(null);
    setIsDocCoverSwinging(false);
    setDocStage("frontCover");
  };

  const handleBackToLastDocPageFromBackCover = () => {
    clearDocTimers();
    setDocFlippingSheet(null);
    setDocDesktopSpreadIndex(DOC_DESKTOP_SPREADS.length - 1);
    setDocMobileStepIndex(DOC_MOBILE_STEPS.length - 1);
    setDocStage("pages");
  };

  const closeDocBook = () => {
    clearDocTimers();
    setDocFlippingSheet(null);
    setIsDocCoverSwinging(false);
    setZoomedDocPhoto(null);
    setDocModalOpen(false);
  };

  const filteredDokumentasi =
    archiveFilter === "all"
      ? DOKUMENTASI_ITEMS
      : DOKUMENTASI_ITEMS.filter((item) => item.category === archiveFilter);

  const currentBookPage = MENU_BOOK_PAGES[activePageIndex];
  const currentMobileSheet = MOBILE_MENU_SHEETS[mobileSheetIndex];
  const isMobileAtLastSheet =
    mobileSheetIndex === MOBILE_MENU_SHEETS.length - 1;
  const isDesktopAtLastSpread = activePageIndex === MENU_BOOK_PAGES.length - 1;

  const currentDocMobileStep = DOC_MOBILE_STEPS[docMobileStepIndex];
  const currentDocDesktopSpread = DOC_DESKTOP_SPREADS[docDesktopSpreadIndex];
  const isDocMobileAtLastStep =
    docMobileStepIndex === DOC_MOBILE_STEPS.length - 1;
  const isDocDesktopAtLastSpread =
    docDesktopSpreadIndex === DOC_DESKTOP_SPREADS.length - 1;

  const renderMenuItemCards = (items = [], cardBg = "bg-white") => (
    <div className="space-y-2">
      {items.slice(0, 6).map((menuItem, idx) => (
        <div
          key={`${menuItem.name}-${idx}`}
          className={`${cardBg} rounded-[2px] border-2 border-[#111111] px-3 py-2 shadow-[3px_3px_0_#111111] flex items-center justify-between gap-2.5`}
        >
          <div className="min-w-0">
            <p className="font-display text-sm sm:text-base font-bold text-[#0f1fa8] leading-snug truncate">
              {menuItem.name}
            </p>
            <p className="text-[11px] font-medium text-[#55534d] leading-tight mt-0.5">
              {menuItem.meta}
            </p>
          </div>

          <span className="shrink-0 bg-[#facc15] text-[#111111] font-mono text-xs sm:text-sm font-bold px-2.5 py-1 rounded-[2px] border-2 border-[#111111]">
            {menuItem.price}
          </span>
        </div>
      ))}
    </div>
  );

  const renderRetroHeaderBanner = (
    tone = "red",
    badgeText = "FLUX ARCHIVE",
  ) => {
    const bannerBg =
      tone === "yellow"
        ? "bg-[#facc15] text-[#111111]"
        : tone === "blue"
          ? "bg-[#0f1fa8] text-[#facc15]"
          : "bg-[#d9232e] text-white";

    return (
      <div className="rounded-[2px] border-2 border-[#111111] bg-white p-1.5 shadow-[3px_3px_0_#111111] shrink-0">
        <div className="h-2 w-full doc-ribbon-checker rounded-none border border-[#111111] mb-1" />
        <div className="flex items-center justify-between gap-2">
          <span className="w-6 h-6 rounded-[2px] bg-[#facc15] border border-[#111111] flex items-center justify-center shrink-0">
            <Coffee className="w-3.5 h-3.5 text-[#111111]" />
          </span>
          <span
            className={`flex-1 text-center font-mono text-[10px] sm:text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-[2px] border border-[#111111] ${bannerBg}`}
          >
            {badgeText}
          </span>
          <span className="w-6 h-6 rounded-[2px] bg-[#facc15] border border-[#111111] flex items-center justify-center shrink-0">
            <Star className="w-3.5 h-3.5 text-[#d9232e] fill-[#d9232e]" />
          </span>
        </div>
      </div>
    );
  };

  const renderLeftElementIllustration = () => (
    <div className="h-full min-h-0 flex flex-col justify-between gap-2.5">
      <div className="space-y-2.5 min-h-0 flex-1 flex flex-col">
        {renderRetroHeaderBanner("red", "FLUX STREET BAR • ILLUSTRATION")}

        <div className="rounded-[2px] border-2 border-[#111111] bg-white p-2 shadow-[3px_3px_0_#111111] min-h-0 flex-1 flex items-center justify-center">
          <div className="w-full h-full overflow-hidden border border-[#111111] bg-[#f7f4ea]">
            <img
              src="/image/Ilustrasi Khas FLUX/gabungan-elemen.png"
              alt="Ilustrasi Gabungan Elemen FLUX Coffee"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2px] border-2 border-[#111111] p-2.5 shrink-0 shadow-[3px_3px_0_#111111]">
        <p className="font-display text-xs sm:text-sm font-bold text-[#111111] leading-snug uppercase">
          IN EVERY MOTION FLUX GET A NOTION
        </p>
        <p className="text-[11px] sm:text-xs font-medium text-[#55534d] mt-1 leading-snug line-clamp-2">
          Di setiap pergerakan kami ingin menyampaikan gagasan dan segala bentuk
          keresahan, memberi jeda bahwa setiap persoalan bermuara pada
          penyelesaian bukan penyesalan.
        </p>
      </div>
    </div>
  );

  const renderDocTocContent = () => (
    <div className="h-full min-h-0 flex flex-col justify-between gap-2.5">
      <div className="space-y-2.5 min-h-0 flex-1 flex flex-col justify-between">
        {renderRetroHeaderBanner("yellow", "DAFTAR ISI • 3 CHAPTER")}

        <div className="flex items-center justify-between gap-2 shrink-0">
          <span className="inline-flex items-center gap-1.5 bg-[#0f1fa8] text-[#facc15] font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 border border-[#111111]">
            <ListOrdered className="w-3 h-3" />
            CONTENTS
          </span>
        </div>

        <div className="space-y-2 flex-1 flex flex-col justify-center">
          {DOC_CHAPTER_LIST.map((ch, idx) => (
            <button
              key={ch.key}
              type="button"
              onClick={() => jumpToDocChapter(idx)}
              className="w-full text-left bg-white hover:bg-[#facc15]/60 rounded-[2px] border-2 border-[#111111] p-3 shadow-[3px_3px_0_#111111] flex items-center justify-between gap-3 transition-colors cursor-pointer"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className={`font-mono text-[10px] sm:text-xs font-bold px-2 py-0.5 border border-[#111111] shrink-0 ${
                      idx === 0
                        ? "bg-[#d9232e] text-white"
                        : idx === 1
                          ? "bg-[#facc15] text-[#111111]"
                          : "bg-[#0f1fa8] text-[#facc15]"
                    }`}
                  >
                    {ch.label}
                  </span>
                  <span className="font-display text-sm sm:text-base font-bold text-[#111111] truncate">
                    {ch.title}
                  </span>
                </div>
                <p className="text-[11px] font-medium text-[#55534d] mt-1 truncate">
                  {ch.desc}
                </p>
              </div>
              <span className="shrink-0 font-mono text-[11px] font-bold text-[#111111] bg-[#f7f4ea] px-2.5 py-1 border border-[#111111]">
                ↗
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-[#f7f4ea] rounded-[2px] border-2 border-[#111111] p-2.5 shrink-0">
        <p className="font-mono text-xs font-bold uppercase text-[#d9232e]">
          SALATIGA • 15 MEI 2026
        </p>
        <p className="text-[11px] sm:text-xs font-medium text-[#55534d] mt-0.5 leading-snug">
          Wadah bertemu, berkarya, dan berkolaborasi dengan konsep street coffee
          bajaj di Kota Salatiga.
        </p>
      </div>
    </div>
  );

  const renderSingleDocPage = (page, compact = false) => (
    <div className="h-full min-h-0 flex flex-col justify-between gap-2">
      <div className="space-y-1.5 shrink-0">
        {renderRetroHeaderBanner(
          page.ribbonTone,
          `${page.chapterLabel} • HAL ${page.pageInChapter}/${page.totalInChapter}`,
        )}

        <div>
          <h3
            className={`font-display ${
              compact ? "text-base sm:text-lg" : "text-lg sm:text-xl"
            } font-bold text-[#111111] leading-tight truncate uppercase`}
          >
            {page.chapterLabel} {page.chapterTitle}
          </h3>
          <p className="text-[11px] sm:text-xs font-medium text-[#55534d] mt-0.5 truncate">
            {page.subtitle}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 grid-rows-2 gap-2 min-h-0 flex-1">
        {page.photos.map((photo) => (
          <button
            key={photo.id}
            type="button"
            onClick={() =>
              setZoomedDocPhoto({
                ...photo,
                chapterTitle: `${page.chapterLabel} ${page.chapterTitle}`,
              })
            }
            className="group relative w-full h-full min-h-0 rounded-[2px] border-2 border-[#111111] bg-white p-1 shadow-[3px_3px_0_#111111] overflow-hidden text-left hover:-translate-y-0.5 transition-transform cursor-pointer"
            aria-label={`Perbesar foto ${photo.caption}`}
          >
            <div className="relative w-full h-full overflow-hidden bg-[#0f1fa8]/10 border border-[#111111]">
              <img
                src={photo.src}
                alt={photo.caption}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute top-1.5 left-1.5 bg-[#facc15] text-[#111111] font-mono text-[10px] font-bold px-1.5 py-0.5 border border-[#111111] leading-none">
                {photo.badge}
              </span>
              <span className="absolute bottom-1.5 right-1.5 bg-[#faf7f0]/95 text-[#111111] p-1 border border-[#111111] opacity-90 group-hover:opacity-100">
                <Maximize2 className="w-3 h-3" />
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  const renderNumberedDocBody = (entry, compact = false) => {
    if (!entry) return null;
    if (entry.type === "elementArt") return renderLeftElementIllustration();
    if (entry.type === "toc") return renderDocTocContent();
    return renderSingleDocPage(entry.page, compact);
  };

  return (
    <div className="min-h-screen overflow-x-clip flex flex-col bg-[#f7f4ea] text-[#111111] font-['Space_Grotesk',Arial,sans-serif] selection:bg-[#facc15] selection:text-[#111111]">
      {/* Global Typography & Zine Utility Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=DM+Mono:wght@400;500&family=Space+Grotesk:wght@400;500;600;700&display=swap');

        .font-display {
          font-family: 'Archivo Black', Impact, sans-serif;
          letter-spacing: -0.055em;
        }
        .font-mono-zine {
          font-family: 'DM Mono', monospace;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }
        .eyebrow-zine {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          font: 500 11px 'DM Mono', monospace;
          letter-spacing: 0.13em;
          text-transform: uppercase;
        }
        .eyebrow-zine::before {
          content: '';
          width: 22px;
          height: 2px;
          background: currentColor;
          display: inline-block;
        }
        .text-outline-zine {
          -webkit-text-stroke: 1.5px currentColor;
          color: transparent;
        }
        .hero-dots {
          background-image: radial-gradient(#faf7f0 1px, transparent 1px);
          background-size: 19px 19px;
        }
        .menu-dots {
          background-image: radial-gradient(#111111 1px, transparent 1px);
          background-size: 13px 13px;
        }
        .map-grid-bg {
          background: repeating-linear-gradient(0deg, transparent 0 35px, #f7f4ea 36px 39px),
                      repeating-linear-gradient(90deg, transparent 0 54px, #f7f4ea 55px 58px);
        }
        .writing-vertical {
          writing-mode: vertical-rl;
        }
        @keyframes fluxTickerScroll {
          to {
            transform: translateX(-50%);
          }
        }
        .flux-ticker-track {
          display: flex;
          width: max-content;
          gap: 28px;
          animation: fluxTickerScroll 28s linear infinite;
        }
        .flux-ticker-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* STICKY EDITORIAL NAVBAR */}
      <header className="sticky top-0 z-40 bg-[#faf7f0] border-b-2 border-[#111111]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 min-h-[66px] md:min-h-[76px] flex items-center justify-between gap-5">
          <a
            href="#home"
            aria-label="FLUX STREET.COFFEE beranda"
            className="inline-flex items-center gap-2.5 whitespace-nowrap"
          >
            <span className="grid place-items-center w-[34px] h-[34px] border-2 border-[#111111] bg-[#d9232e] text-white font-display text-[18px] -rotate-6 shadow-[3px_3px_0_#111111]">
              F.
            </span>
            <span className="font-display text-[19px] leading-[0.9] uppercase text-[#111111]">
              FLUX
              <small className="block mt-1 font-mono-zine font-medium text-[8px] tracking-[0.17em] text-[#111111]">
                STREET.COFFEE
              </small>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-5 lg:gap-7"
          >
            <a
              href="#about"
              className="text-[11px] font-bold uppercase tracking-[0.04em] hover:text-[#d9232e] transition-colors"
            >
              About & Story
            </a>
            <a
              href="#menu"
              className="text-[11px] font-bold uppercase tracking-[0.04em] hover:text-[#d9232e] transition-colors"
            >
              Signature Menu
            </a>
            <a
              href="#archive"
              className="text-[11px] font-bold uppercase tracking-[0.04em] hover:text-[#d9232e] transition-colors"
            >
              Dokumentasi
            </a>
            <a
              href="#spot"
              className="text-[11px] font-bold uppercase tracking-[0.04em] hover:text-[#d9232e] transition-colors"
            >
              Kontak & Spot
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 border-2 border-[#111111] bg-[#d9232e] text-white text-[10px] font-bold uppercase tracking-[0.08em] shadow-[4px_4px_0_#111111] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[1px_1px_0_#111111] transition-all"
            >
              Let’s talk ↗
            </a>
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={
              mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
            }
            aria-expanded={mobileMenuOpen}
            className="md:hidden w-[44px] h-[42px] border-2 border-[#111111] bg-[#facc15] shadow-[3px_3px_0_#111111] flex flex-col items-center justify-center gap-1 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 text-[#111111]" />
            ) : (
              <>
                <span className="block h-[2px] w-[18px] bg-[#111111]" />
                <span className="block h-[2px] w-[18px] bg-[#111111]" />
                <span className="block h-[2px] w-[18px] bg-[#111111]" />
              </>
            )}
          </button>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#faf7f0] border-b-2 border-[#111111] px-4 pt-2 pb-6 flex flex-col">
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="py-3.5 px-1 border-b border-[#d3cfc5] text-xs font-bold uppercase tracking-wider"
            >
              About & Story
            </a>
            <a
              href="#menu"
              onClick={() => setMobileMenuOpen(false)}
              className="py-3.5 px-1 border-b border-[#d3cfc5] text-xs font-bold uppercase tracking-wider"
            >
              Signature Menu
            </a>
            <a
              href="#archive"
              onClick={() => setMobileMenuOpen(false)}
              className="py-3.5 px-1 border-b border-[#d3cfc5] text-xs font-bold uppercase tracking-wider"
            >
              Dokumentasi
            </a>
            <a
              href="#spot"
              onClick={() => setMobileMenuOpen(false)}
              className="py-3.5 px-1 border-b border-[#d3cfc5] text-xs font-bold uppercase tracking-wider"
            >
              Kontak & Spot
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center justify-center min-h-[46px] px-4 border-2 border-[#111111] bg-[#d9232e] text-white text-xs font-bold uppercase tracking-[0.08em] shadow-[4px_4px_0_#111111]"
            >
              Let’s talk ↗
            </a>
          </div>
        )}
      </header>

      <main>
        {/* 00 / HERO SECTION — 2 KOLOM EDITORIAL DENGAN BAJAJ & MASKOT FLUX */}
        <section
          id="home"
          className="relative overflow-hidden bg-[#0f1fa8] text-[#faf7f0] border-b-2 border-[#111111]"
        >
          <div
            aria-hidden="true"
            className="hero-dots absolute inset-0 opacity-[0.13] pointer-events-none"
          />

          <div className="relative max-w-[1260px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-[0.88fr_1.12fr] items-center min-h-[620px] lg:min-h-[710px] pt-12 pb-10 md:py-12 gap-4 lg:gap-6">
            {/* Kolom Kiri: Copywriting & CTA */}
            <div className="relative z-10 pb-2 md:pb-4">
              <span className="eyebrow-zine text-[#facc15]">
                Salatiga street coffee / Est. 15 Mei 2026
              </span>

              <h1 className="font-display uppercase leading-[0.84] text-[64px] sm:text-[84px] lg:text-[112px] my-5">
                <span className="block">FLUX</span>
                <span className="block text-[#facc15]">STREET</span>
                <span className="block">
                  COFFEE<span className="text-outline-zine">.</span>
                </span>
              </h1>

              <p className="max-w-[430px] mb-7 text-base sm:text-[18px] font-semibold leading-[1.35]">
                “In Every Motion,{" "}
                <em className="not-italic text-[#facc15]">Get a Notion.</em>”
                <br />
                Good coffee. Good people. Good street energy.
              </p>

              <div className="flex flex-wrap gap-3.5">
                <a
                  href="#menu"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-5 border-2 border-[#111111] bg-[#facc15] text-[#111111] text-xs font-bold uppercase tracking-[0.08em] shadow-[4px_4px_0_#111111] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[1px_1px_0_#111111] transition-all"
                >
                  Explore the menu <span>↘</span>
                </a>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Jl.+Yos+Sudarso%2C+Cungkup%2C+Salatiga"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-5 border-2 border-[#111111] bg-[#f7f4ea] text-[#111111] text-xs font-bold uppercase tracking-[0.08em] shadow-[4px_4px_0_#111111] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[1px_1px_0_#111111] transition-all"
                >
                  Find our spot ↗
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3 mt-8 md:mt-12 font-mono-zine text-[10px] text-[#faf7f0]/85">
                <span>
                  <b className="text-[#facc15] font-medium">●</b> Jl. Yos
                  Sudarso, Cungkup
                </span>
                <span>—</span>
                <span>
                  <b className="text-[#facc15] font-medium">OPEN</b> 16.00–00.00
                </span>
              </div>
            </div>

            {/* Kolom Kanan: Ilustrasi Bajaj FLUX & Maskot Menunjuk */}
            <div
              aria-label="Ilustrasi bajaj FLUX dan maskot menunjuk"
              className="relative min-h-[420px] sm:min-h-[500px] lg:min-h-[565px] flex items-end justify-center pt-6 pb-2 md:py-0"
            >
              {/* Lingkaran Target di Belakang Ilustrasi */}
              <div
                aria-hidden="true"
                className="absolute w-[90%] max-w-[540px] aspect-square rounded-full border border-[#faf7f0]/40 shadow-[0_0_0_28px_rgba(250,247,240,0.035),0_0_0_58px_rgba(250,247,240,0.025)]"
              />

              <span className="absolute z-20 top-[2%] md:top-[4%] right-[1%] rotate-[7deg] px-2.5 py-1.5 border-2 border-[#111111] bg-[#facc15] text-[#111111] shadow-[3px_3px_0_#111111] font-mono-zine text-[10px]">
                Mobile brew unit / 001
              </span>

              <span className="absolute z-20 bottom-[3%] md:bottom-[5%] left-1 w-[88px] h-[88px] md:w-[108px] md:h-[108px] grid place-items-center p-2.5 border-2 border-[#111111] bg-[#d9232e] text-white shadow-[4px_4px_0_#111111] rounded-full text-center font-display text-[10px] md:text-[13px] leading-[1.05] -rotate-[13deg] uppercase">
                Street
                <br />
                made.
                <br />
                Daily.
              </span>

              <div className="relative z-10 flex items-end justify-center w-full max-w-[700px]">
                <img
                  src="/image/Ilustrasi Khas FLUX/bajaj-flux.png"
                  alt="Bajaj kopi FLUX Street Coffee"
                  className="w-[62%] sm:w-[63%] max-h-[450px] lg:max-h-[530px] scale-159 origin-bottom object-contain drop-shadow-[7px_8px_0_rgba(17,17,17,0.42)]"
                />
                <img
                  src="/image/Ilustrasi Khas FLUX/maskot-menunjuk.png"
                  alt="Maskot FLUX menunjuk"
                  className="w-[46%] sm:w-[44%] max-h-[440px] lg:max-h-[515px] scale-148 origin-bottom object-contain -ml-8 sm:-ml-12 drop-shadow-[7px_8px_0_rgba(17,17,17,0.42)]"
                />
              </div>
            </div>
          </div>

          <span className="hidden md:block writing-vertical absolute right-6 bottom-7 text-[#faf7f0]/70 font-mono-zine text-[10px] tracking-[0.16em]">
            SCROLL TO THE GOOD STUFF ↓
          </span>
        </section>

        {/* RUNNING TICKER */}
        <div
          aria-label="FLUX street coffee tagline"
          className="overflow-hidden border-b-2 border-[#111111] bg-[#facc15] py-3 select-none"
        >
          <div className="flux-ticker-track">
            {[0, 1].map((loopIdx) => (
              <div
                key={loopIdx}
                aria-hidden={loopIdx === 1}
                className="flex items-center gap-7 shrink-0"
              >
                <span className="inline-flex items-center gap-7 font-display text-[15px] tracking-[0.02em] uppercase whitespace-nowrap text-[#111111]">
                  In every motion, get a notion
                  <i className="not-italic text-[#d9232e] text-[20px]">✳</i>
                </span>
                <span className="inline-flex items-center gap-7 font-display text-[15px] tracking-[0.02em] uppercase whitespace-nowrap text-[#111111]">
                  Street coffee, street culture
                  <i className="not-italic text-[#d9232e] text-[20px]">✳</i>
                </span>
                <span className="inline-flex items-center gap-7 font-display text-[15px] tracking-[0.02em] uppercase whitespace-nowrap text-[#111111]">
                  Meet you on the street
                  <i className="not-italic text-[#d9232e] text-[20px]">✳</i>
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 01 / STORY SECTION */}
        <section
          id="about"
          className="bg-[#f7f4ea] py-[72px] md:py-[104px] scroll-mt-[88px]"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-[42px]">
              <div>
                <span className="eyebrow-zine text-[#111111]">
                  01 / Our point of view
                </span>
                <h2 className="font-display uppercase leading-[0.92] text-[44px] sm:text-[60px] lg:text-[76px] mt-3">
                  Built for
                  <br />
                  <span className="text-[#d9232e]">the street.</span>
                </h2>
              </div>
              <p className="max-w-[360px] text-[#55534d] text-sm leading-[1.65]">
                Bukan sekadar tempat singgah. FLUX adalah titik temu kecil untuk
                kopi, obrolan, dan energi kota yang terus bergerak.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[0.92fr_1.08fr] gap-6 items-stretch">
              {/* Poster Merah Field Notes */}
              <div className="relative flex flex-col justify-between min-h-[380px] md:min-h-[490px] p-7 sm:p-[30px] overflow-hidden bg-[#d9232e] text-[#faf7f0] border-2 border-[#111111] shadow-[7px_7px_0_#111111]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -right-4 -bottom-28 text-[#111111]/12 font-display text-[340px] sm:text-[390px] leading-[0.8]"
                >
                  F
                </span>

                <div className="relative z-10 flex justify-between items-start font-mono-zine text-[10px]">
                  <span>
                    FLUX STREET.COFFEE
                    <br />
                    FIELD NOTES / 001
                  </span>
                  <span className="grid place-items-center w-[74px] h-[74px] border-2 border-dashed border-[#faf7f0] rounded-full rotate-12 font-mono-zine text-[11px] leading-none text-center">
                    BREW
                    <br />
                    MOVE
                    <br />
                    REPEAT
                  </span>
                </div>

                <div className="relative z-10">
                  <h3 className="font-display uppercase leading-[0.84] text-[48px] sm:text-[64px] lg:text-[78px] mt-10 mb-3">
                    Keep
                    <br />
                    moving.
                    <br />
                    Keep
                    <br />
                    brewing.
                  </h3>
                  <p className="max-w-[270px] font-mono-zine text-[11px] leading-[1.5]">
                    Salatiga, Indonesia
                    <br />
                    Street bar culture / No. 001
                  </p>
                </div>
              </div>

              {/* Narasi & Quote */}
              <div className="flex flex-col justify-between pt-3 md:pt-4 md:pl-7 pb-2">
                <div>
                  <span className="eyebrow-zine text-[#111111]">
                    A little story, a lot of motion
                  </span>
                  <h3 className="font-display uppercase leading-[0.98] text-[34px] sm:text-[44px] lg:text-[54px] mt-4 mb-5">
                    From the street,
                    <br />
                    with <span className="text-[#d9232e]">good energy.</span>
                  </h3>

                  <p className="max-w-[560px] text-[#44413b] text-[15px] leading-[1.8] mb-4">
                    FLUX STREET.COFFEE lahir pada{" "}
                    <strong className="text-[#111111]">15 Mei 2026</strong> dari
                    ide sederhana: kopi enak seharusnya bisa hadir lebih dekat
                    dengan keseharian. Kami membawa konsep <em>street bar</em>{" "}
                    ke jalanan Salatiga—lebih santai, lebih terbuka, dan selalu
                    punya ruang untuk cerita baru.
                  </p>

                  <p className="max-w-[560px] text-[#44413b] text-[15px] leading-[1.8]">
                    Dengan bajaj kopi sebagai rumah kecil kami, setiap sore
                    menjadi kesempatan untuk bertemu orang baru, bertukar
                    cerita, dan menikmati jeda di tengah gerak kota. Datang
                    untuk kopi, pulang membawa notion.
                  </p>

                  <blockquote className="my-6 py-[18px] px-5 border-l-[6px] border-[#0f1fa8] bg-[#ebe7dc] font-display text-[18px] sm:text-[20px] leading-[1.25] uppercase text-[#111111]">
                    “A good coffee break can move your whole day.”
                  </blockquote>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 mt-3">
                  <div className="flex flex-wrap gap-2.5">
                    <span className="inline-block px-2.5 py-1.5 border-2 border-[#111111] bg-[#facc15] shadow-[3px_3px_0_#111111] font-mono-zine text-[10px]">
                      Street-born spirit
                    </span>
                    <span className="inline-block px-2.5 py-1.5 border-2 border-[#111111] bg-[#0f1fa8] text-white shadow-[3px_3px_0_#111111] font-mono-zine text-[10px]">
                      Salatiga, ID
                    </span>
                    <span className="inline-block px-2.5 py-1.5 border-2 border-[#111111] bg-[#facc15] shadow-[3px_3px_0_#111111] font-mono-zine text-[10px]">
                      16.00 — 00.00
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={openDocBookCover}
                    className="inline-flex items-center gap-2 px-3.5 py-2 border-2 border-[#111111] bg-[#faf7f0] hover:bg-[#facc15] shadow-[3px_3px_0_#111111] font-mono-zine text-[10px] font-bold cursor-pointer transition-colors"
                  >
                    <Images className="w-3.5 h-3.5 text-[#d9232e]" />
                    Arsip Cerita FLUX ↗
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02 / SIGNATURE MENU SECTION */}
        <section
          id="menu"
          className="bg-[#0f1fa8] text-[#faf7f0] border-t-2 border-b-2 border-[#111111] py-[72px] md:py-[104px] scroll-mt-[88px]"
        >
          <div id="menu-drop" className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-[42px]">
              <div>
                <span className="eyebrow-zine text-[#facc15]">
                  02 / The good stuff
                </span>
                <h2 className="font-display uppercase leading-[0.92] text-[44px] sm:text-[60px] lg:text-[76px] mt-3">
                  Signature
                  <br />
                  <span className="text-[#facc15]">sips.</span>
                </h2>
              </div>
              <p className="max-w-[350px] text-[#faf7f0]/80 text-sm leading-[1.65]">
                Meet the FLUX favourites. Tiga varian terbaru untuk temani
                gerakmu—dari sensasi jasuke sampai perpaduan jeruk dan kopi.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {MENU_ITEMS.map((item, idx) => (
                <article
                  key={item.id}
                  className={`relative flex flex-col justify-between min-h-[460px] p-[15px] bg-[#faf7f0] text-[#111111] border-2 border-[#111111] shadow-[7px_7px_0_#111111] transition-transform duration-200 hover:-translate-y-1.5 ${
                    idx === 1
                      ? "md:translate-y-6 md:hover:translate-y-[18px]"
                      : ""
                  }`}
                >
                  <div>
                    <div
                      onClick={() => setSelectedPoster(item)}
                      style={{ backgroundColor: item.visualBg }}
                      className="group relative aspect-[4/5] w-full overflow-hidden border-2 border-[#111111] cursor-pointer"
                    >
                      <span className="absolute top-2.5 left-2.5 z-10 px-2 py-1 bg-[#facc15] border-[1.5px] border-[#111111] font-mono-zine text-[10px]">
                        {item.indexLabel}
                      </span>

                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                      />

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPoster(item);
                        }}
                        aria-label={`Perbesar poster ${item.name}`}
                        className="absolute bottom-2.5 right-2.5 z-10 bg-[#faf7f0] text-[#111111] p-1.5 border-[1.5px] border-[#111111] shadow-[2px_2px_0_#111111] cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="pt-[19px] px-2 pb-2">
                      <span className="eyebrow-zine text-[9px] text-[#d9232e]">
                        {item.eyebrow}
                      </span>
                      <h3 className="font-display text-[29px] leading-[0.95] uppercase mt-1.5 mb-2">
                        {item.name}
                      </h3>
                      <p className="text-[#5a564f] text-xs leading-[1.55]">
                        {item.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {item.ingredients.map((ing, i) => (
                          <span
                            key={i}
                            className="font-mono-zine text-[9px] bg-[#f7f4ea] px-2 py-0.5 border border-[#111111]"
                          >
                            {ing}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-3 px-2 border-t border-[#bdb8ac] font-mono-zine text-[10px]">
                    <span>FLUX signature pick</span>
                    <b className="text-[#d9232e] font-medium">0{idx + 1} ↗</b>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-12 md:mt-14 flex flex-col items-center gap-4">
              <button
                type="button"
                onClick={openBookCover}
                className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 border-2 border-[#111111] bg-[#facc15] text-[#111111] text-xs font-bold uppercase tracking-[0.08em] shadow-[4px_4px_0_#111111] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[1px_1px_0_#111111] transition-all cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[#d9232e]" />
                Buka Buku Menu Lengkap ↗
              </button>

              <p className="font-mono-zine text-center text-[9px] text-[#faf7f0]/70">
                MENU CAN CHANGE / ASK OUR BAR CREW FOR TODAY’S LINE-UP
              </p>
            </div>
          </div>
        </section>

        {/* 03 / STREET ARCHIVES & DOKUMENTASI SECTION */}
        <section
          id="archive"
          className="bg-[#f7f4ea] py-[72px] md:py-[104px] scroll-mt-[88px]"
        >
          <div id="dokumentasi" className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-[42px]">
              <div>
                <span className="eyebrow-zine text-[#111111]">
                  03 / Field notes & memories
                </span>
                <h2 className="font-display uppercase leading-[0.92] text-[44px] sm:text-[60px] lg:text-[76px] mt-3">
                  Street
                  <br />
                  <span className="text-[#d9232e]">archives.</span>
                </h2>
              </div>
              <p className="max-w-[350px] text-[#55534d] text-sm leading-[1.65]">
                Potongan cerita dari balik bar. Arsip ini akan tumbuh bersama
                setiap pertemuan, kolaborasi, dan perjalanan FLUX.
              </p>
            </div>

            <div className="flex flex-wrap justify-between items-center gap-3 py-3 border-y-2 border-[#111111] font-mono-zine text-[10px]">
              <span>FLUX journal / Vol. 01</span>
              <span>Small moments, good stories ↗</span>
            </div>

            {/* Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter arsip"
              className="flex flex-wrap gap-2 mt-6 mb-7"
            >
              {ARCHIVE_TABS.map((tab) => {
                const isSelected = archiveFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setArchiveFilter(tab.id)}
                    className={`px-3.5 py-2.5 border-2 border-[#111111] shadow-[3px_3px_0_#111111] font-mono-zine text-[10px] cursor-pointer transition-colors ${
                      isSelected
                        ? "bg-[#facc15] text-[#111111]"
                        : "bg-transparent text-[#111111] hover:bg-[#faf7f0]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Archive Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[18px] items-stretch">
              {filteredDokumentasi.map((doc) => (
                <article
                  key={doc.id}
                  onClick={openDocBookCover}
                  className="group min-h-[340px] p-[14px] bg-[#faf7f0] border-2 border-[#111111] shadow-[4px_4px_0_#111111] flex flex-col justify-between cursor-pointer hover:-translate-y-1 transition-transform"
                >
                  <div
                    style={{ backgroundColor: doc.bgTone }}
                    className="relative flex-1 min-h-[210px] overflow-hidden border-[1.5px] border-[#111111]"
                  >
                    <img
                      src={doc.image}
                      alt={doc.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-2.5 right-2.5 px-2 py-0.5 bg-[#faf7f0] text-[#111111] border border-[#111111] font-mono-zine text-[9px] rotate-[6deg]">
                      {doc.scribble}
                    </span>
                  </div>

                  <div className="flex justify-between items-end gap-3 pt-4 px-0.5 pb-0.5">
                    <div>
                      <span className="font-mono-zine text-[9px] text-[#d9232e] block mb-1">
                        {doc.tag}
                      </span>
                      <h3 className="font-display text-[19px] leading-none uppercase mb-1.5">
                        {doc.title}
                      </h3>
                      <p className="text-[#666057] text-[11px] leading-[1.45] line-clamp-2">
                        {doc.description}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono-zine text-[10px]">
                      {doc.code}
                    </span>
                  </div>
                </article>
              ))}
            </div>

            {/* Archive Note Banner */}
            <div className="mt-7 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-5 border-2 border-[#111111] bg-[#facc15] shadow-[4px_4px_0_#111111]">
              <p className="font-display text-[15px] leading-[1.3] uppercase text-[#111111]">
                THE ARCHIVE IS OPEN.
                <br />
                MORE STORIES ARE BREWING.
              </p>
              <button
                type="button"
                onClick={openDocBookCover}
                className="inline-flex items-center gap-2 px-4 py-2.5 border-2 border-[#111111] bg-[#faf7f0] hover:bg-white shadow-[3px_3px_0_#111111] font-mono-zine text-[10px] font-bold cursor-pointer"
              >
                <Images className="w-3.5 h-3.5 text-[#d9232e]" />
                Buka Buku Dokumentasi ↗
              </button>
            </div>
          </div>
        </section>

        {/* 04 / SPOT & CONTACT SECTION */}
        <section
          id="spot"
          className="bg-[#d9232e] text-[#faf7f0] border-t-2 border-[#111111] py-[72px] md:py-[104px] scroll-mt-[88px]"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-[42px]">
              <div>
                <span className="eyebrow-zine text-[#facc15]">
                  04 / Pull up, say hello
                </span>
                <h2 className="font-display uppercase leading-[0.92] text-[44px] sm:text-[60px] lg:text-[76px] mt-3">
                  Find our
                  <br />
                  <span className="text-[#facc15]">street bar.</span>
                </h2>
              </div>
              <p className="max-w-[350px] text-[#faf7f0]/85 text-sm leading-[1.65]">
                Temukan bajaj merah FLUX dengan papan A-frame “TODAY 16.00 –
                00.00” di Cungkup, Salatiga.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[1.05fr_0.95fr] gap-[22px]">
              {/* Ilustrasi Peta Jl. Yos Sudarso */}
              <div
                aria-label="Ilustrasi peta lokasi FLUX Street Coffee di Cungkup, Salatiga"
                className="relative min-h-[320px] md:min-h-[430px] overflow-hidden border-2 border-[#111111] bg-[#0f1fa8] shadow-[7px_7px_0_#111111]"
              >
                <div
                  aria-hidden="true"
                  className="map-grid-bg absolute -inset-[10%] opacity-25 -rotate-12 scale-125"
                />
                <div className="absolute -left-[7%] -right-[7%] top-[45%] h-[76px] bg-[#facc15] border-y-2 border-[#111111] -rotate-[18deg] grid place-items-center text-[#111111] font-mono-zine text-[11px] tracking-[0.13em]">
                  JL. YOS SUDARSO
                </div>
                <div className="absolute top-[32%] left-[52%] w-[76px] h-[76px] grid place-items-center border-2 border-[#111111] bg-[#d9232e] rounded-[50%_50%_50%_0] -rotate-45 shadow-[4px_4px_0_#111111]">
                  <span className="rotate-45 font-display text-[25px] text-[#faf7f0]">
                    F.
                  </span>
                </div>
                <span className="absolute top-4 right-4 px-2.5 py-2 border-[1.5px] border-[#faf7f0] text-[#faf7f0] font-mono-zine text-[10px] rotate-[5deg]">
                  FLUX LOCATION
                </span>
                <div className="absolute bottom-4 left-4 px-3 py-2.5 border-2 border-[#111111] bg-[#faf7f0] text-[#111111] shadow-[4px_4px_0_#111111] font-mono-zine text-[10px] leading-[1.4]">
                  FLUX STREET.COFFEE
                  <br />
                  CUNGKUP / SALATIGA
                </div>
              </div>

              {/* Kartu Info & Kontak */}
              <div className="flex flex-col gap-4">
                <div className="p-[22px] border-2 border-[#111111] bg-[#faf7f0] text-[#111111] shadow-[4px_4px_0_#111111]">
                  <h3 className="font-display text-[26px] leading-none uppercase mb-4">
                    Come find us.
                  </h3>
                  <div className="grid grid-cols-[105px_1fr] gap-2.5 py-2.5 border-t border-[#c9c3b7]">
                    <span className="font-mono-zine text-[9px] text-[#766f64]">
                      Our spot
                    </span>
                    <strong className="text-[13px] leading-[1.5]">
                      Jl. Yos Sudarso, Cungkup,
                      <br />
                      Salatiga, Jawa Tengah
                    </strong>
                  </div>
                  <div className="grid grid-cols-[105px_1fr] gap-2.5 py-2.5 border-t border-[#c9c3b7]">
                    <span className="font-mono-zine text-[9px] text-[#766f64]">
                      Opening hours
                    </span>
                    <strong className="text-[13px] leading-[1.5]">
                      16.00 – 00.00 WIB
                    </strong>
                  </div>
                  <div className="grid grid-cols-[105px_1fr] gap-2.5 py-2.5 border-t border-[#c9c3b7]">
                    <span className="font-mono-zine text-[9px] text-[#766f64]">
                      Our concept
                    </span>
                    <strong className="text-[13px] leading-[1.5]">
                      Street bar / Bajaj coffee
                    </strong>
                  </div>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Jl.+Yos+Sudarso%2C+Cungkup%2C+Salatiga"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 w-full inline-flex items-center justify-center gap-2 min-h-[50px] px-5 border-2 border-[#111111] bg-[#facc15] text-[#111111] text-xs font-bold uppercase tracking-[0.08em] shadow-[4px_4px_0_#111111] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[1px_1px_0_#111111] transition-all"
                  >
                    Get directions ↗
                  </a>
                </div>

                <div className="p-[22px] border-2 border-[#111111] bg-[#faf7f0] text-[#111111] shadow-[4px_4px_0_#111111]">
                  <h3 className="font-display text-[26px] leading-none uppercase mb-4">
                    Say hello. Work together.
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}`}
                      target="_blank"
                      rel="noreferrer"
                      className="sm:col-span-2 flex items-center gap-2.5 min-h-[47px] p-2.5 border-[1.5px] border-[#111111] bg-[#facc15] hover:bg-[#0f1fa8] hover:text-white shadow-[3px_3px_0_#111111] font-mono-zine text-[10px] font-medium transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" />
                      WhatsApp / +62 857-2527-2734 ↗
                    </a>
                    <a
                      href={`mailto:${EMAIL_ADDRESS}`}
                      className="flex items-center gap-2.5 min-h-[47px] p-2.5 border-[1.5px] border-[#111111] hover:bg-[#facc15] font-mono-zine text-[10px] transition-colors"
                    >
                      <Mail className="w-4 h-4 shrink-0" />
                      Email us ↗
                    </a>
                    <a
                      href="https://www.instagram.com/flux.streetcoffee/"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2.5 min-h-[47px] p-2.5 border-[1.5px] border-[#111111] hover:bg-[#facc15] font-mono-zine text-[10px] transition-colors"
                    >
                      <InstagramIcon className="w-4 h-4 shrink-0" />
                      Instagram ↗
                    </a>
                  </div>
                  <p className="font-mono-zine mt-4 text-[#6c675f] text-[9px]">
                    COLLABS / POP-UPS / GOOD IDEAS — OUR INBOX IS OPEN.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* DARK EDITORIAL FOOTER */}
      <footer className="pt-9 pb-6 bg-[#111111] text-[#faf7f0] border-t-2 border-[#111111]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-7 border-b border-[#555555]">
            <div className="font-display text-[36px] sm:text-[50px] lg:text-[58px] leading-[0.85] uppercase">
              FLUX<span className="text-[#facc15]"> STREET.</span>
              <br />
              COFFEE
            </div>

            <p className="max-w-[270px] text-[#b6b2a9] text-xs leading-[1.6]">
              In Every Motion, Get a Notion.
              <br />
              Street coffee with a little more motion.
              <br />
              <span className="text-[#facc15]">Salatiga, Indonesia.</span>
            </p>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-5 border-2 border-[#111111] bg-[#facc15] text-[#111111] text-xs font-bold uppercase tracking-[0.08em] shadow-[4px_4px_0_#faf7f0] hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
            >
              Catch the flow ↗
            </a>
          </div>

          <div className="flex flex-col sm:flex-row justify-between gap-4 pt-[18px] text-[#a7a39a] font-mono-zine text-[9px]">
            <span>© 2026 FLUX STREET.COFFEE / ALL RIGHTS RESERVED</span>
            <a href="#home" className="text-[#facc15]">
              Back to top ↑
            </a>
            <span>MADE FOR THE STREETS.</span>
          </div>
        </div>
      </footer>

      {/* Lightbox Modal untuk Foto Signature Menu */}
      {selectedPoster && (
        <div
          onClick={() => setSelectedPoster(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-[2px] flex flex-col items-center justify-center p-4 sm:p-6 gap-3"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-sm sm:max-w-md w-full bg-[#faf7f0] border-2 border-[#111111] p-2.5 sm:p-3 shadow-[7px_7px_0_#facc15]"
          >
            <button
              type="button"
              onClick={() => setSelectedPoster(null)}
              className="absolute -top-3.5 -right-3.5 z-20 bg-[#d9232e] text-white p-2 border-2 border-[#111111] shadow-[3px_3px_0_#111111] active:scale-95 transition-transform cursor-pointer"
              aria-label="Tutup pratinjau menu"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <img
              src={selectedPoster.image}
              alt={selectedPoster.name}
              className="w-full max-h-[76vh] object-contain border-2 border-[#111111] bg-[#f7f4ea]"
            />
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex flex-wrap items-center justify-center gap-2"
          >
            {MENU_ITEMS.map((menu) => {
              const isActive = selectedPoster.id === menu.id;
              return (
                <button
                  key={menu.id}
                  type="button"
                  onClick={() => setSelectedPoster(menu)}
                  className={`px-3.5 py-1.5 font-mono-zine text-xs font-bold border-2 border-[#111111] transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#facc15] text-[#111111] shadow-[3px_3px_0_#111111] -translate-y-0.5"
                      : "bg-[#faf7f0] text-[#111111] hover:bg-white"
                  }`}
                >
                  {menu.name}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Modal Buku Menu Lengkap */}
      {bookModalOpen && (
        <div
          onClick={closeFullMenuBook}
          className="book-scene fixed inset-0 z-50 bg-black/80 backdrop-blur-[2px] flex flex-col items-center justify-center px-4 py-7 sm:p-6 gap-3.5 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`animate-book-modal-enter relative w-full ${
              bookStage === "pages" ? "max-w-md md:max-w-4xl" : "max-w-md"
            }`}
          >
            <button
              type="button"
              onClick={closeFullMenuBook}
              className="absolute -top-3.5 -right-2 sm:-right-3.5 z-40 bg-[#d9232e] text-white p-2 border-2 border-[#111111] shadow-[3px_3px_0_#111111] active:scale-95 transition-transform cursor-pointer"
              aria-label="Tutup buku menu"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {bookStage === "frontCover" && (
              <div
                className={`${
                  isCoverSwinging ? "animate-hardcover-swing-open" : ""
                } book-page-stack relative w-full min-h-[600px] md:h-[620px] lg:h-[640px] mx-auto border-2 border-[#111111] bg-[#d9232e] shadow-[7px_7px_0_#111111] overflow-hidden flex`}
              >
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 left-0 w-6 sm:w-8 bg-[#0f1fa8] border-r-2 border-[#111111] flex flex-col justify-between py-6 items-center z-10"
                >
                  <span className="w-2 h-2 rounded-full bg-[#facc15]" />
                  <span className="w-1 h-24 bg-[#faf7f0]/30" />
                  <span className="w-2 h-2 rounded-full bg-[#facc15]" />
                </div>

                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute top-0 right-7 w-5 h-14 bg-[#facc15] border-x-2 border-b-2 border-[#111111] z-10"
                />

                <div className="flex-1 pl-9 sm:pl-12 pr-5 sm:pr-7 py-6 sm:py-8 flex flex-col items-center justify-center text-center bg-[#d9232e]">
                  <span className="inline-block bg-[#facc15] text-[#111111] font-mono-zine text-[11px] sm:text-xs font-bold uppercase tracking-widest px-3.5 py-1 border-2 border-[#111111] shadow-[3px_3px_0_#111111] mb-5">
                    FLUX STREET.COFFEE
                  </span>

                  <div className="w-32 h-32 sm:w-40 sm:h-40 border-2 border-[#111111] bg-[#faf7f0] p-3 shadow-[4px_4px_0_#111111] flex items-center justify-center mb-5">
                    <img
                      src="/image/Ilustrasi Khas FLUX/flux-lari.png"
                      alt="Cover Buku FLUX Coffee"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <h3 className="font-display text-2xl sm:text-4xl font-bold text-[#facc15] leading-none uppercase">
                    FLUX MENU BOOK
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-[#faf7f0] mt-3 max-w-[270px] leading-relaxed">
                    Daftar menu FLUX Street.Coffee: Coffee, Non Coffee,
                    Refreshment, Tea Based & Klasik Espresso.
                  </p>

                  <button
                    type="button"
                    onClick={handleOpenBookFromCover}
                    disabled={isCoverSwinging}
                    className="mt-7 inline-flex items-center justify-center gap-2 bg-[#facc15] text-[#111111] font-mono-zine text-xs sm:text-sm font-bold px-6 sm:px-8 py-3 sm:py-3.5 border-2 border-[#111111] shadow-[4px_4px_0_#111111] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[1px_1px_0_#111111] transition-all cursor-pointer disabled:opacity-80"
                  >
                    <BookOpen className="w-4 h-4 text-[#d9232e]" />
                    Buka Menu ↗
                  </button>
                </div>
              </div>
            )}

            {bookStage === "pages" && currentBookPage && currentMobileSheet && (
              <div className="book-spread-stage relative">
                {/* Mobile View */}
                <div className="md:hidden relative">
                  {flippingSheet && flippingSheet.scope === "mobile" && (
                    <div
                      aria-hidden="true"
                      className={`${
                        flippingSheet.direction === "next"
                          ? "animate-sheet-swing-left"
                          : "animate-sheet-swing-right"
                      } absolute inset-0 border-2 border-[#111111] ${
                        flippingSheet.sheet.surfaceTone === "white"
                          ? "bg-white"
                          : "bg-[#f7f4ea]"
                      } p-4 flex flex-col justify-between gap-3.5 z-30 pointer-events-none`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-block bg-[#0f1fa8] text-[#facc15] font-mono-zine text-[10px] font-bold px-2.5 py-0.5 border border-[#111111]">
                            {flippingSheet.sheet.tabTitle}
                          </span>
                          <span className="font-mono-zine text-xs font-bold text-[#111111] bg-[#facc15] px-2.5 py-1 border-2 border-[#111111]">
                            {mobileSheetIndex + 1} / {MOBILE_MENU_SHEETS.length}
                          </span>
                        </div>

                        <div>
                          <h3 className="font-display text-lg font-bold text-[#111111] leading-tight uppercase">
                            {flippingSheet.sheet.heading}
                          </h3>
                          <p className="text-xs font-medium text-[#55534d] mt-0.5">
                            {flippingSheet.sheet.subtitle}
                          </p>
                        </div>

                        {renderMenuItemCards(
                          flippingSheet.sheet.items,
                          flippingSheet.sheet.surfaceTone === "white"
                            ? "bg-[#f7f4ea]"
                            : "bg-white",
                        )}
                      </div>

                      <div className="pt-2.5 border-t-2 border-dashed border-[#111111]/25 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 bg-[#facc15] text-[#111111] font-mono-zine text-xs font-bold px-3 py-1.5 border-2 border-[#111111]">
                          <ChevronLeft className="w-4 h-4" />
                          Prev
                        </span>
                        <span className="text-[11px] font-mono-zine text-[#55534d]">
                          {mobileSheetIndex + 1} / {MOBILE_MENU_SHEETS.length}
                        </span>
                        <span className="inline-flex items-center gap-1 bg-[#facc15] text-[#111111] font-mono-zine text-xs font-bold px-3 py-1.5 border-2 border-[#111111]">
                          {isMobileAtLastSheet ? "Back Cover" : "Next"}
                          <ChevronRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  )}

                  <div
                    key={currentMobileSheet.key}
                    className={`animate-spread-reveal-in relative min-h-[600px] border-2 border-[#111111] ${
                      currentMobileSheet.surfaceTone === "white"
                        ? "bg-white"
                        : "bg-[#f7f4ea]"
                    } shadow-[7px_7px_0_#111111] p-4 flex flex-col justify-between gap-3.5`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-block bg-[#0f1fa8] text-[#facc15] font-mono-zine text-[10px] font-bold px-2.5 py-0.5 border border-[#111111]">
                          {currentMobileSheet.tabTitle}
                        </span>

                        <span className="font-mono-zine text-xs font-bold text-[#111111] bg-[#facc15] px-2.5 py-1 border-2 border-[#111111]">
                          {mobileSheetIndex + 1} / {MOBILE_MENU_SHEETS.length}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-lg font-bold text-[#111111] leading-tight uppercase">
                          {currentMobileSheet.heading}
                        </h3>
                        <p className="text-xs font-medium text-[#55534d] mt-0.5">
                          {currentMobileSheet.subtitle}
                        </p>
                      </div>

                      {renderMenuItemCards(
                        currentMobileSheet.items,
                        currentMobileSheet.surfaceTone === "white"
                          ? "bg-[#f7f4ea]"
                          : "bg-white",
                      )}
                    </div>

                    <div className="pt-2.5 border-t-2 border-dashed border-[#111111]/25 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={handlePrevPage}
                        disabled={Boolean(flippingSheet)}
                        className="inline-flex items-center gap-1 bg-[#facc15] text-[#111111] font-mono-zine text-xs font-bold px-3 py-2 border-2 border-[#111111] shadow-[3px_3px_0_#111111] active:scale-95 transition-all cursor-pointer disabled:opacity-60"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        Prev
                      </button>

                      <span className="text-[11px] font-mono-zine text-[#55534d]">
                        {mobileSheetIndex + 1} / {MOBILE_MENU_SHEETS.length}
                      </span>

                      <button
                        type="button"
                        onClick={handleNextPage}
                        disabled={Boolean(flippingSheet)}
                        className="inline-flex items-center gap-1 bg-[#facc15] text-[#111111] font-mono-zine text-xs font-bold px-3 py-2 border-2 border-[#111111] shadow-[3px_3px_0_#111111] active:scale-95 transition-all cursor-pointer disabled:opacity-60"
                      >
                        {isMobileAtLastSheet ? "Back Cover" : "Next"}
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Desktop Spread View */}
                <div className="hidden md:block relative">
                  {flippingSheet &&
                    flippingSheet.scope === "desktop" &&
                    flippingSheet.direction === "next" && (
                      <div
                        aria-hidden="true"
                        className="animate-sheet-swing-left absolute top-0 bottom-0 right-0 w-1/2 border-2 border-[#111111] bg-white p-6 flex flex-col justify-between gap-4 z-30 pointer-events-none"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-block bg-[#d9232e] text-white font-mono-zine text-[11px] font-bold px-2.5 py-1 border-2 border-[#111111]">
                              {flippingSheet.page.right.badge}
                            </span>
                            <span className="font-mono-zine text-xs font-bold text-[#55534d]">
                              HAL. {flippingSheet.page.pageNumber}
                            </span>
                          </div>

                          <div className="min-h-[52px]">
                            <h3 className="font-display text-xl font-bold text-[#111111] leading-tight uppercase">
                              {flippingSheet.page.right.heading}
                            </h3>
                            <p className="text-xs font-medium text-[#55534d] mt-0.5">
                              {flippingSheet.page.right.subtitle}
                            </p>
                          </div>

                          {flippingSheet.page.right.items.length > 0 ? (
                            renderMenuItemCards(
                              flippingSheet.page.right.items,
                              "bg-[#f7f4ea]",
                            )
                          ) : (
                            <div className="border-2 border-dashed border-[#111111]/40 bg-[#f7f4ea] p-4 text-xs font-medium text-[#55534d] leading-relaxed">
                              {flippingSheet.page.right.emptyNote}
                            </div>
                          )}
                        </div>

                        <div className="pt-3 border-t-2 border-dashed border-[#111111]/25 flex items-center justify-between gap-2 text-xs font-mono-zine text-[#55534d]">
                          <span className="truncate">
                            {flippingSheet.page.footerNote}
                          </span>
                          <span className="font-display text-[#d9232e]">
                            FLUX
                          </span>
                        </div>
                      </div>
                    )}

                  {flippingSheet &&
                    flippingSheet.scope === "desktop" &&
                    flippingSheet.direction === "prev" && (
                      <div
                        aria-hidden="true"
                        className="animate-sheet-swing-right absolute top-0 bottom-0 left-0 w-1/2 border-2 border-[#111111] bg-[#f7f4ea] p-6 flex flex-col justify-between gap-4 z-30 pointer-events-none"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-block bg-[#0f1fa8] text-[#facc15] font-mono-zine text-[11px] font-bold px-2.5 py-1 border-2 border-[#111111]">
                              {flippingSheet.page.left.badge}
                            </span>
                            <span className="font-mono-zine text-xs font-bold text-[#111111] bg-[#facc15] px-2.5 py-1 border-2 border-[#111111]">
                              HAL. {flippingSheet.page.pageNumber}
                            </span>
                          </div>

                          <div className="min-h-[52px]">
                            <h3 className="font-display text-xl font-bold text-[#111111] leading-tight uppercase">
                              {flippingSheet.page.left.heading}
                            </h3>
                            <p className="text-xs font-medium text-[#55534d] mt-0.5">
                              {flippingSheet.page.left.subtitle}
                            </p>
                          </div>

                          {renderMenuItemCards(
                            flippingSheet.page.left.items,
                            "bg-white",
                          )}
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-3 border-t-2 border-dashed border-[#111111]/25 text-[11px] font-mono-zine text-[#55534d]">
                          <span>FLUX COFFEE</span>
                          <span>HAL. {flippingSheet.page.pageNumber}</span>
                        </div>
                      </div>
                    )}

                  <div
                    key={currentBookPage.id}
                    className="animate-spread-reveal-in relative h-[620px] lg:h-[640px] border-2 border-[#111111] bg-[#f7f4ea] shadow-[8px_8px_0_#111111] grid grid-cols-2 items-stretch overflow-hidden"
                  >
                    <div
                      aria-hidden="true"
                      className="block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-5 book-center-gutter z-20 pointer-events-none"
                    />

                    {/* Halaman Kiri */}
                    <div className="h-full bg-[#f7f4ea] p-6 border-r border-[#111111] flex flex-col justify-between gap-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-block bg-[#0f1fa8] text-[#facc15] font-mono-zine text-[11px] font-bold px-2.5 py-1 border-2 border-[#111111]">
                            {currentBookPage.left.badge}
                          </span>

                          <span className="font-mono-zine text-xs font-bold text-[#111111] bg-[#facc15] px-2.5 py-1 border-2 border-[#111111]">
                            HAL. {currentBookPage.pageNumber}
                          </span>
                        </div>

                        <div className="min-h-[52px]">
                          <h3 className="font-display text-xl font-bold text-[#111111] leading-tight uppercase">
                            {currentBookPage.left.heading}
                          </h3>
                          <p className="text-xs font-medium text-[#55534d] mt-0.5">
                            {currentBookPage.left.subtitle}
                          </p>
                        </div>

                        {renderMenuItemCards(
                          currentBookPage.left.items,
                          "bg-white",
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-3 border-t-2 border-dashed border-[#111111]/25">
                        <button
                          type="button"
                          onClick={handlePrevPage}
                          disabled={Boolean(flippingSheet)}
                          className="inline-flex items-center gap-1 bg-[#facc15] text-[#111111] font-mono-zine text-xs font-bold px-3.5 py-2 border-2 border-[#111111] shadow-[3px_3px_0_#111111] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all cursor-pointer disabled:opacity-60"
                        >
                          <ChevronLeft className="w-4 h-4" />
                          Prev
                        </button>

                        <span className="text-[11px] font-mono-zine text-[#55534d]">
                          {activePageIndex + 1} / {MENU_BOOK_PAGES.length}
                        </span>
                      </div>
                    </div>

                    {/* Halaman Kanan */}
                    <div className="h-full bg-white p-6 border-l border-[#111111] flex flex-col justify-between gap-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-block bg-[#d9232e] text-white font-mono-zine text-[11px] font-bold px-2.5 py-1 border-2 border-[#111111]">
                            {currentBookPage.right.badge}
                          </span>
                          <span className="font-mono-zine text-xs font-bold text-[#55534d]">
                            HAL. {currentBookPage.pageNumber}
                          </span>
                        </div>

                        <div className="min-h-[52px]">
                          <h3 className="font-display text-xl font-bold text-[#111111] leading-tight uppercase">
                            {currentBookPage.right.heading}
                          </h3>
                          <p className="text-xs font-medium text-[#55534d] mt-0.5">
                            {currentBookPage.right.subtitle}
                          </p>
                        </div>

                        {currentBookPage.right.items.length > 0 ? (
                          renderMenuItemCards(
                            currentBookPage.right.items,
                            "bg-[#f7f4ea]",
                          )
                        ) : (
                          <div className="border-2 border-dashed border-[#111111]/40 bg-[#f7f4ea] p-4 text-xs font-medium text-[#55534d] leading-relaxed">
                            {currentBookPage.right.emptyNote}
                          </div>
                        )}
                      </div>

                      <div className="pt-3 border-t-2 border-dashed border-[#111111]/25 flex items-center justify-between gap-2 text-xs font-mono-zine text-[#55534d]">
                        <span className="truncate">
                          {currentBookPage.footerNote}
                        </span>

                        <button
                          type="button"
                          onClick={handleNextPage}
                          disabled={Boolean(flippingSheet)}
                          className="inline-flex items-center gap-1 bg-[#facc15] text-[#111111] font-mono-zine text-xs font-bold px-3.5 py-2 border-2 border-[#111111] shadow-[3px_3px_0_#111111] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all cursor-pointer shrink-0 disabled:opacity-60"
                        >
                          {isDesktopAtLastSpread ? "Back Cover" : "Next"}
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {bookStage === "backCover" && (
              <div className="animate-spread-reveal-in book-back-stack relative w-full min-h-[600px] md:h-[620px] lg:h-[640px] mx-auto border-2 border-[#111111] bg-[#0f1fa8] shadow-[7px_7px_0_#111111] overflow-hidden flex">
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 right-0 w-6 sm:w-8 bg-[#d9232e] border-l-2 border-[#111111] flex flex-col justify-between py-6 items-center z-10"
                >
                  <span className="w-2 h-2 rounded-full bg-[#facc15]" />
                  <span className="w-1 h-24 bg-[#faf7f0]/35" />
                  <span className="w-2 h-2 rounded-full bg-[#facc15]" />
                </div>

                <div className="flex-1 pr-9 sm:pr-12 pl-5 sm:pl-7 py-6 sm:py-8 flex flex-col items-center justify-center text-center bg-[#0f1fa8] text-[#faf7f0]">
                  <span className="inline-block bg-[#facc15] text-[#111111] font-mono-zine text-[11px] sm:text-xs font-bold px-3.5 py-1 border-2 border-[#111111] shadow-[3px_3px_0_#111111] mb-5">
                    END OF MENU BOOK
                  </span>

                  <div className="w-28 h-28 sm:w-32 sm:h-32 border-2 border-[#111111] bg-[#faf7f0] p-3 shadow-[4px_4px_0_#111111] flex items-center justify-center mb-5">
                    <img
                      src="/image/Logo & Identitas/bajaj-flux.png"
                      alt="Back Cover FLUX Coffee"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#facc15] leading-tight uppercase">
                    IN EVERY MOTION FLUX GET A NOTION.
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-[#faf7f0]/90 mt-2.5 max-w-[270px] leading-relaxed">
                    Jalan Yos Sudarso, Cungkup, Salatiga • Buka 16.00 – 00.00
                  </p>

                  <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleBackToLastPageFromBackCover}
                      className="inline-flex items-center gap-1.5 bg-[#facc15] text-[#111111] font-mono-zine text-xs font-bold px-4 py-2.5 border-2 border-[#111111] shadow-[3px_3px_0_#111111] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Kembali ke Menu
                    </button>

                    <button
                      type="button"
                      onClick={handleBackToCover}
                      className="inline-flex items-center gap-1.5 bg-[#faf7f0] text-[#111111] font-mono-zine text-xs font-bold px-4 py-2.5 border-2 border-[#111111] shadow-[3px_3px_0_#111111] hover:bg-white transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Cover Depan
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {(bookStage === "pages" || bookStage === "backCover") && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex flex-wrap items-center justify-center gap-2"
            >
              {MENU_BOOK_PAGES.map((page, idx) => {
                const isActive =
                  bookStage === "pages" && idx === activePageIndex;
                return (
                  <button
                    key={page.id}
                    type="button"
                    onClick={() => goToPage(idx)}
                    className={`px-3.5 py-1.5 font-mono-zine text-xs font-bold border-2 border-[#111111] transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#facc15] text-[#111111] shadow-[3px_3px_0_#111111] -translate-y-0.5"
                        : "bg-[#faf7f0] text-[#111111] hover:bg-white"
                    }`}
                  >
                    {page.tabTitle.toUpperCase()}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setBookStage("backCover")}
                className={`px-3.5 py-1.5 font-mono-zine text-xs font-bold border-2 border-[#111111] transition-all cursor-pointer ${
                  bookStage === "backCover"
                    ? "bg-[#facc15] text-[#111111] shadow-[3px_3px_0_#111111] -translate-y-0.5"
                    : "bg-[#faf7f0] text-[#111111] hover:bg-white"
                }`}
              >
                BACK COVER
              </button>
            </div>
          )}
        </div>
      )}

      {/* Modal Buku Dokumentasi */}
      {docModalOpen && (
        <div
          onClick={closeDocBook}
          className="book-scene fixed inset-0 z-50 bg-black/80 backdrop-blur-[2px] flex flex-col items-center justify-center px-4 py-7 sm:p-6 gap-3.5 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`animate-book-modal-enter relative w-full ${
              docStage === "pages" ? "max-w-md md:max-w-5xl" : "max-w-md"
            }`}
          >
            <button
              type="button"
              onClick={closeDocBook}
              className="absolute -top-3.5 -right-2 sm:-right-3.5 z-40 bg-[#d9232e] text-white p-2 border-2 border-[#111111] shadow-[3px_3px_0_#111111] active:scale-95 transition-transform cursor-pointer"
              aria-label="Tutup buku dokumentasi"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {docStage === "frontCover" && (
              <div
                className={`${
                  isDocCoverSwinging ? "animate-hardcover-swing-open" : ""
                } book-page-stack relative w-full h-[540px] sm:h-[560px] lg:h-[600px] mx-auto border-2 border-[#111111] bg-[#d9232e] shadow-[7px_7px_0_#111111] overflow-hidden flex`}
              >
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 left-0 w-6 sm:w-8 bg-[#0f1fa8] border-r-2 border-[#111111] flex flex-col justify-between py-6 items-center z-10"
                >
                  <span className="w-2 h-2 rounded-full bg-[#facc15]" />
                  <span className="w-1 h-24 bg-[#faf7f0]/30" />
                  <span className="w-2 h-2 rounded-full bg-[#facc15]" />
                </div>

                <div className="flex-1 pl-9 sm:pl-12 pr-5 sm:pr-7 py-6 sm:py-8 flex flex-col items-center justify-center text-center bg-[#d9232e]">
                  <span className="inline-block bg-[#facc15] text-[#111111] font-mono-zine text-[11px] sm:text-xs font-bold uppercase tracking-widest px-3.5 py-1 border-2 border-[#111111] shadow-[3px_3px_0_#111111] mb-4">
                    DOCUMENTARY ARCHIVE
                  </span>

                  <div className="w-28 h-28 sm:w-36 sm:h-36 border-2 border-[#111111] bg-[#faf7f0] p-2.5 shadow-[4px_4px_0_#111111] flex items-center justify-center mb-4">
                    <img
                      src="/image/Logo & Identitas/Logo Flux.png"
                      alt="Cover Buku Dokumentasi FLUX"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <h3 className="font-display text-2xl sm:text-4xl font-bold text-[#facc15] leading-tight uppercase">
                    ARSIP CERITA FLUX
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-[#faf7f0] mt-2 max-w-[270px] leading-relaxed">
                    Chapter I Team's Flux, Chapter II Pop-Up Event & Chapter III
                    Holidays and Observances.
                  </p>

                  <button
                    type="button"
                    onClick={handleOpenDocFromCover}
                    disabled={isDocCoverSwinging}
                    className="mt-6 inline-flex items-center justify-center gap-2 bg-[#facc15] text-[#111111] font-mono-zine text-xs sm:text-sm font-bold px-6 sm:px-8 py-3 sm:py-3.5 border-2 border-[#111111] shadow-[4px_4px_0_#111111] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[1px_1px_0_#111111] transition-all cursor-pointer disabled:opacity-80"
                  >
                    <Images className="w-4 h-4 text-[#d9232e]" />
                    Buka Dokumentasi ↗
                  </button>
                </div>
              </div>
            )}

            {docStage === "pages" &&
              currentDocMobileStep &&
              currentDocDesktopSpread && (
                <div className="book-spread-stage relative">
                  <div className="md:hidden relative">
                    {docFlippingSheet &&
                      docFlippingSheet.scope === "mobile" && (
                        <div
                          aria-hidden="true"
                          className={`${
                            docFlippingSheet.direction === "next"
                              ? "animate-sheet-swing-left"
                              : "animate-sheet-swing-right"
                          } absolute inset-0 h-[540px] sm:h-[560px] border-2 border-[#111111] bg-[#f7f4ea] p-4 flex flex-col justify-between gap-2.5 overflow-hidden z-30 pointer-events-none`}
                        >
                          <div className="min-h-0 flex-1 flex flex-col justify-between gap-2.5">
                            <div className="flex items-center justify-between gap-2 shrink-0">
                              <span className="inline-flex items-center gap-1 bg-white text-[#111111] font-mono-zine text-[11px] font-bold px-2.5 py-1 border-2 border-[#111111]">
                                <RotateCcw className="w-3 h-3" />
                                Cover
                              </span>

                              <span className="font-mono-zine text-xs font-bold text-[#111111] bg-white px-2.5 py-1 border-2 border-[#111111]">
                                {docFlippingSheet.step.number}
                              </span>
                            </div>

                            <div className="min-h-0 flex-1">
                              {renderNumberedDocBody(
                                docFlippingSheet.step,
                                true,
                              )}
                            </div>
                          </div>

                          <div className="pt-2 border-t-2 border-dashed border-[#111111]/25 flex items-center justify-between gap-2 shrink-0">
                            <span className="inline-flex items-center gap-1 bg-[#facc15] text-[#111111] font-mono-zine text-xs font-bold px-3 py-2 border-2 border-[#111111]">
                              <ChevronLeft className="w-4 h-4" />
                              Prev
                            </span>

                            <span className="font-mono-zine text-xs font-bold text-[#111111]">
                              {docFlippingSheet.step.number}
                            </span>

                            <span className="inline-flex items-center gap-1 bg-[#facc15] text-[#111111] font-mono-zine text-xs font-bold px-3 py-2 border-2 border-[#111111]">
                              {isDocMobileAtLastStep ? "Back Cover" : "Next"}
                              <ChevronRight className="w-4 h-4" />
                            </span>
                          </div>
                        </div>
                      )}

                    <div
                      key={currentDocMobileStep.key}
                      className="animate-spread-reveal-in relative h-[540px] sm:h-[560px] border-2 border-[#111111] bg-[#f7f4ea] shadow-[7px_7px_0_#111111] p-4 flex flex-col justify-between gap-2.5 overflow-hidden"
                    >
                      <div className="min-h-0 flex-1 flex flex-col justify-between gap-2.5">
                        <div className="flex items-center justify-between gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={handleBackToDocCover}
                            className="inline-flex items-center gap-1 bg-white text-[#111111] font-mono-zine text-[11px] font-bold px-2.5 py-1 border-2 border-[#111111] shadow-[2px_2px_0_#111111] hover:bg-[#facc15] transition-colors cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" />
                            Cover
                          </button>

                          <span className="font-mono-zine text-xs font-bold text-[#111111] bg-white px-2.5 py-1 border-2 border-[#111111]">
                            {currentDocMobileStep.number}
                          </span>
                        </div>

                        <div className="min-h-0 flex-1">
                          {renderNumberedDocBody(currentDocMobileStep, true)}
                        </div>
                      </div>

                      <div className="pt-2 border-t-2 border-dashed border-[#111111]/25 flex items-center justify-between gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={handlePrevDocPage}
                          disabled={Boolean(docFlippingSheet)}
                          className="inline-flex items-center gap-1 bg-[#facc15] text-[#111111] font-mono-zine text-xs font-bold px-3 py-2 border-2 border-[#111111] shadow-[3px_3px_0_#111111] active:scale-95 transition-all cursor-pointer disabled:opacity-60"
                        >
                          <ChevronLeft className="w-4 h-4" />
                          Prev
                        </button>

                        <span className="font-mono-zine text-xs font-bold text-[#111111]">
                          {currentDocMobileStep.number}
                        </span>

                        <button
                          type="button"
                          onClick={handleNextDocPage}
                          disabled={Boolean(docFlippingSheet)}
                          className="inline-flex items-center gap-1 bg-[#facc15] text-[#111111] font-mono-zine text-xs font-bold px-3 py-2 border-2 border-[#111111] shadow-[3px_3px_0_#111111] active:scale-95 transition-all cursor-pointer disabled:opacity-60"
                        >
                          {isDocMobileAtLastStep ? "Back Cover" : "Next"}
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="hidden md:block relative">
                    {docFlippingSheet &&
                      docFlippingSheet.scope === "desktop" && (
                        <div
                          aria-hidden="true"
                          className={`${
                            docFlippingSheet.direction === "next"
                              ? "animate-sheet-swing-left"
                              : "animate-sheet-swing-right"
                          } absolute top-0 bottom-0 ${
                            docFlippingSheet.direction === "next"
                              ? "right-0"
                              : "left-0"
                          } w-1/2 border-2 border-[#111111] bg-white p-6 flex flex-col justify-between gap-3 overflow-hidden z-30 pointer-events-none`}
                        >
                          <div className="flex items-center justify-between shrink-0">
                            <span className="font-mono-zine text-xs font-bold text-[#111111] bg-[#f7f4ea] px-2.5 py-1 border-2 border-[#111111]">
                              {docFlippingSheet.direction === "next"
                                ? docFlippingSheet.spread.right?.number
                                : docFlippingSheet.spread.left?.number}
                            </span>
                          </div>
                        </div>
                      )}

                    <div
                      key={currentDocDesktopSpread.id}
                      className="animate-spread-reveal-in relative h-[560px] lg:h-[600px] border-2 border-[#111111] bg-[#f7f4ea] shadow-[8px_8px_0_#111111] grid grid-cols-2 items-stretch overflow-hidden"
                    >
                      <div
                        aria-hidden="true"
                        className="block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-5 book-center-gutter z-20 pointer-events-none"
                      />

                      <div className="h-full min-h-0 bg-[#f7f4ea] p-6 border-r border-[#111111] flex flex-col justify-between gap-3 overflow-hidden">
                        <div className="flex items-center justify-between gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={handleBackToDocCover}
                            className="inline-flex items-center gap-1.5 bg-white text-[#111111] font-mono-zine text-xs font-bold px-3 py-1.5 border-2 border-[#111111] shadow-[2px_2px_0_#111111] hover:bg-[#facc15] transition-colors cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            Cover
                          </button>

                          <span className="font-mono-zine text-xs font-bold text-[#111111] bg-white px-2.5 py-1 border-2 border-[#111111]">
                            {currentDocDesktopSpread.left?.number}
                          </span>
                        </div>

                        <div className="min-h-0 flex-1 flex flex-col justify-between">
                          {renderNumberedDocBody(currentDocDesktopSpread.left)}
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-2.5 border-t-2 border-dashed border-[#111111]/25 shrink-0">
                          <button
                            type="button"
                            onClick={handlePrevDocPage}
                            disabled={Boolean(docFlippingSheet)}
                            className="inline-flex items-center gap-1 bg-[#facc15] text-[#111111] font-mono-zine text-xs font-bold px-3.5 py-2 border-2 border-[#111111] shadow-[3px_3px_0_#111111] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all cursor-pointer disabled:opacity-60"
                          >
                            <ChevronLeft className="w-4 h-4" />
                            Prev
                          </button>

                          <span className="font-mono-zine text-xs font-bold text-[#111111]">
                            {currentDocDesktopSpread.left?.number}
                          </span>
                        </div>
                      </div>

                      <div className="h-full min-h-0 bg-white p-6 border-l border-[#111111] flex flex-col justify-between gap-3 overflow-hidden">
                        <div className="flex items-center justify-between gap-2 shrink-0">
                          <span className="font-mono-zine text-[11px] font-bold text-[#55534d]">
                            FLUX COFFEE
                          </span>

                          <span className="font-mono-zine text-xs font-bold text-[#111111] bg-[#f7f4ea] px-2.5 py-1 border-2 border-[#111111]">
                            {currentDocDesktopSpread.right?.number ?? ""}
                          </span>
                        </div>

                        <div className="min-h-0 flex-1 flex flex-col justify-between">
                          {renderNumberedDocBody(currentDocDesktopSpread.right)}
                        </div>

                        <div className="pt-2.5 border-t-2 border-dashed border-[#111111]/25 flex items-center justify-between gap-2 text-xs font-mono-zine text-[#55534d] shrink-0">
                          <span className="font-mono-zine text-xs font-bold text-[#111111]">
                            {currentDocDesktopSpread.right?.number ?? ""}
                          </span>

                          <button
                            type="button"
                            onClick={handleNextDocPage}
                            disabled={Boolean(docFlippingSheet)}
                            className="inline-flex items-center gap-1 bg-[#facc15] text-[#111111] font-mono-zine text-xs font-bold px-3.5 py-2 border-2 border-[#111111] shadow-[3px_3px_0_#111111] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all cursor-pointer shrink-0 disabled:opacity-60"
                          >
                            {isDocDesktopAtLastSpread ? "Back Cover" : "Next"}
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            {docStage === "backCover" && (
              <div className="animate-spread-reveal-in book-back-stack relative w-full h-[540px] sm:h-[560px] lg:h-[600px] mx-auto border-2 border-[#111111] bg-[#0f1fa8] shadow-[7px_7px_0_#111111] overflow-hidden flex">
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 right-0 w-6 sm:w-8 bg-[#d9232e] border-l-2 border-[#111111] flex flex-col justify-between py-6 items-center z-10"
                >
                  <span className="w-2 h-2 rounded-full bg-[#facc15]" />
                  <span className="w-1 h-24 bg-[#faf7f0]/35" />
                  <span className="w-2 h-2 rounded-full bg-[#facc15]" />
                </div>

                <div className="flex-1 pr-9 sm:pr-12 pl-5 sm:pl-7 py-6 sm:py-8 flex flex-col items-center justify-center text-center bg-[#0f1fa8] text-[#faf7f0]">
                  <span className="inline-block bg-[#facc15] text-[#111111] font-mono-zine text-[11px] sm:text-xs font-bold px-3.5 py-1 border-2 border-[#111111] shadow-[3px_3px_0_#111111] mb-4">
                    END OF ARCHIVE • 3 CHAPTERS
                  </span>

                  <div className="w-24 h-24 sm:w-28 sm:h-28 border-2 border-[#111111] bg-[#faf7f0] p-2.5 shadow-[4px_4px_0_#111111] flex items-center justify-center mb-4">
                    <img
                      src="/image/Logo & Identitas/Logo Flux.png"
                      alt="Back Cover Dokumentasi FLUX"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#facc15] leading-tight uppercase">
                    EVERY MOTION KEEPS THE STORY ALIVE.
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-[#faf7f0]/90 mt-2 max-w-[270px] leading-relaxed">
                    Dokumentasi FLUX Coffee • Salatiga Street Bar
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleBackToLastDocPageFromBackCover}
                      className="inline-flex items-center gap-1.5 bg-[#facc15] text-[#111111] font-mono-zine text-xs font-bold px-4 py-2.5 border-2 border-[#111111] shadow-[3px_3px_0_#111111] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Kembali ke Halaman
                    </button>

                    <button
                      type="button"
                      onClick={handleBackToDocCover}
                      className="inline-flex items-center gap-1.5 bg-[#faf7f0] text-[#111111] font-mono-zine text-xs font-bold px-4 py-2.5 border-2 border-[#111111] shadow-[3px_3px_0_#111111] hover:bg-white transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Cover Depan
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Lightbox Zoom Foto Dokumentasi */}
      {zoomedDocPhoto && (
        <div
          onClick={() => setZoomedDocPhoto(null)}
          className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-[2px] flex flex-col items-center justify-center p-4 sm:p-6 gap-3"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-md w-full bg-[#faf7f0] border-2 border-[#111111] p-3 shadow-[7px_7px_0_#facc15]"
          >
            <button
              type="button"
              onClick={() => setZoomedDocPhoto(null)}
              className="absolute -top-3.5 -right-3.5 z-20 bg-[#d9232e] text-white p-2 border-2 border-[#111111] shadow-[3px_3px_0_#111111] active:scale-95 transition-transform cursor-pointer"
              aria-label="Tutup zoom foto dokumentasi"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <img
              src={zoomedDocPhoto.src}
              alt={zoomedDocPhoto.caption}
              className="w-full max-h-[72vh] object-contain border-2 border-[#111111] bg-white"
            />

            <div className="mt-2.5 px-1 flex items-center justify-between gap-2">
              <span className="font-display text-sm font-bold text-[#111111]">
                {zoomedDocPhoto.caption}
              </span>
              <span className="font-mono-zine text-[10px] font-bold text-[#d9232e]">
                {zoomedDocPhoto.chapterTitle}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
