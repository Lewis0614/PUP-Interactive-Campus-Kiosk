import { useEffect, useState, useRef } from "react";
import { locations, directoryEntries, campusEvents } from "./data";
import { LocationItem } from "./types";
import {
  Map,
  BookOpen,
  Calendar,
  HelpCircle,
  Search,
  Languages,
  Info,
  GraduationCap,
  Users,
  Compass,
  MapPin,
  Clock,
  Sun,
  Flame,
  Globe,
  CornerDownRight,
  ChevronRight,
  Bell,
  Sparkles,
  Menu,
  X
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import CampusMap from "./components/CampusMap";
import LocationDrawer from "./components/LocationDrawer";
import CampusDirectory from "./components/CampusDirectory";
import CampusEvents from "./components/CampusEvents";
import CampusHelp from "./components/CampusHelp";

type TabType = "map" | "directory" | "events" | "help";
type LanguageType = "EN" | "PH";

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>("map");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [lockedLoc, setLockedLoc] = useState<LocationItem | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [language, setLanguage] = useState<LanguageType>("EN");
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [currentTime, setCurrentTime] = useState("");
  const [currentDate, setCurrentDate] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Clock updating loop
  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      // Format time as hh:mm:ss AM/PM
      setCurrentTime(
        now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
      // Format date
      setCurrentDate(
        now.toLocaleDateString([], {
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      );
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Click outside to close search suggestions & language dropdowns
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowSearchDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleHoverLocation = (loc: LocationItem | null) => {
    // No-op to avoid hover-based shifting
  };

  const handleSelectLocation = (loc: LocationItem) => {
    setLockedLoc(loc);
  };

  const handleLocateFromDirectory = (loc: LocationItem) => {
    setActiveTab("map");
    setLockedLoc(loc);
  };

  // Filter search results in the top bar
  const searchResults = locations.filter((loc) => {
    const q = searchQuery.toLowerCase();
    return (
      loc.name.toLowerCase().includes(q) ||
      loc.description.toLowerCase().includes(q) ||
      loc.category.toLowerCase().includes(q)
    );
  });

  const handleSearchResultClick = (loc: LocationItem) => {
    setActiveTab("map");
    setLockedLoc(loc);
    setSearchQuery("");
    setShowSearchDropdown(false);
  };

  // Translations
  const t = {
    EN: {
      title: "PUP Campus Kiosk",
      subtitle: "Interactive Campus Information System",
      navMap: "Campus Map",
      navDir: "Directory",
      navEv: "Events",
      navHelp: "Help",
      navigationHeader: "Navigation",
      campusSub: "Main Campus (A. Mabini)",
      searchPlace: "Search building or office...",
      weatherLabel: "WEATHER",
      timeLabel: "LOCAL TIME",
      statsTitle: "Academic Excellence",
      statsDesc: "PUP stands as the 'University of the People,' providing high-quality education to the youth for over a century.",
      statsLink: "View Admission Guide →",
      statsEnrolled: "STUDENTS ENROLLED",
      statsLocations: "CAMPUS LOCATIONS",
      exploreSub: "Explore the historic Santa Mesa campus. Click on the markers to view details about key facilities and landmarks.",
      exploreTitle: "Interactive Vicinity Map",
      welcomeCardTitle: "PUP Information Booth",
      welcomeCardBody: "Click on any numbered circle or building on the vicinity map to discover detailed descriptions, categories, and historical information about key campus facilities.",
      nowViewing: "Now Viewing:",
      langToggle: "Wika / Language",
    },
    PH: {
      title: "Kiyosko ng PUP",
      subtitle: "Interaktibong Sistema ng Impormasyon sa Kampus",
      navMap: "Mapa ng Kampus",
      navDir: "Direktoryo",
      navEv: "Mga Kaganapan",
      navHelp: "Tulong",
      navigationHeader: "Pag-navigate",
      campusSub: "Pangunahing Kampus (A. Mabini)",
      searchPlace: "Maghanap ng gusali o opisina...",
      weatherLabel: "PANAHON",
      timeLabel: "LOKAL NA ORAS",
      statsTitle: "Kahusayan sa Akademiko",
      statsDesc: "Ang PUP ay nakatayo bilang 'Pamantasan ng Bayan,' na nagbibigay ng de-kalidad na edukasyon sa kabataan sa loob ng mahigit isang siglo.",
      statsLink: "Tingnan ang Gabay sa Pagpasok →",
      statsEnrolled: "MAG-AARAL NA NAKALISTA",
      statsLocations: "MGA LOKASYON SA KAMPUS",
      exploreSub: "Galugarin ang makasaysayang kampus ng Santa Mesa. I-click ang mga marker upang makita ang mga detalye tungkol sa mga pangunahing pasilidad.",
      exploreTitle: "Interaktibong Mapa ng Paligid",
      welcomeCardTitle: "Impormasyon ng PUP",
      welcomeCardBody: "I-click ang anumang may-numerong bilog o gusali sa mapa upang matuklasan ang mga detalyadong paglalarawan, kategorya, at makasaysayang impormasyon tungkol sa mga pasilidad ng kampus.",
      nowViewing: "Kasalukuyang tinitingnan:",
      langToggle: "Wika / Language",
    },
  };

  const currText = t[language];

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 text-neutral-800 antialiased font-sans" id="app-root">
      
      {/* HEADER BAR */}
      <header className="sticky top-0 z-50 bg-white border-b border-neutral-200/80 px-6 py-4 flex flex-wrap items-center justify-between gap-4 shadow-sm select-none" id="main-header">
        {/* Left Logo branding */}
        <div className="flex items-center gap-3">
          {/* Hamburger Menu Button */}
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2.5 hover:bg-neutral-100 active:bg-neutral-200 text-neutral-600 rounded-xl border border-neutral-200 transition-all cursor-pointer flex items-center justify-center shadow-sm"
            id="hamburger-btn"
            title="Open Menu"
          >
            <Menu className="w-5 h-5 text-pup-maroon animate-pulse" />
          </button>

          <div className="bg-pup-maroon text-white p-2.5 rounded-xl border-2 border-pup-gold shadow-md flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-pup-gold" />
          </div>
          <div className="space-y-0.5">
            <h1 className="text-xl md:text-2xl font-serif font-black tracking-tight text-pup-maroon-dark leading-none">
              {currText.title}
            </h1>
            <p className="text-[10px] md:text-xs font-mono font-bold tracking-widest text-neutral-400 uppercase">
              {currText.subtitle}
            </p>
          </div>
        </div>

        {/* Right Search and Utilities */}
        <div className="flex items-center gap-3 ml-auto lg:ml-0" ref={dropdownRef}>
          {/* Header Search Box with Droplist suggestions */}
          <div className="relative hidden sm:block w-64 md:w-80" id="header-search-container">
            <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-400 search-icon" />
            <input
              type="text"
              placeholder={currText.searchPlace}
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSearchDropdown(true);
              }}
              onFocus={() => setShowSearchDropdown(true)}
              className="header-search-input w-full pl-9 pr-4 py-2 bg-white border border-neutral-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-pup-maroon/20 focus:bg-white focus:border-pup-maroon transition-all"
            />
            {showSearchDropdown && searchQuery && (
              <div className="header-search-dropdown absolute top-full left-0 right-0 mt-2 bg-white border border-neutral-200 rounded-xl shadow-xl overflow-hidden z-50 max-h-60 overflow-y-auto">
                <div className="dropdown-header bg-neutral-50 px-3 py-1.5 border-b border-neutral-100 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
                  Landmarks & Locations
                </div>
                {searchResults.length > 0 ? (
                  searchResults.map((loc) => (
                    <button
                      key={loc.id}
                      onClick={() => handleSearchResultClick(loc)}
                      className="dropdown-item w-full flex items-center justify-between px-3.5 py-2 text-left text-xs transition-colors border-b border-neutral-50 last:border-0"
                    >
                      <div className="flex items-center gap-2">
                        <span className="dropdown-item-num w-5 h-5 bg-pup-maroon/10 text-pup-maroon text-[10px] font-extrabold rounded-full flex items-center justify-center">
                          {loc.num}
                        </span>
                        <span className="dropdown-item-name font-semibold">{loc.name}</span>
                      </div>
                      <ChevronRight className="dropdown-item-chevron w-3.5 h-3.5 text-neutral-400" />
                    </button>
                  ))
                ) : (
                  <div className="dropdown-no-results p-3 text-center text-neutral-400 text-xs">No matches found.</div>
                )}
              </div>
            )}
          </div>

          {/* Bilingual Selector dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowLangDropdown(!showLangDropdown)}
              className="p-2 hover:bg-neutral-100 active:bg-neutral-200 text-neutral-600 rounded-xl border border-neutral-200 flex items-center gap-1 hover:text-pup-maroon transition-all cursor-pointer"
              title={currText.langToggle}
            >
              <Languages className="w-4 h-4" />
              <span className="text-xs font-bold">{language}</span>
            </button>
            {showLangDropdown && (
              <div className="absolute top-full right-0 mt-2 w-32 bg-white border border-neutral-200 rounded-xl shadow-xl overflow-hidden z-50">
                <button
                  onClick={() => {
                    setLanguage("EN");
                    setShowLangDropdown(false);
                  }}
                  className={`w-full px-4 py-2.5 text-left text-xs font-bold transition-all ${
                    language === "EN" ? "bg-pup-maroon text-white" : "hover:bg-neutral-100 text-neutral-600"
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => {
                    setLanguage("PH");
                    setShowLangDropdown(false);
                  }}
                  className={`w-full px-4 py-2.5 text-left text-xs font-bold transition-all ${
                    language === "PH" ? "bg-pup-maroon text-white" : "hover:bg-neutral-100 text-neutral-600"
                  }`}
                >
                  Filipino
                </button>
              </div>
            )}
          </div>

          {/* University Seal */}
          <div className="w-9 h-9 rounded-full bg-pup-gold flex items-center justify-center border-2 border-pup-maroon shadow-sm overflow-hidden select-none">
            <div className="text-[10px] font-bold text-pup-maroon tracking-tighter">PUP</div>
          </div>
        </div>
      </header>

      {/* SIDEBAR DRAWER OVERLAY */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black z-[100] cursor-pointer"
            />

            {/* Slide-out Drawer */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="fixed inset-y-0 left-0 w-80 bg-white shadow-2xl z-[101] flex flex-col p-6 select-none border-r border-neutral-200"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-neutral-100">
                <div className="flex items-center gap-2.5">
                  <div className="bg-pup-maroon text-white p-2 rounded-xl border-2 border-pup-gold shadow-md">
                    <GraduationCap className="w-5 h-5 text-pup-gold" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">
                      {currText.navigationHeader}
                    </span>
                    <span className="text-xs font-semibold text-pup-maroon block truncate max-w-[150px]">
                      {currText.campusSub}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setIsSidebarOpen(false)}
                  className="p-1.5 hover:bg-neutral-100 active:bg-neutral-200 text-neutral-500 hover:text-pup-maroon rounded-lg transition-all cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Menu Items */}
              <nav className="flex flex-col gap-2 flex-1">
                <button
                  onClick={() => {
                    setActiveTab("map");
                    setIsSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-xs font-bold rounded-xl transition-all border cursor-pointer ${
                    activeTab === "map"
                      ? "bg-pup-maroon text-white border-pup-maroon shadow-md shadow-pup-maroon/10 scale-[1.02]"
                      : "bg-white border-neutral-200 text-neutral-600 hover:bg-neutral-50 hover:text-pup-maroon hover:border-neutral-300"
                  }`}
                >
                  <Map className={`w-4 h-4 ${activeTab === "map" ? "text-pup-gold" : ""}`} />
                  <span>{currText.navMap}</span>
                </button>
                <button
                  onClick={() => {
                    setActiveTab("directory");
                    setIsSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-xs font-bold rounded-xl transition-all border cursor-pointer ${
                    activeTab === "directory"
                      ? "bg-pup-maroon text-white border-pup-maroon shadow-md shadow-pup-maroon/10 scale-[1.02]"
                      : "bg-white border-neutral-200 text-neutral-600 hover:bg-neutral-50 hover:text-pup-maroon hover:border-neutral-300"
                  }`}
                >
                  <BookOpen className={`w-4 h-4 ${activeTab === "directory" ? "text-pup-gold" : ""}`} />
                  <span>{currText.navDir}</span>
                </button>
                <button
                  onClick={() => {
                    setActiveTab("events");
                    setIsSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-xs font-bold rounded-xl transition-all border cursor-pointer ${
                    activeTab === "events"
                      ? "bg-pup-maroon text-white border-pup-maroon shadow-md shadow-pup-maroon/10 scale-[1.02]"
                      : "bg-white border-neutral-200 text-neutral-600 hover:bg-neutral-50 hover:text-pup-maroon hover:border-neutral-300"
                  }`}
                >
                  <Calendar className={`w-4 h-4 ${activeTab === "events" ? "text-pup-gold" : ""}`} />
                  <span>{currText.navEv}</span>
                </button>
                <button
                  onClick={() => {
                    setActiveTab("help");
                    setIsSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-xs font-bold rounded-xl transition-all border cursor-pointer ${
                    activeTab === "help"
                      ? "bg-pup-maroon text-white border-pup-maroon shadow-md shadow-pup-maroon/10 scale-[1.02]"
                      : "bg-white border-neutral-200 text-neutral-600 hover:bg-neutral-50 hover:text-pup-maroon hover:border-neutral-300"
                  }`}
                >
                  <HelpCircle className={`w-4 h-4 ${activeTab === "help" ? "text-pup-gold" : ""}`} />
                  <span>{currText.navHelp}</span>
                </button>
              </nav>

              {/* Drawer Footer */}
              <div className="pt-6 border-t border-neutral-100 flex flex-col gap-3 text-xs text-neutral-400">
                <div className="flex items-center gap-2">
                  <Sun className="w-4 h-4 text-amber-500" />
                  <span>Sunny, Manila</span>
                </div>
                <div className="bg-neutral-50 border border-neutral-200/80 p-3 rounded-xl space-y-1 shadow-sm">
                  <div className="flex items-center justify-between text-[10px] font-bold text-neutral-400">
                    <span>SYSTEM STATE</span>
                    <span className="text-emerald-500 animate-pulse">● ONLINE</span>
                  </div>
                  <p className="text-[10px] leading-tight text-neutral-500">
                    Polytechnic University of the Philippines Interactive Kiosk Terminal v2.4.0.
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* CORE CONTENT LAYOUT */}
      <div className="flex-1 flex flex-col lg:flex-row" id="core-content-container">
        
        {/* MAIN PANEL CONTENT AREA */}
        <main className="flex-1 p-6 md:p-8 space-y-6 overflow-y-auto" id="main-content">
          
          {/* Active view switcher */}
          {activeTab === "map" && (
            <div className="space-y-6" id="map-view-container">
              {/* Heading Section */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="text-2xl md:text-3xl font-serif font-black text-pup-maroon-dark tracking-tight">
                    {currText.exploreTitle}
                  </h2>
                  <p className="text-neutral-500 text-sm max-w-2xl leading-relaxed">
                    {currText.exploreSub}
                  </p>
                </div>

                {/* Weather & Local Time box from mockup */}
                <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-neutral-200/80 shadow-sm">
                  <div className="text-right pr-3 border-r border-neutral-200 space-y-0.5">
                    <span className="text-lg md:text-xl font-bold font-serif text-pup-maroon flex items-center justify-end gap-1 leading-none">
                      31°C <Sun className="w-4 h-4 text-amber-500 flex-shrink-0" />
                    </span>
                    <span className="text-[9px] font-bold text-neutral-400 block tracking-wider">
                      {currText.weatherLabel}
                    </span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-sm md:text-base font-bold font-mono text-neutral-800 flex items-center gap-1 leading-none">
                      <Clock className="w-3.5 h-3.5 text-pup-maroon" />
                      {currentTime || "09:41 AM"}
                    </span>
                    <span className="text-[9px] font-bold text-neutral-400 block tracking-wider">
                      {currText.timeLabel}
                    </span>
                  </div>
                </div>
              </div>

              {/* Main Content Map Layout - Map takes full width */}
              <div className="w-full space-y-3">
                <CampusMap
                  selectedLoc={lockedLoc}
                  onHoverLocation={handleHoverLocation}
                  onSelectLocation={handleSelectLocation}
                />
                <div className="flex items-center gap-1.5 text-xs text-neutral-500 bg-neutral-100/50 py-1.5 px-3 rounded-lg border border-neutral-200/40">
                  <Info className="w-3.5 h-3.5 text-pup-maroon" />
                  <span>Based on the official <strong>Polytechnic University of the Philippines Vicinity Map</strong>.</span>
                </div>
              </div>

              {/* Statistics Cards from mockup bottom panel */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                {/* Academic Excellence Card */}
                <div className="bg-white border border-neutral-200/80 p-6 rounded-2xl shadow-sm flex items-start gap-4 hover:shadow-md transition-shadow">
                  <div className="bg-pup-maroon/10 text-pup-maroon p-3 rounded-xl border border-pup-maroon/5 flex-shrink-0">
                    <GraduationCap className="w-6 h-6 text-pup-maroon" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-serif font-bold text-neutral-800 text-base md:text-lg leading-tight">
                      {currText.statsTitle}
                    </h3>
                    <p className="text-xs text-neutral-500 leading-relaxed">
                      {currText.statsDesc}
                    </p>
                    <a
                      href="https://www.pup.edu.ph/iapply/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block pt-1 text-xs font-bold text-pup-maroon hover:text-pup-gold-dark hover:underline transition-colors"
                    >
                      {currText.statsLink}
                    </a>
                  </div>
                </div>

                {/* 100k+ Card (maroon background) */}
                <div className="bg-pup-maroon text-white p-6 rounded-2xl shadow-sm border border-pup-maroon-dark/50 flex flex-col justify-center relative overflow-hidden group hover:scale-[1.01] transition-transform">
                  <div className="absolute -right-6 -bottom-6 text-white/5 font-black text-8xl pointer-events-none group-hover:scale-110 transition-transform">
                    100k
                  </div>
                  <div className="space-y-1 z-10">
                    <h3 className="text-4xl md:text-5xl font-serif font-black tracking-tight text-pup-gold">
                      100k+
                    </h3>
                    <p className="text-xs font-bold font-mono tracking-wider text-white/80">
                      {currText.statsEnrolled}
                    </p>
                  </div>
                </div>

                {/* 20+ Locations Card (gold background) */}
                <div className="bg-pup-gold text-pup-maroon p-6 rounded-2xl shadow-sm border border-pup-gold-dark flex flex-col justify-center relative overflow-hidden group hover:scale-[1.01] transition-transform">
                  <div className="absolute -right-6 -bottom-6 text-pup-maroon/5 font-black text-8xl pointer-events-none group-hover:scale-110 transition-transform">
                    20+
                  </div>
                  <div className="space-y-1 z-10">
                    <h3 className="text-4xl md:text-5xl font-serif font-black tracking-tight text-pup-maroon-dark">
                      20+
                    </h3>
                    <p className="text-xs font-bold font-mono tracking-wider text-pup-maroon-dark/85">
                      {currText.statsLocations}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "directory" && (
            <CampusDirectory onLocate={handleLocateFromDirectory} />
          )}

          {activeTab === "events" && <CampusEvents />}

          {activeTab === "help" && <CampusHelp />}
        </main>
      </div>

      {/* Location Slide-over Drawer */}
      <AnimatePresence>
        {lockedLoc && (
          <LocationDrawer
            location={lockedLoc}
            onClose={() => setLockedLoc(null)}
            language={language}
          />
        )}
      </AnimatePresence>

      {/* FOOTER BLOCK */}
      <footer className="bg-white border-t border-neutral-200 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-400 select-none">
        <p className="font-medium text-neutral-500">
          &copy; 2026 Polytechnic University of the Philippines. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <span className="font-mono text-[10px]">SYSTEM STATE: OPERATIONAL</span>
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
        </div>
      </footer>
    </div>
  );
}
