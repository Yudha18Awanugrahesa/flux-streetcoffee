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
  Compass,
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

function FluxImage({
  src,
  alt,
  className = "",
  fallbackLabel = "FLUX",
  ...rest
}) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [fallbackIdx, setFallbackIdx] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setFallbackIdx(0);
    setFailed(false);
  }, [src]);

  const handleError = () => {
    const match = src.match(/^(.*?)(\.[^./?#]+)(\?.*)?$/);
    if (!match) {
      setFailed(true);
      return;
    }

    const [, base, ext, query = ""] = match;
    const candidates = [
      ext.toLowerCase(),
      ext.toUpperCase(),
      ".png",
      ".jpg",
      ".jpeg",
      ".PNG",
      ".JPG",
      ".JPEG",
    ]
      .filter((v, i, arr) => v !== ext && arr.indexOf(v) === i)
      .map((candidateExt) => `${base}${candidateExt}${query}`);

    if (fallbackIdx < candidates.length) {
      const nextUrl = candidates[fallbackIdx];
      setFallbackIdx((prev) => prev + 1);
      setCurrentSrc(nextUrl);
    } else {
      setFailed(true);
    }
  };

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-fluxBlue text-fluxCream px-2 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Coffee className="w-5 h-5 text-fluxYellow mb-1 shrink-0" />
        <span className="font-display text-[10px] font-bold tracking-wider uppercase text-fluxYellow leading-tight">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      onError={handleError}
      className={className}
      {...rest}
    />
  );
}

const MENU_ITEMS = [
  {
    id: 1,
    name: "CORNSTAR",
    tagline: "Sweet Meets Cheese",
    description:
      "Sensasi 'jasuke' dalam minuman creamy, gurih keju, dan manis yang pas.",
    ingredients: ["Sweet Corn", "Creamy Milk", "Cheese Cream"],
    image: "/image/Signature Menu/cornstar.png",
  },
  {
    id: 2,
    name: "SUNSET POP",
    tagline: "Sunset Vibes in a Cup",
    description:
      "Bold espresso, kesegaran jeruk pilihan, dan secret foam creamy untuk sore hari.",
    ingredients: ["Bold Coffee", "Fresh Orange", "Secret Foam"],
    image: "/image/Signature Menu/sunset-pop.png",
  },
  {
    id: 3,
    name: "ORANGE POP",
    tagline: "Orange Meets Cloudy Foam",
    description:
      "Kesegaran perasan jeruk pilihan berpadu secret cream foam yang lembut.",
    ingredients: ["Fresh Orange", "Secret Cream Foam"],
    image: "/image/Signature Menu/orange-pop.png",
  },
];

const DOKUMENTASI_ITEMS = [
  {
    id: 1,
    tag: "UNIT SALATIGA",
    title: "Bajaj Bar Operasional",
    description:
      "Konsep street coffee bajaj sejak 15 Mei 2026 di Jl. Yos Sudarso, Cungkup.",
    image: "/image/Hero & Unit Bajaj/Foto Unit saat operasional.PNG",
  },
  {
    id: 2,
    tag: "BEHIND THE BAR",
    title: "Barista & Pelayanan",
    description:
      "Keseimbangan kualitas produk dan pelayanan ramah di setiap racikan.",
    image: "/image/Dokumentasi Operasional & Suasana/Barista.jpg",
  },
  {
    id: 3,
    tag: "CREW & CUP",
    title: "Cup & Tim FLUX",
    description:
      "Dokumentasi gelas dan tim FLUX bersama pelanggan di lapangan.",
    image: "/image/Logo & Identitas/CUP-FLUX.png",
  },
  {
    id: 4,
    tag: "EVENT POP-UP",
    title: "Layout Bajaj Event",
    description: "Penataan unit bajaj untuk kebutuhan kegiatan dan kolaborasi.",
    image: "/image/Hero & Unit Bajaj/Bajaj event.png",
  },
  {
    id: 5,
    tag: "NIGHT VIBES",
    title: "Suasana Nongkrong Malam",
    description:
      "Momen santai sore hingga tengah malam bersama teman di spot Cungkup.",
    image: "/image/Dokumentasi Operasional & Suasana/malam.png",
  },
  {
    id: 6,
    tag: "FRESH BREW",
    title: "Racikan Kopi & Non-Kopi",
    description:
      "Proses penyeduhan langsung dari dalam bar bajaj dengan bahan pilihan.",
    image: "/image/Signature Menu/Racikan.png",
  },
  {
    id: 7,
    tag: "COMMUNITY",
    title: "Temu & Kolaborasi",
    description:
      "Ruang terbuka untuk bertukar cerita, ide, dan karya bareng komunitas.",
    image: "/image/Event Popup/TODEA GARDEN & EATERY/ABD03462.jpg",
  },
  {
    id: 8,
    tag: "STREET SPOT",
    title: "Sudut Jalan Yos Sudarso",
    description:
      "Kehadiran FLUX StreetCoffee yang menyatu dengan ritme jalanan Salatiga.",
    image: "/image/Dokumentasi Operasional & Suasana/Sudut-Flux.png",
  },
];

const MENU_BOOK_PAGES = [
  {
    id: "spread-coffee",
    tabTitle: "COFFEE",
    pageNumber: "01",
    footerNote: "Jl. Yos Sudarso, Cungkup, Salatiga • 16.00 – 00.00",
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
    footerNote: "WhatsApp: 62 857-2527-2734 • IG: @flux.streetcoffee",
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
          badge: "T1",
          path: "Dokumentasi Operasional & Suasana/Tim1.png",
          caption: "Tim1.png • Team's Flux",
        },
        {
          badge: "T2",
          path: "Dokumentasi Operasional & Suasana/Tim2.png",
          caption: "Tim2.png • Team's Flux",
        },
        {
          badge: "T3",
          path: "Dokumentasi Operasional & Suasana/Tim3.png",
          caption: "Tim3.png • Team's Flux",
        },
        {
          badge: "T4",
          path: "Dokumentasi Operasional & Suasana/Tim4.png",
          caption: "Tim4.png • Team's Flux",
        },
      ],
    },
    {
      subtitle: "Halaman 2 / 4 • Persiapan racikan dan ritme kerja tim.",
      photos: [
        {
          badge: "T5",
          path: "Dokumentasi Operasional & Suasana/Tim5.png",
          caption: "Tim5.png • Team's Flux",
        },
        {
          badge: "BAR",
          path: "Dokumentasi Operasional & Suasana/Barista.jpg",
          caption: "Barista.jpg • Team's Flux",
        },
        {
          badge: "CRW",
          path: "Dokumentasi Operasional & Suasana/Foto Crew.JPG",
          caption: "Foto Crew.JPG • Team's Flux",
        },
        {
          badge: "CUP",
          path: "Dokumentasi Operasional & Suasana/Foto Produk Cup dengan crew.jpg",
          caption: "Foto Produk Cup dengan crew.jpg • Team's Flux",
        },
      ],
    },
    {
      subtitle: "Halaman 3 / 4 • Momen santai dan kebersamaan kru FLUX.",
      photos: [
        {
          badge: "P1",
          path: "Dokumentasi Operasional & Suasana/Pelanggan.PNG",
          caption: "Pelanggan.PNG • Team's Flux",
        },
        {
          badge: "P2",
          path: "Dokumentasi Operasional & Suasana/Pelanggan (2).PNG",
          caption: "Pelanggan (2).PNG • Team's Flux",
        },
        {
          badge: "P3",
          path: "Dokumentasi Operasional & Suasana/Pelanggan (3).PNG",
          caption: "Pelanggan (3).PNG • Team's Flux",
        },
        {
          badge: "MLM",
          path: "Dokumentasi Operasional & Suasana/malam.png",
          caption: "malam.png • Team's Flux",
        },
      ],
    },
    {
      subtitle: "Halaman 4 / 4 • Energi gerak tim menemani tiap langkah.",
      photos: [
        {
          badge: "ALT",
          path: "Dokumentasi Operasional & Suasana/Foto Alat dan Bar.PNG",
          caption: "Foto Alat dan Bar.PNG • Team's Flux",
        },
        {
          badge: "MNU",
          path: "Dokumentasi Operasional & Suasana/Foto Menu.jpg",
          caption: "Foto Menu.jpg • Team's Flux",
        },
        {
          badge: "SDT",
          path: "Dokumentasi Operasional & Suasana/Sudut-Flux.png",
          caption: "Sudut-Flux.png • Team's Flux",
        },
        {
          badge: "CBJ",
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
      subtitle:
        "Halaman 1 / 4 • Dokumentasi Pop-Up Event Pasar Wangi & agenda kota.",
      photos: [
        { badge: "PW1", path: "Hero & Unit Bajaj/Bajaj event.png" },
        { badge: "PW2", path: "Hero & Unit Bajaj/Bajaj Layout.jpg" },
        {
          badge: "PW3",
          path: "Hero & Unit Bajaj/Foto Unit saat operasional.PNG",
        },
        { badge: "PW4", path: "Hero & Unit Bajaj/Foto Unit.PNG" },
      ],
    },
    {
      subtitle:
        "Halaman 2 / 4 • Dokumentasi Pop-Up Event Warung Kinasih, Tepi Kota Coffee.",
      photos: [
        { badge: "WK1", path: "Hero & Unit Bajaj/Foto unitt.PNG" },
        { badge: "WK2", path: "Hero & Unit Bajaj/Foto unitt (2).PNG" },
        { badge: "TK1", path: "Hero & Unit Bajaj/Unit lagii.PNG" },
        { badge: "TK2", path: "Hero & Unit Bajaj/W.png" },
      ],
    },
    {
      subtitle:
        "Halaman 3 / 4 • Dokumentasi Pop-Up Event Panarama Resort & Pardis Barber Shop.",
      photos: [
        { badge: "PR1", path: "Hero & Unit Bajaj/X.png" },
        { badge: "PR2", path: "Hero & Unit Bajaj/Y.png" },
        { badge: "PB1", path: "Logo & Identitas/Logo dan Bendera Flux.JPG" },
        { badge: "PB2", path: "Logo & Identitas/CUP-FLUX.png" },
      ],
    },
    {
      subtitle:
        "Halaman 4 / 4 • Dokumentasi Pop-Up Event TODEA GARDEN & Gedung Sinode.",
      photos: [
        {
          badge: "TD1",
          path: "Dokumentasi Operasional & Suasana/Foto Produk Cup dengan crew.jpg",
        },
        {
          badge: "TD2",
          path: "Dokumentasi Operasional & Suasana/Foto Crew.JPG",
        },
        {
          badge: "TD3",
          path: "Dokumentasi Operasional & Suasana/Pelanggan.PNG",
        },
        {
          badge: "TD4",
          path: "Dokumentasi Operasional & Suasana/Sudut-Flux.png",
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
          badge: "HW1",
          path: "Hero & Unit Bajaj/Layout Bajaj Event Halloween.jpeg",
          caption: "Layout Bajaj Event Halloween.jpeg • Halloween",
        },
        { badge: "HW2", path: "Dokumentasi Operasional & Suasana/malam.png" },
        {
          badge: "HW3",
          path: "Dokumentasi Operasional & Suasana/Pelanggan (2).PNG",
        },
        {
          badge: "HW4",
          path: "Dokumentasi Operasional & Suasana/Pelanggan (3).PNG",
        },
      ],
    },
    {
      subtitle:
        "Halaman 2 / 4 • Suasana liburan dan hangatnya pertemuan di bar.",
      photos: [
        { badge: "HL1", path: "Dokumentasi Operasional & Suasana/Tim1.png" },
        { badge: "HL2", path: "Dokumentasi Operasional & Suasana/Tim3.png" },
        { badge: "HL3", path: "Dokumentasi Operasional & Suasana/Barista.jpg" },
        {
          badge: "HL4",
          path: "Dokumentasi Operasional & Suasana/Foto Alat dan Bar.PNG",
        },
      ],
    },
    {
      subtitle: "Halaman 3 / 4 • Potongan perayaan dan momen spesial FLUX.",
      photos: [
        { badge: "SP1", path: "Dokumentasi Operasional & Suasana/Tim2.png" },
        { badge: "SP2", path: "Dokumentasi Operasional & Suasana/Tim4.png" },
        { badge: "SP3", path: "Dokumentasi Operasional & Suasana/Tim5.png" },
        {
          badge: "SP4",
          path: "Dokumentasi Operasional & Suasana/Foto Menu.jpg",
        },
      ],
    },
    {
      subtitle: "Halaman 4 / 4 • Arsip perayaan penutup chapter dokumentasi.",
      photos: [
        {
          badge: "ED1",
          path: "Hero & Unit Bajaj/Foto Unit saat operasional.PNG",
        },
        { badge: "ED2", path: "Hero & Unit Bajaj/Foto Unit.PNG" },
        { badge: "ED3", path: "Hero & Unit Bajaj/Foto Crew dan Bajaj.JPG" },
        {
          badge: "ED4",
          path: "Dokumentasi Operasional & Suasana/Sudut-Flux.png",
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
          className={`${cardBg} rounded-2xl border-2 border-fluxBlue px-3 py-2 shadow-brutal-sm flex items-center justify-between gap-2.5`}
        >
          <div className="min-w-0">
            <p className="font-display text-sm sm:text-base font-bold text-fluxBlue leading-snug truncate">
              {menuItem.name}
            </p>
            <p className="text-[11px] font-medium text-fluxBlue/75 leading-tight mt-0.5">
              {menuItem.meta}
            </p>
          </div>

          <span className="shrink-0 bg-fluxYellow text-fluxBlue font-display text-xs sm:text-sm font-bold px-2.5 py-1 rounded-lg border-2 border-fluxBlue">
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
        ? "bg-fluxYellow text-fluxBlue"
        : tone === "blue"
          ? "bg-fluxBlue text-fluxYellow"
          : "bg-fluxRed text-white";

    return (
      <div className="rounded-xl border-2 border-fluxBlue bg-white p-1.5 shadow-brutal-sm shrink-0">
        <div className="h-2 w-full doc-ribbon-checker rounded-sm border border-fluxBlue mb-1" />
        <div className="flex items-center justify-between gap-2">
          <span className="w-6 h-6 rounded-md bg-fluxYellow border border-fluxBlue flex items-center justify-center shrink-0">
            <Coffee className="w-3.5 h-3.5 text-fluxBlue" />
          </span>
          <span
            className={`flex-1 text-center font-display text-[10px] sm:text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border border-fluxBlue ${bannerBg}`}
          >
            {badgeText}
          </span>
          <span className="w-6 h-6 rounded-md bg-fluxYellow border border-fluxBlue flex items-center justify-center shrink-0">
            <Star className="w-3.5 h-3.5 text-fluxRed fill-fluxRed" />
          </span>
        </div>
      </div>
    );
  };

  const renderLeftElementIllustration = () => (
    <div className="h-full min-h-0 flex flex-col justify-between gap-2.5">
      <div className="space-y-2.5 min-h-0 flex-1 flex flex-col">
        {renderRetroHeaderBanner("red", "FLUX STREET BAR • ILLUSTRATION")}

        <div className="rounded-2xl border-2 border-fluxBlue bg-white p-2 shadow-brutal-sm min-h-0 flex-1 flex items-center justify-center">
          <div className="w-full h-full rounded-xl overflow-hidden border border-fluxBlue bg-fluxCream">
            <FluxImage
              src="/image/Ilustrasi Khas FKUX/gabungan-elemen.png"
              alt="Ilustrasi Gabungan Elemen FLUX Coffee"
              fallbackLabel="FLUX ELEMENT"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="bg-white/90 rounded-xl border-2 border-fluxBlue p-2.5 shrink-0">
        <p className="font-display text-xs sm:text-sm font-bold text-fluxBlue leading-snug">
          IN EVERY MOTION FLUX GET A NOTION
        </p>
        <p className="text-[11px] sm:text-xs font-medium text-fluxBlue/80 mt-1 leading-snug line-clamp-2">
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
          <span className="inline-flex items-center gap-1.5 bg-fluxBlue text-fluxYellow font-display text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md">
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
              className="w-full text-left bg-white hover:bg-fluxYellow/60 rounded-2xl border-2 border-fluxBlue p-3 shadow-brutal-sm flex items-center justify-between gap-3 transition-colors cursor-pointer"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className={`font-display text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded border border-fluxBlue shrink-0 ${
                      idx === 0
                        ? "bg-fluxRed text-white"
                        : idx === 1
                          ? "bg-fluxYellow text-fluxBlue"
                          : "bg-fluxBlue text-fluxYellow"
                    }`}
                  >
                    {ch.label}
                  </span>
                  <span className="font-display text-sm sm:text-base font-bold text-fluxBlue truncate">
                    {ch.title}
                  </span>
                </div>
                <p className="text-[11px] font-medium text-fluxBlue/75 mt-1 truncate">
                  {ch.desc}
                </p>
              </div>
              <span className="shrink-0 font-display text-[11px] font-bold text-fluxBlue bg-fluxCream px-2.5 py-1 rounded-lg border border-fluxBlue">
                4 HAL
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-fluxCream rounded-xl border-2 border-fluxBlue p-2.5 shrink-0">
        <p className="font-display text-xs font-bold uppercase text-fluxRed">
          SALATIGA • 15 MEI 2026
        </p>
        <p className="text-[11px] sm:text-xs font-medium text-fluxBlue/80 mt-0.5 leading-snug">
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
            } font-bold text-fluxBlue leading-tight truncate`}
          >
            {page.chapterLabel} {page.chapterTitle}
          </h3>
          <p className="text-[11px] sm:text-xs font-medium text-fluxBlue/80 mt-0.5 truncate">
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
            className="group relative w-full h-full min-h-0 rounded-xl border-2 border-fluxBlue bg-white p-1 shadow-brutal-sm overflow-hidden text-left hover:-translate-y-0.5 transition-transform cursor-pointer"
            aria-label={`Perbesar foto ${photo.caption}`}
          >
            <div className="relative w-full h-full rounded-lg overflow-hidden bg-fluxBlue/10">
              <FluxImage
                src={photo.src}
                alt={photo.caption}
                fallbackLabel={photo.badge}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute top-1.5 left-1.5 bg-fluxYellow text-fluxBlue font-display text-[10px] font-bold px-1.5 py-0.5 rounded border border-fluxBlue leading-none">
                {photo.badge}
              </span>
              <span className="absolute bottom-1.5 right-1.5 bg-fluxCream/95 text-fluxBlue p-1 rounded-md border border-fluxBlue opacity-90 group-hover:opacity-100">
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
    <div className="min-h-screen overflow-x-clip flex flex-col font-sans selection:bg-fluxYellow selection:text-fluxBlue">
      {/* Top Checkered Strip */}
      <div className="h-3 sm:h-5 w-full checkered-red border-b-3 sm:border-b-4 border-fluxBlue" />

      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-fluxCream/95 backdrop-blur border-b-3 sm:border-b-4 border-fluxBlue">
        <div className="max-w-6xl mx-auto px-3.5 sm:px-6 h-15 sm:h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 sm:gap-3 group">
            <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl border-2 sm:border-3 border-fluxBlue bg-[#E5E5E5] overflow-hidden shadow-brutal-sm flex items-center justify-center shrink-0">
              <FluxImage
                src="/image/Logo & Identitas/Logo Flux.png"
                alt="FLUX Coffee Logo"
                fallbackLabel="FLUX"
                className="w-full h-full object-contain scale-110 mix-blend-multiply"
              />
            </div>
            <div>
              <span className="font-display text-lg sm:text-2xl font-bold tracking-wide text-fluxRed block leading-none">
                FLUX
              </span>
              <span className="text-[10px] sm:text-xs font-bold tracking-widest uppercase text-fluxBlue">
                Coffee • Salatiga
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7 font-bold text-sm uppercase tracking-wider">
            <a href="#about" className="hover:text-fluxRed transition-colors">
              About & Story
            </a>
            <a
              href="#menu-drop"
              className="hover:text-fluxRed transition-colors"
            >
              Signature Menu
            </a>
            <a
              href="#dokumentasi"
              className="hover:text-fluxRed transition-colors"
            >
              Dokumentasi
            </a>
            <a href="#spot" className="hover:text-fluxRed transition-colors">
              Kontak & Spot
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-fluxYellow text-fluxBlue px-4 py-2.5 rounded-xl border-3 border-fluxBlue shadow-brutal-sm hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
            >
              <MessageCircle className="w-4 h-4 text-fluxRed" />
              WhatsApp
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl border-2 border-fluxBlue bg-fluxYellow shadow-brutal-sm active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-fluxCream border-b-4 border-fluxBlue px-4 py-4 space-y-2.5 font-bold text-sm uppercase">
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1.5 hover:text-fluxRed"
            >
              About & Story
            </a>
            <a
              href="#menu-drop"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1.5 hover:text-fluxRed"
            >
              Signature Menu
            </a>
            <a
              href="#dokumentasi"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1.5 hover:text-fluxRed"
            >
              Dokumentasi
            </a>
            <a
              href="#spot"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1.5 hover:text-fluxRed"
            >
              Kontak & Spot
            </a>
            <div className="pt-1.5 flex flex-wrap gap-2">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-fluxYellow text-fluxBlue px-3.5 py-2 rounded-xl border-2 border-fluxBlue text-xs"
              >
                <MessageCircle className="w-4 h-4 text-fluxRed" />
                WhatsApp
              </a>
              <a
                href="https://instagram.com/flux.streetcoffee"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-fluxRed text-white px-3.5 py-2 rounded-xl border-2 border-fluxBlue text-xs"
              >
                <InstagramIcon className="w-4 h-4" />
                @flux.streetcoffee
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="bg-paper-texture border-b-3 sm:border-b-4 border-fluxBlue pt-5 pb-6 sm:py-14 px-4 sm:px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-5 sm:gap-10 items-center">
          <div className="order-first lg:order-last lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[260px] sm:max-w-sm bg-fluxRed rounded-2xl sm:rounded-3xl border-3 sm:border-4 border-fluxBlue p-3 sm:p-5 shadow-brutal sm:rotate-1 sm:hover:rotate-0 transition-transform">
              <div className="absolute -top-3 right-2 sm:-top-5 sm:-right-4 bg-fluxYellow text-fluxBlue font-display font-bold text-[10px] sm:text-sm px-3 sm:px-4 py-1 sm:py-2 rounded-full border-2 sm:border-3 border-fluxBlue rotate-6 sm:rotate-12 shadow-brutal-sm z-10">
                EST. 15 MEI 2026
              </div>

              <div className="bg-[#E5E5E5] rounded-xl sm:rounded-2xl border-2 sm:border-3 border-fluxBlue p-3 sm:p-5 flex flex-col items-center text-center">
                <FluxImage
                  src="/image/Logo & Identitas/Logo Flux.png"
                  alt="Logo FLUX Coffee"
                  fallbackLabel="FLUX COFFEE"
                  className="w-26 h-26 sm:w-52 sm:h-52 object-contain"
                />
                <div className="mt-2 bg-fluxCream w-full py-2 px-3 sm:py-2.5 sm:px-4 rounded-lg sm:rounded-xl border-2 border-fluxBlue">
                  <p className="font-display text-sm sm:text-xl font-bold text-fluxRed tracking-wide leading-none">
                    FLUX COFFEE
                  </p>
                  <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-fluxBlue mt-1">
                    In Every Motion Flux Get A Notion
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="order-last lg:order-first lg:col-span-7 space-y-3 sm:space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-fluxYellow px-3 sm:px-4 py-1 sm:py-1.5 rounded-full border-2 border-fluxBlue shadow-brutal-sm font-bold text-[11px] sm:text-sm uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-fluxRed" />
              Bajaj Street Coffee • Salatiga
            </div>

            <h1 className="font-display text-[28px] sm:text-6xl lg:text-7xl font-bold leading-[1.06] text-fluxBlue">
              IN EVERY <span className="text-fluxRed">MOTION</span>
              <br />
              FLUX GET A{" "}
              <span className="bg-fluxYellow px-2.5 sm:px-3 rounded-lg sm:rounded-xl border-2 sm:border-3 border-fluxBlue inline-block -rotate-1">
                NOTION.
              </span>
            </h1>

            <p className="text-xs sm:text-lg font-medium text-fluxBlue/90 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              <strong>FLUX Coffee</strong> lahir pada{" "}
              <strong>15 Mei 2026</strong> mengusung konsep{" "}
              <em>street coffee</em> dengan <strong>bajaj</strong> sebagai bar
              dan kendaraan operasional di Kota Salatiga—menjadi wadah untuk
              bertemu, berkarya, dan berkolaborasi.
            </p>
          </div>
        </div>
      </section>

      {/* Street Chase Animation Banner */}
      <div className="relative w-full bg-fluxYellow border-b-3 sm:border-b-4 border-fluxBlue overflow-hidden pt-2 pb-0 select-none">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between text-[10px] sm:text-xs font-bold uppercase tracking-widest text-fluxBlue/80">
          <span>★ IN EVERY MOTION FLUX GET A NOTION ★</span>
          <span className="hidden sm:inline">
            ★ SALATIGA BAJAJ STREET COFFEE ★
          </span>
        </div>

        <div className="relative h-22 sm:h-32 w-full">
          <div className="animate-street-convoy absolute bottom-2 sm:bottom-2.5 left-full w-max flex items-end gap-6 sm:gap-12 will-change-transform">
            <div className="relative shrink-0 flex items-center">
              <FluxImage
                src="/image/Ilustrasi Khas FKUX/bajaj-flux.png"
                alt="Bajaj FLUX Coffee"
                fallbackLabel="BAJAJ"
                className="h-15 sm:h-24 w-auto object-contain animate-bajaj-rumble drop-shadow-[3px_3px_0px_rgba(18,24,166,0.25)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-5 sm:-right-6 top-1/2 -translate-y-1/2 flex flex-col gap-1 sm:gap-1.5"
              >
                <span className="animate-wind-1 w-5 sm:w-8 h-0.5 sm:h-1 rounded-full bg-fluxBlue inline-block" />
                <span className="animate-wind-2 w-3.5 sm:w-5 h-0.5 sm:h-1 rounded-full bg-fluxRed inline-block ml-1" />
                <span className="animate-wind-3 w-4 sm:w-7 h-0.5 sm:h-1 rounded-full bg-fluxBlue inline-block" />
              </div>
            </div>

            <div className="relative shrink-0 flex items-center">
              <FluxImage
                src="/image/Ilustrasi Khas FKUX/flux-lari.png"
                alt="Maskot FLUX Mengejar Bajaj"
                fallbackLabel="FLUX"
                className="h-12 sm:h-20 w-auto object-contain animate-flux-pursuit drop-shadow-[3px_3px_0px_rgba(18,24,166,0.25)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 sm:-right-5 top-1/2 -translate-y-1/2 flex flex-col gap-1 sm:gap-1.5"
              >
                <span className="animate-wind-2 w-4 sm:w-6 h-0.5 sm:h-1 rounded-full bg-fluxRed inline-block" />
                <span className="animate-wind-1 w-3.5 sm:w-5 h-0.5 sm:h-1 rounded-full bg-fluxBlue inline-block ml-1" />
              </div>
            </div>

            <div className="relative shrink-0 flex items-center">
              <FluxImage
                src="/image/Ilustrasi Khas FKUX/sepeda-kalcer-flux.png"
                alt="Sepeda Kalcer FLUX"
                fallbackLabel="BIKE"
                className="h-15 sm:h-24 w-auto object-contain animate-bike-pursuit"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 sm:-right-5 top-1/2 -translate-y-1/2 flex flex-col gap-1 sm:gap-1.5"
              >
                <span className="animate-wind-3 w-4 sm:w-6 h-0.5 sm:h-1 rounded-full bg-fluxBlue inline-block" />
                <span className="animate-wind-1 w-3.5 sm:w-5 h-0.5 sm:h-1 rounded-full bg-fluxRed inline-block ml-1" />
              </div>
            </div>

            <div className="relative shrink-0 flex items-center">
              <FluxImage
                src="/image/Ilustrasi Khas FKUX/motor-custom-flux.png"
                alt="Motor Custom FLUX"
                fallbackLabel="MOTO"
                className="h-15 sm:h-24 w-auto object-contain animate-moto-pursuit"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-5 sm:-right-6 top-1/2 -translate-y-1/2 flex flex-col gap-1 sm:gap-1.5"
              >
                <span className="animate-wind-1 w-5 sm:w-7 h-0.5 sm:h-1 rounded-full bg-fluxRed inline-block" />
                <span className="animate-wind-2 w-3.5 sm:w-6 h-0.5 sm:h-1 rounded-full bg-fluxBlue inline-block ml-1" />
                <span className="animate-wind-3 w-3.5 sm:w-5 h-0.5 sm:h-1 rounded-full bg-fluxRed inline-block" />
              </div>
            </div>
          </div>

          <div className="absolute bottom-1.5 sm:bottom-2 left-0 right-0 h-0.5 sm:h-1 bg-fluxBlue" />
          <div className="absolute bottom-0 left-0 right-0 h-1.5 sm:h-2 checkered-blue" />
        </div>
      </div>

      {/* Running Marquee */}
      <div className="bg-fluxBlue text-fluxYellow border-b-3 sm:border-b-4 border-fluxBlue py-2 sm:py-3 overflow-hidden font-display text-xs sm:text-lg tracking-wider uppercase">
        <div className="animate-marquee gap-5 sm:gap-8">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="inline-flex items-center gap-4 sm:gap-6">
              <span>IN EVERY MOTION FLUX GET A NOTION</span>
              <span className="text-fluxRed">★</span>
              <span>FLUX COFFEE SALATIGA</span>
              <span className="text-white">★</span>
            </span>
          ))}
        </div>
      </div>

      {/* About & Story Section */}
      <section
        id="about"
        className="bg-paper-texture min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-5rem)] flex items-center py-6 pb-14 sm:py-6 px-4 sm:px-6 border-b-3 sm:border-b-4 border-fluxBlue scroll-mt-16 sm:scroll-mt-20"
      >
        <div className="w-full max-w-6xl mx-auto space-y-3.5 sm:space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4">
              <div className="self-start sm:self-auto shrink-0 bg-fluxBlue text-fluxYellow font-display font-bold text-xs sm:text-sm uppercase tracking-widest px-3.5 sm:px-4 py-2 rounded-2xl border-3 border-fluxBlue shadow-brutal-sm leading-tight">
                <span className="flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-fluxRed shrink-0" />
                  01 // ABOUT
                </span>
                <span className="block pl-5">& STORY</span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold text-fluxBlue leading-[1.08]">
                MENGALIR SEBAGAI{" "}
                <span className="relative inline-block">
                  <span className="text-fluxBlue">BAJAJ</span>
                  <span
                    aria-hidden="true"
                    className="block h-1 bg-fluxRed rounded-full mt-0.5"
                  />
                </span>{" "}
                <span className="relative inline-block">
                  <span className="text-fluxBlue">SALATIGA.</span>
                  <span
                    aria-hidden="true"
                    className="block h-1 bg-fluxYellow rounded-full mt-0.5"
                  />
                </span>
              </h2>
            </div>

            <div className="flex flex-col items-start lg:items-end shrink-0">
              <div className="inline-flex items-center gap-2 bg-fluxCream px-3.5 py-1.5 rounded-full border-2 sm:border-3 border-fluxBlue shadow-brutal-sm text-[11px] sm:text-xs font-bold text-fluxBlue">
                <span className="w-2 h-2 rounded-full bg-fluxRed inline-block" />
                Est. 15 Mei 2026 • Salatiga • 16.00 – 00.00
              </div>
            </div>
          </div>

          <div className="relative pt-2.5">
            <span className="absolute top-0 left-4 sm:left-6 z-10 inline-block bg-fluxRed text-white font-display font-bold text-[10px] sm:text-xs uppercase tracking-widest px-3 py-0.5 rounded-full border-2 border-fluxBlue shadow-brutal-sm">
              FILOSOFI & PERGERAKAN
            </span>

            <div className="bg-fluxCream rounded-2xl sm:rounded-3xl border-3 sm:border-4 border-fluxBlue px-4 pt-5 pb-3.5 sm:px-6 sm:pt-6 sm:pb-4 shadow-brutal relative overflow-hidden">
              <div className="max-w-3xl mx-auto text-center">
                <h3 className="font-display text-sm sm:text-xl lg:text-[22px] font-bold text-fluxBlue leading-snug uppercase tracking-wide">
                  <Sparkles
                    aria-hidden="true"
                    className="inline-block w-4 h-4 sm:w-5 sm:h-5 text-fluxRed mr-1.5 -mt-0.5 align-middle"
                  />
                  FLUX BERARTI MENGALIR—ENERGI UNTUK BERADAPTASI DI SETIAP
                  PERUBAHAN.
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-fluxBlue/85 mt-1 leading-snug">
                  Di setiap pergerakan, FLUX hadir memberi jeda bahwa setiap
                  persoalan akan bermuara pada penyelesaian bukan penyesalan.
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-12 gap-4 sm:gap-6 items-stretch">
            <div className="md:col-span-6 bg-white rounded-2xl sm:rounded-3xl border-3 sm:border-4 border-fluxBlue p-4 sm:p-5 shadow-brutal flex flex-col justify-between relative overflow-hidden">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="inline-block bg-fluxRed text-white font-display font-bold text-[10px] sm:text-xs uppercase tracking-widest px-3 py-0.5 rounded-full border-2 border-fluxBlue">
                    Profil & Sejarah
                  </span>
                  <span className="bg-fluxBlue text-white font-display text-[10px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full border-2 border-fluxBlue">
                    15 MEI 2026
                  </span>
                </div>

                <h3 className="font-display text-lg sm:text-2xl font-bold text-fluxBlue mb-2 leading-tight">
                  Street Coffee Bajaj di Kota Salatiga
                </h3>

                <p className="text-xs sm:text-sm text-fluxBlue/90 leading-relaxed font-medium">
                  <strong>FLUX Coffee</strong> lahir pada{" "}
                  <strong>15 Mei 2026</strong> sebagai pembeda di tengah
                  perkembangan industri coffee shop yang masif, mengusung konsep{" "}
                  <em>street coffee</em> menggunakan <strong>bajaj</strong>{" "}
                  sebagai bar dan kendaraan operasional di Kota Salatiga—memberi
                  wadah untuk bertemu, berkarya, dan berkolaborasi.
                </p>
              </div>

              <div className="mt-3.5 pt-3 border-t-2 border-dashed border-fluxBlue/30 flex items-end justify-between gap-3">
                <div className="flex flex-wrap gap-1.5 pb-0.5">
                  <span className="text-[11px] font-bold bg-fluxCream text-fluxBlue px-2.5 py-1 rounded-full border-2 border-fluxBlue shadow-brutal-sm">
                    Gen Z & Millennials
                  </span>
                  <span className="text-[11px] font-bold bg-fluxYellow text-fluxBlue px-2.5 py-1 rounded-full border-2 border-fluxBlue shadow-brutal-sm">
                    Profesional & Kreator
                  </span>
                </div>
                <FluxImage
                  src="/image/Ilustrasi Khas FKUX/stand-banner-flux.png"
                  alt="Stand Banner FLUX Coffee"
                  fallbackLabel="STAND"
                  className="h-11 sm:h-14 w-auto object-contain shrink-0"
                />
              </div>
            </div>

            <div className="md:col-span-6 bg-fluxYellow rounded-2xl sm:rounded-3xl border-3 sm:border-4 border-fluxBlue p-4 sm:p-5 shadow-brutal flex flex-col justify-between relative overflow-hidden">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="inline-block bg-fluxBlue text-fluxYellow font-display font-bold text-[10px] sm:text-xs uppercase tracking-widest px-3 py-0.5 rounded-full border-2 border-fluxBlue">
                    Karakter Brand
                  </span>
                  <span className="bg-fluxCream text-fluxBlue font-display text-[10px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full border-2 border-fluxBlue">
                    #KARAKTER
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="font-display text-lg sm:text-2xl font-bold text-fluxBlue leading-tight">
                    Produk & Pelayanan Utama
                  </h3>
                  <Sparkles
                    aria-hidden="true"
                    className="w-4 h-4 text-fluxBlue/70 shrink-0"
                  />
                </div>

                <div className="space-y-2 text-xs sm:text-sm text-fluxBlue font-medium leading-snug">
                  <p className="bg-fluxCream p-2.5 sm:p-3 rounded-xl sm:rounded-2xl border-2 border-fluxBlue shadow-brutal-sm font-semibold italic">
                    “Pelayanan dan produk menjadi prioritas kami; apa yang
                    ditanam dengan baik akan dituai dengan hal baik juga.”
                  </p>
                  <p>
                    Kami menjaga keseimbangan antara kualitas racikan produk dan
                    pelayanan agar setiap kunjungan ke FLUX terasa hangat dan
                    berkesan.
                  </p>
                </div>
              </div>

              <div className="mt-3.5 pt-3 border-t-2 border-dashed border-fluxBlue/35 flex items-end justify-between gap-3">
                <span className="font-display text-[10px] sm:text-xs font-bold uppercase tracking-wider text-fluxRed bg-fluxCream px-3 py-1 rounded-full border-2 border-fluxBlue shadow-brutal-sm">
                  In Every Motion Flux Get A Notion
                </span>
                <FluxImage
                  src="/image/Ilustrasi Khas FKUX/bajaj-flux.png"
                  alt="Bajaj FLUX Coffee"
                  fallbackLabel="BAJAJ"
                  className="h-11 sm:h-14 w-auto object-contain shrink-0"
                />
              </div>
            </div>
          </div>

          <div className="pt-0.5 flex justify-center">
            <button
              type="button"
              onClick={openDocBookCover}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-fluxYellow text-fluxBlue font-display text-xs sm:text-base font-bold px-6 py-2.5 sm:py-3 rounded-2xl border-3 sm:border-4 border-fluxBlue shadow-brutal hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none active:scale-98 transition-all cursor-pointer"
            >
              <Images className="w-4 h-4 sm:w-5 sm:h-5 text-fluxRed" />
              Arsip Cerita FLUX
            </button>
          </div>
        </div>
      </section>

      {/* Menu Showcase Section */}
      <section
        id="menu"
        className="bg-fluxRed py-7 pb-14 sm:py-10 px-4 sm:px-6 border-b-3 sm:border-b-4 border-fluxBlue"
      >
        <div
          id="menu-drop"
          className="w-full max-w-5xl mx-auto scroll-mt-16 sm:scroll-mt-22"
        >
          <div className="text-center max-w-2xl mx-auto mb-4 sm:mb-6">
            <span className="inline-block bg-fluxYellow text-fluxBlue font-display font-bold text-[10px] sm:text-xs px-4 py-1 rounded-full border-2 border-fluxBlue shadow-brutal-sm uppercase">
              New Menu Drop In FLUX
            </span>

            <h2 className="font-display text-xl sm:text-3xl font-bold text-fluxCream tracking-wide uppercase mt-2 leading-tight">
              TIGA VARIAN BARU UNTUK TEMANI GERAKMU
            </h2>

            <p className="text-[11px] sm:text-sm font-medium text-fluxCream/90 mt-1 leading-snug">
              Perpaduan segar & creamy edisi terbaru dari FLUX, dari sensasi
              jasuke sampai perpaduan jeruk dan kopi di sela aktivitas.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-6">
            {MENU_ITEMS.map((item) => (
              <div
                key={item.id}
                className="bg-fluxCream rounded-2xl border-3 sm:border-4 border-fluxBlue p-3 sm:p-4 shadow-brutal flex flex-col justify-between hover:-translate-y-0.5 transition-transform"
              >
                <div>
                  <div
                    onClick={() => setSelectedPoster(item)}
                    className="group relative aspect-square sm:aspect-[4/5] max-h-[235px] sm:max-h-none mx-auto w-full rounded-xl border-2 sm:border-3 border-fluxBlue overflow-hidden mb-2 sm:mb-3 cursor-pointer bg-fluxBlue"
                  >
                    <FluxImage
                      src={item.image}
                      alt={item.name}
                      fallbackLabel={item.name}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedPoster(item);
                      }}
                      aria-label={`Perbesar poster ${item.name}`}
                      className="absolute bottom-2 right-2 bg-fluxCream/95 text-fluxBlue p-1.5 sm:p-2 rounded-lg border-2 border-fluxBlue shadow-brutal-sm active:scale-95 transition-transform cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-fluxRed leading-tight">
                    {item.name}
                  </h3>
                  <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-fluxBlue mt-0.5 mb-1">
                    {item.tagline}
                  </p>
                  <p className="text-xs leading-snug text-fluxBlue/85 line-clamp-2 mb-2">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2 border-t-2 border-dashed border-fluxBlue/30 flex flex-wrap gap-1.5">
                  {item.ingredients.map((ing, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-bold bg-white px-2 py-0.5 rounded-md border border-fluxBlue text-fluxBlue"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 sm:mt-6 flex justify-center">
            <button
              type="button"
              onClick={openBookCover}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-fluxYellow text-fluxBlue font-display text-xs sm:text-base font-bold px-6 py-2.5 sm:py-3 rounded-xl border-3 border-fluxBlue shadow-brutal-sm hover:translate-x-[1.5px] hover:translate-y-[1.5px] hover:shadow-none active:scale-98 transition-all cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-fluxRed" />
              Lihat Menu Lengkap
            </button>
          </div>
        </div>
      </section>

      {/* Dokumentasi Highlight Section */}
      <section
        id="dokumentasi"
        className="bg-paper-texture py-7 pb-14 sm:py-10 px-4 sm:px-6 border-b-3 sm:border-b-4 border-fluxBlue scroll-mt-16 sm:scroll-mt-20"
      >
        <div className="w-full max-w-6xl mx-auto space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="inline-block bg-fluxBlue text-fluxYellow font-display font-bold text-[10px] sm:text-xs uppercase tracking-widest px-3.5 py-1 rounded-full border-2 border-fluxBlue mb-1.5">
                03 // FOTO & DOKUMENTASI FLUX
              </span>
              <h2 className="font-display text-xl sm:text-3xl font-bold text-fluxBlue leading-tight">
                UNIT BAJAJ, BARISTA & SUASANA
              </h2>
            </div>

            <button
              type="button"
              onClick={openDocBookCover}
              className="w-full sm:w-auto justify-center sm:justify-start inline-flex items-center gap-2 bg-fluxYellow text-fluxBlue font-display text-xs sm:text-sm font-bold px-4 py-2 rounded-xl border-2 border-fluxBlue shadow-brutal-sm hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all cursor-pointer"
            >
              <Images className="w-4 h-4 text-fluxRed" />
              Buku Dokumentasi
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {DOKUMENTASI_ITEMS.map((doc) => (
              <div
                key={doc.id}
                onClick={openDocBookCover}
                className="group bg-white rounded-2xl border-3 border-fluxBlue p-2.5 sm:p-3 shadow-brutal flex flex-col justify-between hover:-translate-y-0.5 transition-transform cursor-pointer"
              >
                <div>
                  <div className="aspect-[4/3] sm:aspect-[16/10] w-full rounded-xl border-2 border-fluxBlue overflow-hidden mb-2 bg-fluxBlue">
                    <FluxImage
                      src={doc.image}
                      alt={doc.title}
                      fallbackLabel={doc.tag}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <span className="inline-block bg-fluxYellow text-fluxBlue font-display font-bold text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-md border border-fluxBlue mb-1">
                    {doc.tag}
                  </span>

                  <h3 className="font-display text-xs sm:text-sm font-bold text-fluxBlue leading-tight">
                    {doc.title}
                  </h3>
                  <p className="text-[10px] sm:text-[11px] text-fluxBlue/80 leading-snug line-clamp-2 mt-0.5">
                    {doc.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Street Bar, Bisnis Info & Kontak Section */}
      <section
        id="spot"
        className="bg-fluxBlue text-white py-9 pb-14 sm:py-20 px-4 sm:px-6"
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 sm:gap-10 items-center">
          <div className="space-y-3.5 sm:space-y-5">
            <span className="inline-block bg-fluxYellow text-fluxBlue font-bold text-[11px] sm:text-xs uppercase tracking-widest px-3 py-1 rounded-lg">
              Informasi Bisnis & Street Bar
            </span>
            <h2 className="font-display text-2xl sm:text-5xl font-bold leading-tight">
              MAMPIR & BERKOLABORASI DI SALATIGA.
            </h2>
            <p className="text-xs sm:text-base text-white/85 leading-relaxed">
              Singgah ke street bar bajaj FLUX Coffee atau hubungi kami untuk
              informasi brand, kegiatan, dan kerja sama.
            </p>

            <div className="space-y-2.5 sm:space-y-3 pt-1">
              <div className="flex items-start gap-3 bg-white/10 p-3.5 sm:p-4 rounded-2xl border-2 border-white/20">
                <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-fluxYellow shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-sm sm:text-base text-fluxYellow">
                    Lokasi Lengkap Outlet
                  </p>
                  <p className="text-xs sm:text-sm text-white/90">
                    Jalan Yos Sudarso, Cungkup, Salatiga, Jawa Tengah (Google
                    Maps: Belum Tersedia)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white/10 p-3.5 sm:p-4 rounded-2xl border-2 border-white/20">
                <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-fluxYellow shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-sm sm:text-base text-fluxYellow">
                    Jam Operasional
                  </p>
                  <p className="text-xs sm:text-sm text-white/90">
                    16.00 – 00.00
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-fluxCream text-fluxBlue rounded-2xl sm:rounded-3xl border-3 sm:border-4 border-fluxYellow p-4 sm:p-8 shadow-[6px_6px_0px_0px_#E11D2E] sm:shadow-[8px_8px_0px_0px_#E11D2E]">
            <div className="flex items-center gap-3 mb-3.5 sm:mb-4">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-fluxRed text-white flex items-center justify-center border-2 border-fluxBlue shrink-0">
                <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-base sm:text-xl font-bold truncate">
                  KONTAK & KERJA SAMA
                </p>
                <p className="text-[11px] sm:text-xs font-bold uppercase text-fluxBlue/70 truncate">
                  62 857-2527-2734 • Fluxofjoe@gmail.com
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm font-medium leading-relaxed mb-4 sm:mb-6">
              Untuk informasi kerja sama, kolaborasi, atau pertanyaan seputar
              FLUX Coffee, hubungi WhatsApp Bisnis atau email kami langsung.
            </p>

            <div className="space-y-3">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  "Halo FLUX Coffee, saya ingin bertanya seputar informasi / kerja sama.",
                )}`}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-fluxRed text-white font-display text-xs sm:text-lg py-3 sm:py-3.5 rounded-xl sm:rounded-2xl border-2 sm:border-3 border-fluxBlue shadow-brutal hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
              >
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                WhatsApp: 62 857-2527-2734
                <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="inline-flex items-center justify-center gap-1.5 bg-white text-fluxBlue font-display text-xs sm:text-sm font-bold py-2.5 px-3 rounded-xl border-2 border-fluxBlue shadow-brutal-sm hover:bg-fluxYellow transition-colors truncate"
                >
                  <Mail className="w-4 h-4 text-fluxRed shrink-0" />
                  <span className="truncate">{EMAIL_ADDRESS}</span>
                </a>

                <a
                  href="https://instagram.com/flux.streetcoffee"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 bg-fluxYellow text-fluxBlue font-display text-xs sm:text-sm font-bold py-2.5 px-3 rounded-xl border-2 border-fluxBlue shadow-brutal-sm hover:bg-white transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 text-fluxRed shrink-0" />
                  Flux.streetcoffee
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-fluxCream text-fluxBlue py-5 pb-14 sm:py-8 px-4 sm:px-6 border-t-3 sm:border-t-4 border-fluxBlue">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 text-xs sm:text-sm font-bold text-center sm:text-left">
          <p>© {new Date().getFullYear()} FLUX Coffee. All rights reserved.</p>
          <p className="font-display text-fluxRed tracking-wide">
            IN EVERY MOTION FLUX GET A NOTION.
          </p>
        </div>
      </footer>

      {/* Bottom Checkered Strip */}
      <div className="h-3 sm:h-5 w-full checkered-blue border-t-3 sm:border-t-4 border-fluxBlue" />

      {/* Lightbox Modal untuk Foto Signature Menu */}
      {selectedPoster && (
        <div
          onClick={() => setSelectedPoster(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-[2px] flex flex-col items-center justify-center p-4 sm:p-6 gap-3"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-sm sm:max-w-md w-full bg-fluxCream rounded-3xl border-4 border-fluxYellow p-2.5 sm:p-3 shadow-[8px_8px_0px_0px_#1218A6]"
          >
            <button
              type="button"
              onClick={() => setSelectedPoster(null)}
              className="absolute -top-3.5 -right-3.5 z-20 bg-fluxRed text-white p-2 rounded-full border-3 border-fluxBlue shadow-brutal-sm active:scale-95 transition-transform cursor-pointer"
              aria-label="Tutup pratinjau menu"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <FluxImage
              src={selectedPoster.image}
              alt={selectedPoster.name}
              fallbackLabel={selectedPoster.name}
              className="w-full max-h-[76vh] object-contain rounded-2xl border-2 border-fluxBlue bg-fluxCream"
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
                  className={`px-3.5 py-1.5 rounded-xl font-display text-xs sm:text-sm font-bold border-2 border-fluxBlue transition-all cursor-pointer ${
                    isActive
                      ? "bg-fluxYellow text-fluxBlue shadow-brutal-sm -translate-y-0.5"
                      : "bg-fluxCream text-fluxBlue/80 hover:bg-white"
                  }`}
                >
                  {menu.name}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Modal Buku Lengkap */}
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
              className="absolute -top-3.5 -right-2 sm:-right-3.5 z-40 bg-fluxRed text-white p-2 rounded-full border-3 border-fluxBlue shadow-brutal-sm active:scale-95 transition-transform cursor-pointer"
              aria-label="Tutup buku menu lengkap"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {bookStage === "frontCover" && (
              <div
                className={`${
                  isCoverSwinging ? "animate-hardcover-swing-open" : ""
                } book-page-stack relative w-full min-h-[540px] md:h-[620px] lg:h-[640px] mx-auto rounded-r-3xl rounded-l-xl border-4 border-fluxBlue bg-fluxRed overflow-hidden flex`}
              >
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 left-0 w-6 sm:w-8 bg-fluxBlue border-r-3 border-fluxBlue flex flex-col justify-between py-6 items-center z-10"
                >
                  <span className="w-2 h-2 rounded-full bg-fluxYellow" />
                  <span className="w-1 h-24 rounded-full bg-fluxCream/30" />
                  <span className="w-2 h-2 rounded-full bg-fluxYellow" />
                </div>

                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute top-0 right-7 w-5 h-14 bg-fluxYellow border-x-2 border-b-2 border-fluxBlue z-10"
                />

                <div className="flex-1 pl-9 sm:pl-12 pr-5 sm:pr-7 py-6 sm:py-8 flex flex-col items-center justify-center text-center bg-fluxRed">
                  <span className="inline-block bg-fluxYellow text-fluxBlue font-display text-[11px] sm:text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full border-2 border-fluxBlue shadow-brutal-sm mb-5">
                    FLUX COFFEE • SALATIGA
                  </span>

                  <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl border-3 border-fluxBlue bg-[#E5E5E5] p-3 shadow-brutal-sm flex items-center justify-center mb-5">
                    <FluxImage
                      src="/image/Logo & Identitas/Logo Flux.png"
                      alt="Cover Buku FLUX Coffee"
                      fallbackLabel="FLUX"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <h3 className="font-display text-2xl sm:text-4xl font-bold text-fluxYellow leading-none tracking-wide">
                    FLUX MENU BOOK
                  </h3>
                  <p className="text-xs sm:text-sm font-bold text-fluxCream mt-3 max-w-[270px] leading-relaxed">
                    Daftar menu lengkap FLUX Coffee: Coffee, Non Coffee,
                    Refreshment, Tea Based & Klasik Espresso.
                  </p>

                  <button
                    type="button"
                    onClick={handleOpenBookFromCover}
                    disabled={isCoverSwinging}
                    className="mt-7 inline-flex items-center justify-center gap-2 bg-fluxYellow text-fluxBlue font-display text-sm sm:text-lg font-bold px-6 sm:px-8 py-3 sm:py-3.5 rounded-2xl border-3 border-fluxBlue shadow-brutal hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none active:scale-98 transition-all cursor-pointer disabled:opacity-80"
                  >
                    <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-fluxRed" />
                    Lihat Menu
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
                      } absolute inset-0 rounded-2xl border-4 border-fluxBlue ${
                        flippingSheet.sheet.surfaceTone === "white"
                          ? "bg-white"
                          : "bg-fluxCream"
                      } p-4 flex flex-col justify-between gap-3.5 z-30 pointer-events-none`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-block bg-fluxBlue text-fluxYellow font-display text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md">
                            {flippingSheet.sheet.tabTitle}
                          </span>
                          <span className="font-display text-xs font-bold text-fluxRed bg-fluxYellow px-2.5 py-1 rounded-lg border-2 border-fluxBlue">
                            {mobileSheetIndex + 1} / {MOBILE_MENU_SHEETS.length}
                          </span>
                        </div>

                        <div>
                          <h3 className="font-display text-lg font-bold text-fluxBlue leading-tight">
                            {flippingSheet.sheet.heading}
                          </h3>
                          <p className="text-xs font-medium text-fluxBlue/80 mt-0.5">
                            {flippingSheet.sheet.subtitle}
                          </p>
                        </div>

                        {renderMenuItemCards(
                          flippingSheet.sheet.items,
                          flippingSheet.sheet.surfaceTone === "white"
                            ? "bg-fluxCream"
                            : "bg-white",
                        )}
                      </div>

                      <div className="pt-2.5 border-t-2 border-dashed border-fluxBlue/25 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 bg-fluxYellow text-fluxBlue font-display text-xs font-bold px-3 py-1.5 rounded-xl border-2 border-fluxBlue">
                          <ChevronLeft className="w-4 h-4" />
                          Prev
                        </span>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-fluxBlue/65">
                          {mobileSheetIndex + 1} / {MOBILE_MENU_SHEETS.length}
                        </span>
                        <span className="inline-flex items-center gap-1 bg-fluxYellow text-fluxBlue font-display text-xs font-bold px-3 py-1.5 rounded-xl border-2 border-fluxBlue">
                          {isMobileAtLastSheet ? "Back Cover" : "Next"}
                          <ChevronRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  )}

                  <div
                    key={currentMobileSheet.key}
                    className={`animate-spread-reveal-in relative min-h-[540px] rounded-2xl border-4 border-fluxBlue ${
                      currentMobileSheet.surfaceTone === "white"
                        ? "bg-white"
                        : "bg-fluxCream"
                    } shadow-[8px_8px_0px_0px_#1218A6] p-4 flex flex-col justify-between gap-3.5`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-block bg-fluxBlue text-fluxYellow font-display text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md">
                          {currentMobileSheet.tabTitle}
                        </span>

                        <span className="font-display text-xs font-bold text-fluxRed bg-fluxYellow px-2.5 py-1 rounded-lg border-2 border-fluxBlue">
                          {mobileSheetIndex + 1} / {MOBILE_MENU_SHEETS.length}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-lg font-bold text-fluxBlue leading-tight">
                          {currentMobileSheet.heading}
                        </h3>
                        <p className="text-xs font-medium text-fluxBlue/80 mt-0.5">
                          {currentMobileSheet.subtitle}
                        </p>
                      </div>

                      {renderMenuItemCards(
                        currentMobileSheet.items,
                        currentMobileSheet.surfaceTone === "white"
                          ? "bg-fluxCream"
                          : "bg-white",
                      )}
                    </div>

                    <div className="pt-2.5 border-t-2 border-dashed border-fluxBlue/25 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={handlePrevPage}
                        disabled={Boolean(flippingSheet)}
                        className="inline-flex items-center gap-1 bg-fluxYellow text-fluxBlue font-display text-xs font-bold px-3 py-2 rounded-xl border-2 border-fluxBlue shadow-brutal-sm active:scale-95 transition-all cursor-pointer disabled:opacity-60"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        Prev
                      </button>

                      <span className="text-[11px] font-bold uppercase tracking-wider text-fluxBlue/65">
                        {mobileSheetIndex + 1} / {MOBILE_MENU_SHEETS.length}
                      </span>

                      <button
                        type="button"
                        onClick={handleNextPage}
                        disabled={Boolean(flippingSheet)}
                        className="inline-flex items-center gap-1 bg-fluxYellow text-fluxBlue font-display text-xs font-bold px-3 py-2 rounded-xl border-2 border-fluxBlue shadow-brutal-sm active:scale-95 transition-all cursor-pointer disabled:opacity-60"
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
                        className="animate-sheet-swing-left absolute top-0 bottom-0 right-0 w-1/2 rounded-r-3xl border-4 border-l-2 border-fluxBlue bg-white p-6 flex flex-col justify-between gap-4 z-30 pointer-events-none"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-block bg-fluxRed text-white font-display text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg border-2 border-fluxBlue">
                              {flippingSheet.page.right.badge}
                            </span>
                            <span className="font-display text-xs font-bold text-fluxBlue/70">
                              HAL. {flippingSheet.page.pageNumber}
                            </span>
                          </div>

                          <div className="min-h-[52px]">
                            <h3 className="font-display text-xl font-bold text-fluxBlue leading-tight">
                              {flippingSheet.page.right.heading}
                            </h3>
                            <p className="text-xs font-medium text-fluxBlue/80 mt-0.5">
                              {flippingSheet.page.right.subtitle}
                            </p>
                          </div>

                          {flippingSheet.page.right.items.length > 0 ? (
                            renderMenuItemCards(
                              flippingSheet.page.right.items,
                              "bg-fluxCream",
                            )
                          ) : (
                            <div className="rounded-2xl border-2 border-dashed border-fluxBlue/35 bg-fluxCream/70 p-4 text-xs font-medium text-fluxBlue/80 leading-relaxed">
                              {flippingSheet.page.right.emptyNote}
                            </div>
                          )}
                        </div>

                        <div className="pt-3 border-t-2 border-dashed border-fluxBlue/25 flex items-center justify-between gap-2 text-xs font-bold text-fluxBlue/80">
                          <span className="truncate">
                            {flippingSheet.page.footerNote}
                          </span>
                          <span className="font-display text-fluxRed">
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
                        className="animate-sheet-swing-right absolute top-0 bottom-0 left-0 w-1/2 rounded-l-3xl border-4 border-r-2 border-fluxBlue bg-fluxCream p-6 flex flex-col justify-between gap-4 z-30 pointer-events-none"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-block bg-fluxBlue text-fluxYellow font-display text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg border-2 border-fluxBlue">
                              {flippingSheet.page.left.badge}
                            </span>
                            <span className="font-display text-xs font-bold text-fluxRed bg-fluxYellow px-2.5 py-1 rounded-lg border-2 border-fluxBlue">
                              HAL. {flippingSheet.page.pageNumber}
                            </span>
                          </div>

                          <div className="min-h-[52px]">
                            <h3 className="font-display text-xl font-bold text-fluxBlue leading-tight">
                              {flippingSheet.page.left.heading}
                            </h3>
                            <p className="text-xs font-medium text-fluxBlue/80 mt-0.5">
                              {flippingSheet.page.left.subtitle}
                            </p>
                          </div>

                          {renderMenuItemCards(
                            flippingSheet.page.left.items,
                            "bg-white",
                          )}
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-3 border-t-2 border-dashed border-fluxBlue/25 text-[11px] font-bold uppercase tracking-wider text-fluxBlue/65">
                          <span>FLUX COFFEE</span>
                          <span>HAL. {flippingSheet.page.pageNumber}</span>
                        </div>
                      </div>
                    )}

                  <div
                    key={currentBookPage.id}
                    className="animate-spread-reveal-in relative h-[620px] lg:h-[640px] rounded-3xl border-4 border-fluxBlue bg-fluxCream shadow-[10px_10px_0px_0px_#1218A6] grid grid-cols-2 items-stretch overflow-hidden"
                  >
                    <div
                      aria-hidden="true"
                      className="block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-5 book-center-gutter z-20 pointer-events-none"
                    />

                    {/* Halaman Kiri */}
                    <div className="h-full bg-fluxCream p-6 rounded-l-2xl border-r-2 border-fluxBlue flex flex-col justify-between gap-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-block bg-fluxBlue text-fluxYellow font-display text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg border-2 border-fluxBlue">
                            {currentBookPage.left.badge}
                          </span>

                          <span className="font-display text-xs font-bold text-fluxRed bg-fluxYellow px-2.5 py-1 rounded-lg border-2 border-fluxBlue">
                            HAL. {currentBookPage.pageNumber}
                          </span>
                        </div>

                        <div className="min-h-[52px]">
                          <h3 className="font-display text-xl font-bold text-fluxBlue leading-tight">
                            {currentBookPage.left.heading}
                          </h3>
                          <p className="text-xs font-medium text-fluxBlue/80 mt-0.5">
                            {currentBookPage.left.subtitle}
                          </p>
                        </div>

                        {renderMenuItemCards(
                          currentBookPage.left.items,
                          "bg-white",
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-3 border-t-2 border-dashed border-fluxBlue/25">
                        <button
                          type="button"
                          onClick={handlePrevPage}
                          disabled={Boolean(flippingSheet)}
                          className="inline-flex items-center gap-1 bg-fluxYellow text-fluxBlue font-display text-sm font-bold px-3.5 py-2 rounded-xl border-2 border-fluxBlue shadow-brutal-sm hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all cursor-pointer disabled:opacity-60"
                        >
                          <ChevronLeft className="w-4 h-4" />
                          Prev
                        </button>

                        <span className="text-[11px] font-bold uppercase tracking-wider text-fluxBlue/65">
                          {activePageIndex + 1} / {MENU_BOOK_PAGES.length}
                        </span>
                      </div>
                    </div>

                    {/* Halaman Kanan */}
                    <div className="h-full bg-white p-6 rounded-r-2xl border-l-2 border-fluxBlue flex flex-col justify-between gap-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-block bg-fluxRed text-white font-display text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg border-2 border-fluxBlue">
                            {currentBookPage.right.badge}
                          </span>
                          <span className="font-display text-xs font-bold text-fluxBlue/70">
                            HAL. {currentBookPage.pageNumber}
                          </span>
                        </div>

                        <div className="min-h-[52px]">
                          <h3 className="font-display text-xl font-bold text-fluxBlue leading-tight">
                            {currentBookPage.right.heading}
                          </h3>
                          <p className="text-xs font-medium text-fluxBlue/80 mt-0.5">
                            {currentBookPage.right.subtitle}
                          </p>
                        </div>

                        {currentBookPage.right.items.length > 0 ? (
                          renderMenuItemCards(
                            currentBookPage.right.items,
                            "bg-fluxCream",
                          )
                        ) : (
                          <div className="rounded-2xl border-2 border-dashed border-fluxBlue/35 bg-fluxCream/70 p-4 text-xs font-medium text-fluxBlue/80 leading-relaxed">
                            {currentBookPage.right.emptyNote}
                          </div>
                        )}
                      </div>

                      <div className="pt-3 border-t-2 border-dashed border-fluxBlue/25 flex items-center justify-between gap-2 text-xs font-bold text-fluxBlue/80">
                        <span className="truncate">
                          {currentBookPage.footerNote}
                        </span>

                        <button
                          type="button"
                          onClick={handleNextPage}
                          disabled={Boolean(flippingSheet)}
                          className="inline-flex items-center gap-1 bg-fluxYellow text-fluxBlue font-display text-sm font-bold px-3.5 py-2 rounded-xl border-2 border-fluxBlue shadow-brutal-sm hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all cursor-pointer shrink-0 disabled:opacity-60"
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
              <div className="animate-spread-reveal-in book-back-stack relative w-full min-h-[540px] md:h-[620px] lg:h-[640px] mx-auto rounded-l-3xl rounded-r-xl border-4 border-fluxBlue bg-fluxBlue overflow-hidden flex">
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 right-0 w-6 sm:w-8 bg-fluxRed border-l-3 border-fluxBlue flex flex-col justify-between py-6 items-center z-10"
                >
                  <span className="w-2 h-2 rounded-full bg-fluxYellow" />
                  <span className="w-1 h-24 rounded-full bg-fluxCream/35" />
                  <span className="w-2 h-2 rounded-full bg-fluxYellow" />
                </div>

                <div className="flex-1 pr-9 sm:pr-12 pl-5 sm:pl-7 py-6 sm:py-8 flex flex-col items-center justify-center text-center bg-fluxBlue text-white">
                  <span className="inline-block bg-fluxYellow text-fluxBlue font-display text-[11px] sm:text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full border-2 border-fluxBlue shadow-brutal-sm mb-5">
                    END OF MENU BOOK
                  </span>

                  <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl border-3 border-fluxYellow bg-[#E5E5E5] p-3 shadow-brutal-sm flex items-center justify-center mb-5">
                    <FluxImage
                      src="/image/Logo & Identitas/Logo Flux.png"
                      alt="Back Cover FLUX Coffee"
                      fallbackLabel="FLUX"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-fluxYellow leading-tight">
                    IN EVERY MOTION FLUX GET A NOTION.
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-fluxCream/90 mt-2.5 max-w-[270px] leading-relaxed">
                    Jalan Yos Sudarso, Cungkup, Salatiga • Buka 16.00 – 00.00
                  </p>

                  <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleBackToLastPageFromBackCover}
                      className="inline-flex items-center gap-1.5 bg-fluxYellow text-fluxBlue font-display text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl border-2 border-fluxBlue shadow-brutal-sm hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Kembali ke Menu
                    </button>

                    <button
                      type="button"
                      onClick={handleBackToCover}
                      className="inline-flex items-center gap-1.5 bg-fluxCream text-fluxBlue font-display text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl border-2 border-fluxBlue shadow-brutal-sm hover:bg-white transition-colors cursor-pointer"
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
                    className={`px-3.5 py-1.5 rounded-xl font-display text-xs sm:text-sm font-bold border-2 border-fluxBlue transition-all cursor-pointer ${
                      isActive
                        ? "bg-fluxYellow text-fluxBlue shadow-brutal-sm -translate-y-0.5"
                        : "bg-fluxCream text-fluxBlue/80 hover:bg-white"
                    }`}
                  >
                    {page.tabTitle.toUpperCase()}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setBookStage("backCover")}
                className={`px-3.5 py-1.5 rounded-xl font-display text-xs sm:text-sm font-bold border-2 border-fluxBlue transition-all cursor-pointer ${
                  bookStage === "backCover"
                    ? "bg-fluxYellow text-fluxBlue shadow-brutal-sm -translate-y-0.5"
                    : "bg-fluxCream text-fluxBlue/80 hover:bg-white"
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
              className="absolute -top-3.5 -right-2 sm:-right-3.5 z-40 bg-fluxRed text-white p-2 rounded-full border-3 border-fluxBlue shadow-brutal-sm active:scale-95 transition-transform cursor-pointer"
              aria-label="Tutup buku dokumentasi"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {docStage === "frontCover" && (
              <div
                className={`${
                  isDocCoverSwinging ? "animate-hardcover-swing-open" : ""
                } book-page-stack relative w-full h-[540px] sm:h-[560px] lg:h-[600px] mx-auto rounded-r-3xl rounded-l-xl border-4 border-fluxBlue bg-fluxRed overflow-hidden flex`}
              >
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 left-0 w-6 sm:w-8 bg-fluxBlue border-r-3 border-fluxBlue flex flex-col justify-between py-6 items-center z-10"
                >
                  <span className="w-2 h-2 rounded-full bg-fluxYellow" />
                  <span className="w-1 h-24 rounded-full bg-fluxCream/30" />
                  <span className="w-2 h-2 rounded-full bg-fluxYellow" />
                </div>

                <div className="flex-1 pl-9 sm:pl-12 pr-5 sm:pr-7 py-6 sm:py-8 flex flex-col items-center justify-center text-center bg-fluxRed">
                  <span className="inline-block bg-fluxYellow text-fluxBlue font-display text-[11px] sm:text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full border-2 border-fluxBlue shadow-brutal-sm mb-4">
                    DOCUMENTARY ARCHIVE • A–X
                  </span>

                  <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl border-3 border-fluxBlue bg-[#E5E5E5] p-2.5 shadow-brutal-sm flex items-center justify-center mb-4">
                    <FluxImage
                      src="/image/Logo & Identitas/Logo Flux.png"
                      alt="Cover Buku Dokumentasi FLUX"
                      fallbackLabel="FLUX"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <h3 className="font-display text-2xl sm:text-4xl font-bold text-fluxYellow leading-tight">
                    ARSIP CERITA FLUX
                  </h3>
                  <p className="text-xs sm:text-sm font-bold text-fluxCream mt-2 max-w-[270px] leading-relaxed">
                    Chapter I Team's Flux, Chapter II Pop-Up Event & Chapter III
                    Holidays and Observances.
                  </p>

                  <button
                    type="button"
                    onClick={handleOpenDocFromCover}
                    disabled={isDocCoverSwinging}
                    className="mt-6 inline-flex items-center justify-center gap-2 bg-fluxYellow text-fluxBlue font-display text-sm sm:text-lg font-bold px-6 sm:px-8 py-3 sm:py-3.5 rounded-2xl border-3 border-fluxBlue shadow-brutal hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none active:scale-98 transition-all cursor-pointer disabled:opacity-80"
                  >
                    <Images className="w-4 h-4 sm:w-5 sm:h-5 text-fluxRed" />
                    Buka Dokumentasi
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
                          } absolute inset-0 h-[540px] sm:h-[560px] rounded-2xl border-4 border-fluxBlue bg-fluxCream p-4 flex flex-col justify-between gap-2.5 overflow-hidden z-30 pointer-events-none`}
                        >
                          <div className="min-h-0 flex-1 flex flex-col justify-between gap-2.5">
                            <div className="flex items-center justify-between gap-2 shrink-0">
                              <span className="inline-flex items-center gap-1 bg-white text-fluxBlue font-display text-[11px] font-bold uppercase px-2.5 py-1 rounded-xl border-2 border-fluxBlue">
                                <RotateCcw className="w-3 h-3" />
                                Cover
                              </span>

                              <span className="font-display text-xs font-bold text-fluxBlue bg-white px-2.5 py-1 rounded-lg border-2 border-fluxBlue">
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

                          <div className="pt-2 border-t-2 border-dashed border-fluxBlue/25 flex items-center justify-between gap-2 shrink-0">
                            <span className="inline-flex items-center gap-1 bg-fluxYellow text-fluxBlue font-display text-xs font-bold px-3 py-2 rounded-xl border-2 border-fluxBlue">
                              <ChevronLeft className="w-4 h-4" />
                              Prev
                            </span>

                            <span className="font-display text-xs font-bold text-fluxBlue">
                              {docFlippingSheet.step.number}
                            </span>

                            <span className="inline-flex items-center gap-1 bg-fluxYellow text-fluxBlue font-display text-xs font-bold px-3 py-2 rounded-xl border-2 border-fluxBlue">
                              {isDocMobileAtLastStep ? "Back Cover" : "Next"}
                              <ChevronRight className="w-4 h-4" />
                            </span>
                          </div>
                        </div>
                      )}

                    <div
                      key={currentDocMobileStep.key}
                      className="animate-spread-reveal-in relative h-[540px] sm:h-[560px] rounded-2xl border-4 border-fluxBlue bg-fluxCream shadow-[8px_8px_0px_0px_#1218A6] p-4 flex flex-col justify-between gap-2.5 overflow-hidden"
                    >
                      <div className="min-h-0 flex-1 flex flex-col justify-between gap-2.5">
                        <div className="flex items-center justify-between gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={handleBackToDocCover}
                            className="inline-flex items-center gap-1 bg-white text-fluxBlue font-display text-[11px] font-bold uppercase px-2.5 py-1 rounded-xl border-2 border-fluxBlue shadow-brutal-sm hover:bg-fluxYellow transition-colors cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" />
                            Cover
                          </button>

                          <span className="font-display text-xs font-bold text-fluxBlue bg-white px-2.5 py-1 rounded-lg border-2 border-fluxBlue">
                            {currentDocMobileStep.number}
                          </span>
                        </div>

                        <div className="min-h-0 flex-1">
                          {renderNumberedDocBody(currentDocMobileStep, true)}
                        </div>
                      </div>

                      <div className="pt-2 border-t-2 border-dashed border-fluxBlue/25 flex items-center justify-between gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={handlePrevDocPage}
                          disabled={Boolean(docFlippingSheet)}
                          className="inline-flex items-center gap-1 bg-fluxYellow text-fluxBlue font-display text-xs font-bold px-3 py-2 rounded-xl border-2 border-fluxBlue shadow-brutal-sm active:scale-95 transition-all cursor-pointer disabled:opacity-60"
                        >
                          <ChevronLeft className="w-4 h-4" />
                          Prev
                        </button>

                        <span className="font-display text-xs font-bold text-fluxBlue">
                          {currentDocMobileStep.number}
                        </span>

                        <button
                          type="button"
                          onClick={handleNextDocPage}
                          disabled={Boolean(docFlippingSheet)}
                          className="inline-flex items-center gap-1 bg-fluxYellow text-fluxBlue font-display text-xs font-bold px-3 py-2 rounded-xl border-2 border-fluxBlue shadow-brutal-sm active:scale-95 transition-all cursor-pointer disabled:opacity-60"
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
                              ? "right-0 rounded-r-3xl border-l-2"
                              : "left-0 rounded-l-3xl border-r-2"
                          } w-1/2 border-4 border-fluxBlue bg-white p-6 flex flex-col justify-between gap-3 overflow-hidden z-30 pointer-events-none`}
                        >
                          <div className="flex items-center justify-between shrink-0">
                            <span className="font-display text-xs font-bold text-fluxBlue bg-fluxCream px-2.5 py-1 rounded-lg border-2 border-fluxBlue">
                              {docFlippingSheet.direction === "next"
                                ? docFlippingSheet.spread.right?.number
                                : docFlippingSheet.spread.left?.number}
                            </span>
                          </div>
                        </div>
                      )}

                    <div
                      key={currentDocDesktopSpread.id}
                      className="animate-spread-reveal-in relative h-[560px] lg:h-[600px] rounded-3xl border-4 border-fluxBlue bg-fluxCream shadow-[10px_10px_0px_0px_#1218A6] grid grid-cols-2 items-stretch overflow-hidden"
                    >
                      <div
                        aria-hidden="true"
                        className="block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-5 book-center-gutter z-20 pointer-events-none"
                      />

                      <div className="h-full min-h-0 bg-fluxCream p-6 rounded-l-2xl border-r-2 border-fluxBlue flex flex-col justify-between gap-3 overflow-hidden">
                        <div className="flex items-center justify-between gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={handleBackToDocCover}
                            className="inline-flex items-center gap-1.5 bg-white text-fluxBlue font-display text-xs font-bold uppercase px-3 py-1.5 rounded-xl border-2 border-fluxBlue shadow-brutal-sm hover:bg-fluxYellow transition-colors cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            Cover
                          </button>

                          <span className="font-display text-xs font-bold text-fluxBlue bg-white px-2.5 py-1 rounded-lg border-2 border-fluxBlue">
                            {currentDocDesktopSpread.left?.number}
                          </span>
                        </div>

                        <div className="min-h-0 flex-1 flex flex-col justify-between">
                          {renderNumberedDocBody(currentDocDesktopSpread.left)}
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-2.5 border-t-2 border-dashed border-fluxBlue/25 shrink-0">
                          <button
                            type="button"
                            onClick={handlePrevDocPage}
                            disabled={Boolean(docFlippingSheet)}
                            className="inline-flex items-center gap-1 bg-fluxYellow text-fluxBlue font-display text-sm font-bold px-3.5 py-2 rounded-xl border-2 border-fluxBlue shadow-brutal-sm hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all cursor-pointer disabled:opacity-60"
                          >
                            <ChevronLeft className="w-4 h-4" />
                            Prev
                          </button>

                          <span className="font-display text-xs font-bold text-fluxBlue">
                            {currentDocDesktopSpread.left?.number}
                          </span>
                        </div>
                      </div>

                      <div className="h-full min-h-0 bg-white p-6 rounded-r-2xl border-l-2 border-fluxBlue flex flex-col justify-between gap-3 overflow-hidden">
                        <div className="flex items-center justify-between gap-2 shrink-0">
                          <span className="font-display text-[11px] font-bold uppercase tracking-wider text-fluxBlue/60">
                            FLUX COFFEE
                          </span>

                          <span className="font-display text-xs font-bold text-fluxBlue bg-fluxCream px-2.5 py-1 rounded-lg border-2 border-fluxBlue">
                            {currentDocDesktopSpread.right?.number ?? ""}
                          </span>
                        </div>

                        <div className="min-h-0 flex-1 flex flex-col justify-between">
                          {renderNumberedDocBody(currentDocDesktopSpread.right)}
                        </div>

                        <div className="pt-2.5 border-t-2 border-dashed border-fluxBlue/25 flex items-center justify-between gap-2 text-xs font-bold text-fluxBlue/80 shrink-0">
                          <span className="font-display text-xs font-bold text-fluxBlue">
                            {currentDocDesktopSpread.right?.number ?? ""}
                          </span>

                          <button
                            type="button"
                            onClick={handleNextDocPage}
                            disabled={Boolean(docFlippingSheet)}
                            className="inline-flex items-center gap-1 bg-fluxYellow text-fluxBlue font-display text-sm font-bold px-3.5 py-2 rounded-xl border-2 border-fluxBlue shadow-brutal-sm hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all cursor-pointer shrink-0 disabled:opacity-60"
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
              <div className="animate-spread-reveal-in book-back-stack relative w-full h-[540px] sm:h-[560px] lg:h-[600px] mx-auto rounded-l-3xl rounded-r-xl border-4 border-fluxBlue bg-fluxBlue overflow-hidden flex">
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 right-0 w-6 sm:w-8 bg-fluxRed border-l-3 border-fluxBlue flex flex-col justify-between py-6 items-center z-10"
                >
                  <span className="w-2 h-2 rounded-full bg-fluxYellow" />
                  <span className="w-1 h-24 rounded-full bg-fluxCream/35" />
                  <span className="w-2 h-2 rounded-full bg-fluxYellow" />
                </div>

                <div className="flex-1 pr-9 sm:pr-12 pl-5 sm:pl-7 py-6 sm:py-8 flex flex-col items-center justify-center text-center bg-fluxBlue text-white">
                  <span className="inline-block bg-fluxYellow text-fluxBlue font-display text-[11px] sm:text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full border-2 border-fluxBlue shadow-brutal-sm mb-4">
                    END OF ARCHIVE • 3 CHAPTERS
                  </span>

                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border-3 border-fluxYellow bg-[#E5E5E5] p-2.5 shadow-brutal-sm flex items-center justify-center mb-4">
                    <FluxImage
                      src="/image/Logo & Identitas/Logo Flux.png"
                      alt="Back Cover Dokumentasi FLUX"
                      fallbackLabel="FLUX"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-fluxYellow leading-tight">
                    EVERY MOTION KEEPS THE STORY ALIVE.
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-fluxCream/90 mt-2 max-w-[270px] leading-relaxed">
                    Dokumentasi FLUX Coffee • Salatiga Street Bar
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleBackToLastDocPageFromBackCover}
                      className="inline-flex items-center gap-1.5 bg-fluxYellow text-fluxBlue font-display text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl border-2 border-fluxBlue shadow-brutal-sm hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Kembali ke Halaman
                    </button>

                    <button
                      type="button"
                      onClick={handleBackToDocCover}
                      className="inline-flex items-center gap-1.5 bg-fluxCream text-fluxBlue font-display text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl border-2 border-fluxBlue shadow-brutal-sm hover:bg-white transition-colors cursor-pointer"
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
            className="relative max-w-md w-full bg-fluxCream rounded-3xl border-4 border-fluxYellow p-3 shadow-[8px_8px_0px_0px_#1218A6]"
          >
            <button
              type="button"
              onClick={() => setZoomedDocPhoto(null)}
              className="absolute -top-3.5 -right-3.5 z-20 bg-fluxRed text-white p-2 rounded-full border-3 border-fluxBlue shadow-brutal-sm active:scale-95 transition-transform cursor-pointer"
              aria-label="Tutup zoom foto dokumentasi"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <FluxImage
              src={zoomedDocPhoto.src}
              alt={zoomedDocPhoto.caption}
              fallbackLabel={zoomedDocPhoto.badge}
              className="w-full max-h-[72vh] object-contain rounded-2xl border-2 border-fluxBlue bg-white"
            />

            <div className="mt-2.5 px-1 flex items-center justify-between gap-2">
              <span className="font-display text-sm font-bold text-fluxBlue">
                {zoomedDocPhoto.caption}
              </span>
              <span className="text-[11px] font-bold uppercase text-fluxRed">
                {zoomedDocPhoto.chapterTitle}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
