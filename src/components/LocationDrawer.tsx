import { useEffect, useRef, useState } from "react";
import { LocationItem } from "../types";
import { X, MapPin, Landmark, Award, BookOpen, Compass, Info, ShieldCheck, Clock, Share2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface LocationDrawerProps {
  location: LocationItem | null;
  onClose: () => void;
  language: "EN" | "PH";
}

// Rich additional information mapped by location number
interface ExtraDetail {
  zone: { EN: string; PH: string };
  access: { EN: string; PH: string };
  established: string;
  funFact: { EN: string; PH: string };
  highlights: string[];
}

const extraDetailsMap: Record<number, ExtraDetail> = {
  1: {
    zone: { EN: "Main Gate Zone", PH: "Sona ng Pangunahing Pintuan" },
    access: { EN: "Open to General Public", PH: "Bukas sa Lahat ng Publiko" },
    established: "1978",
    funFact: {
      EN: "The three pillars represent the tripartite functions of the university: instruction, research, and community service.",
      PH: "Ang tatlong haligi ay kumakatawan sa tatlong tungkulin ng unibersidad: pagtuturo, pananaliksik, at paglilingkod sa komunidad."
    },
    highlights: ["Iconic Entrance Landmark", "Represents PUP's Strength & Endurance", "Popular Graduation Photo Spot"]
  },
  2: {
    zone: { EN: "Heritage Courtyard", PH: "Makasaysayang Bakuran" },
    access: { EN: "Open to General Public", PH: "Bukas sa Lahat ng Publiko" },
    established: "1984",
    funFact: {
      EN: "Designed by renowned Filipino artists, it is one of the largest campus bas-relief murals in Metro Manila.",
      PH: "Idinisenyo ng mga kilalang artistang Pilipino, ito ay isa sa pinakamalaking bas-relief mural sa kampus sa Metro Manila."
    },
    highlights: ["Historical Bas-relief Art", "Depicts struggles of the Filipino people", "Focal point of campus heritage walks"]
  },
  6: {
    zone: { EN: "Sports & Recreation Center", PH: "Sentro ng Palakasan at Libangan" },
    access: { EN: "Students, Faculty, and Varsity only", PH: "Para sa mga Estudyante, Guro, at Varsity lamang" },
    established: "1980",
    funFact: {
      EN: "This court has hosted numerous regional SCUAA basketball and volleyball matches.",
      PH: "Ang court na ito ay nagdaos na ng maraming rehiyonal na SCUAA na mga laro sa basketball at volleyball."
    },
    highlights: ["Full-sized outdoor court", "Equipped with professional fiberboards", "Core P.E. class training area"]
  },
  7: {
    zone: { EN: "Student Services Wing", PH: "Bahagi ng Serbisyo sa Estudyante" },
    access: { EN: "Open to all visitors", PH: "Bukas sa lahat ng bisita" },
    established: "1995",
    funFact: {
      EN: "All proceeds from souvenirs support student scholarships and university outreach programs.",
      PH: "Ang lahat ng kikitain sa mga souvenir ay sumusuporta sa mga scholarship ng mag-aaral."
    },
    highlights: ["Official PUP merchandise", "Apparel, notebooks, and pins", "Supports student scholarship funds"]
  },
  8: {
    zone: { EN: "Mabini Freedom Park", PH: "Mabini Freedom Park" },
    access: { EN: "Open to general public", PH: "Bukas sa lahat ng publiko" },
    established: "1974",
    funFact: {
      EN: "The shrine houses original letters and the wheelchair replicas of the Sublime Paralytic, Apolinario Mabini.",
      PH: "Naglalaman ang dambana ng mga orihinal na sulat at kopya ng wheelchair ng Dakilang Lumpo, Apolinario Mabini."
    },
    highlights: ["Historical landmark", "Dedicated to Apolinario Mabini", "Houses authentic revolutionary archives"]
  },
  13: {
    zone: { EN: "Spiritual sanctuary", PH: "Santuwaryong Espirituwal" },
    access: { EN: "Open to all faiths", PH: "Bukas para sa lahat ng pananampalataya" },
    established: "1988",
    funFact: {
      EN: "Its circular, open-air design ensures natural ventilation and represents unity across faiths.",
      PH: "Ang pabilog at open-air na disenyo nito ay nagbibigay ng natural na hangin at nagpapakita ng pagkakaisa."
    },
    highlights: ["Interfaith prayer sanctuary", "Quiet reflection space", "Weekly spiritual activities"]
  },
  14: {
    zone: { EN: "Main Academic Complex", PH: "Pangunahing Akademikong Kompleks" },
    access: { EN: "PUP Students, Faculty, and Authorized Personnel", PH: "Mga Estudyante, Guro, at Awtorisadong Tauhan" },
    established: "1977",
    funFact: {
      EN: "It is the largest single-building academic complex in the country, subdivided into wings.",
      PH: "Ito ang pinakamalaking solong gusaling akademikong kompleks sa bansa na nahahati sa mga wing."
    },
    highlights: ["Largest campus building", "Houses administration & major colleges", "Direct connection to wings A, B, C, and D"]
  },
  15: {
    zone: { EN: "Recreational Lakeside", PH: "Tabing-lagoon na Libangan" },
    access: { EN: "Open to all", PH: "Bukas para sa lahat" },
    established: "1982",
    funFact: {
      EN: "Often nicknamed 'The Thinking Hut' by students looking for quiet outdoor study zones.",
      PH: "Madalas tawaging 'The Thinking Hut' ng mga estudyanteng naghahanap ng tahimik na lugar ng pag-aaral."
    },
    highlights: ["Scenic lakeside lounge", "Surrounded by shaded mahogany trees", "Fitted with power-ports for study laptops"]
  },
  18: {
    zone: { EN: "Sports Development Hub", PH: "Hub ng Pagpapaunlad ng Palakasan" },
    access: { EN: "Varsity Athletes and Athletics Department", PH: "Para sa mga Varsity Atleta at Departamento ng Palakasan" },
    established: "1992",
    funFact: {
      EN: "Features dormitory rooms and specialized nutritional kitchens for national athletic trainees.",
      PH: "Nagtatampok ng mga silid tulugan at kusinang pang-nutrisyon para sa mga pambansang atleta."
    },
    highlights: ["Residential quarters for athletes", "Rehabilitation and physical therapy room", "Trophy hall of champion teams"]
  },
  20: {
    zone: { EN: "College of Nutrition & Food Science", PH: "Kolehiyo ng Nutrisyon at Agham sa Pagkain" },
    access: { EN: "Authorized students & CNFS staff", PH: "Mga awtorisadong mag-aaral at kawani ng CNFS" },
    established: "1981",
    funFact: {
      EN: "Operates an organic micro-baking testing unit that supplies healthy bread campus-wide.",
      PH: "Nagpapatakbo ng organic micro-baking test unit na nagsusuplay ng masustansyang tinapay sa kampus."
    },
    highlights: ["Advanced food technology labs", "Experimental kitchen facility", "Student-run culinary station"]
  },
  30: {
    zone: { EN: "Information Resource Zone", PH: "Sona ng Impormasyon at Sanggunian" },
    access: { EN: "Students, Alumni, and visiting researchers", PH: "Mga Estudyante, Alumni, at panlabas na mananaliksik" },
    established: "1998",
    funFact: {
      EN: "The library collection contains over 150,000 physical volumes and digital archive access.",
      PH: "Ang koleksyon ng aklatan ay may higit sa 150,000 pisikal na kopya at digital na archive."
    },
    highlights: ["Multi-story library flagship", "Vast reading lounges and computer center", "Quiet, climate-controlled study levels"]
  },
  33: {
    zone: { EN: "Eco-Heritage Park", PH: "Eko-Makasaysayang Parke" },
    access: { EN: "Open to all", PH: "Bukas para sa lahat" },
    established: "1980",
    funFact: {
      EN: "The artificial lagoon acts as a natural water catchment basin during Manila heavy monsoons.",
      PH: "Ang artipisyal na lagoon ay nagsisilbing likas na palanggana ng tubig kapag may baha sa Maynila."
    },
    highlights: ["Iconic green heart of campus", "Scenic walking and seating spaces", "Hosts student organization events"]
  },
  36: {
    zone: { EN: "Alumni Affairs Wing", PH: "Sona ng Alumni at Ugnayan" },
    access: { EN: "PUP Alumni and registered visitors", PH: "Mga PUP Alumni at rehistradong bisita" },
    established: "2002",
    funFact: {
      EN: "Houses portraits and portfolios of prestigious PUP alumni outstanding in public service.",
      PH: "Nagtatampok ng mga larawan at portfolio ng mga natatanging alumni sa serbisyo publiko."
    },
    highlights: ["Alumni networking offices", "Conference hall and events space", "Alumni tracking & service center"]
  },
  37: {
    zone: { EN: "Sports Complex", PH: "Kompleks ng Palakasan" },
    access: { EN: "Varsity swimmers, P.E. classes, and members", PH: "Mga manlalangoy na varsity, klase sa P.E., at miyembro" },
    established: "1985",
    funFact: {
      EN: "Olympic-sized swimming facility equipped with automated timing lanes.",
      PH: "Olympic-sized na pasilidad sa paglangoy na nilagyan ng automated timing lanes."
    },
    highlights: ["50-meter competition pool", "Spacious grandstand for spectators", "Shaded shower and locker amenities"]
  },
  38: {
    zone: { EN: "Main Events Complex", PH: "Kompleks ng mga Kaganapan" },
    access: { EN: "Open during scheduled events", PH: "Bukas tuwing may nakatakdang kaganapan" },
    established: "2010",
    funFact: {
      EN: "Equipped with state-of-the-art acoustic setups to deliver pristine sound during indoor events.",
      PH: "Nilagyan ng makabagong sound setup para sa mga indoor na konsiyerto at aktibidad."
    },
    highlights: ["Multi-thousand seating capacity", "Central court for indoor tournament finals", "Hosts academic summits and graduations"]
  },
  40: {
    zone: { EN: "College of Communication Zone", PH: "Kolehiyo ng Komunikasyon" },
    access: { EN: "COC students, faculty, and production staff", PH: "Mga mag-aaral ng COC, guro, at staff" },
    established: "2005",
    funFact: {
      EN: "Houses a fully functional closed-circuit TV studio and radio training broadcast booth.",
      PH: "Naglalaman ng gumaganang closed-circuit TV studio at broadcast booth para sa pagsasanay."
    },
    highlights: ["Digital radio training rooms", "High-spec multi-camera television studio", "Editing suite and print journalism labs"]
  },
  42: {
    zone: { EN: "Engineering & Architecture Campus", PH: "Kampus ng Inhinyeriya at Arkitektura" },
    access: { EN: "CEA Students and faculty", PH: "Mga Mag-aaral at guro ng CEA" },
    established: "1986",
    funFact: {
      EN: "Designed by the university's own pioneer architecture faculty members.",
      PH: "Idinisenyo ng sariling mga gurong arkitekto ng unibersidad."
    },
    highlights: ["Comprehensive engineering laboratories", "Drafting and CAD computing rooms", "Materials and soil mechanics test suites"]
  }
};

export default function LocationDrawer({ location, onClose, language }: LocationDrawerProps) {
  const [isMobile, setIsMobile] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  // Responsively detect mobile/tablet to change drawer mode
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Keyboard accessibility: Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && location) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [location, onClose]);

  // Handle clicking outside the drawer content area
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        location &&
        drawerRef.current &&
        !drawerRef.current.contains(e.target as Node)
      ) {
        // Exclude map markers and areas from triggering outer closes so clicks on other markers can open them seamlessly
        const isMarkerClick = (e.target as HTMLElement).closest('[id^="pin-btn-"]') || 
                             (e.target as HTMLElement).closest('[id^="area-"]') ||
                             (e.target as HTMLElement).closest('[class*="cursor-pointer"]');
        if (!isMarkerClick) {
          onClose();
        }
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [location, onClose]);

  if (!location) return null;

  const extra = extraDetailsMap[location.num] || {
    zone: { EN: "Mabini Main Campus", PH: "Pangunahing Kampus ng Mabini" },
    access: { EN: "Open to Students & Visitors", PH: "Bukas para sa mga Estudyante at Bisita" },
    established: "N/A",
    funFact: { EN: "Part of the historic University grounds.", PH: "Bahagi ng makasaysayang bakuran ng Unibersidad." },
    highlights: ["Key campus facility", "Located in Santa Mesa, Manila"]
  };

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case "Landmark":
        return <Compass className="w-5 h-5 text-pup-gold" />;
      case "Historical":
        return <Landmark className="w-5 h-5 text-pup-gold" />;
      case "Academics":
        return <BookOpen className="w-5 h-5 text-pup-gold" />;
      case "Sports":
        return <Award className="w-5 h-5 text-pup-gold" />;
      default:
        return <Compass className="w-5 h-5 text-pup-gold" />;
    }
  };

  // Drawer Animation configurations
  const drawerVariants = isMobile
    ? {
        hidden: { y: "100%", opacity: 0.9 },
        visible: { y: 0, opacity: 1, transition: { type: "spring", damping: 25, stiffness: 220 } },
        exit: { y: "100%", opacity: 0.9, transition: { duration: 0.25 } }
      }
    : {
        hidden: { x: "100%" },
        visible: { x: 0, transition: { type: "spring", damping: 28, stiffness: 200 } },
        exit: { x: "100%", transition: { duration: 0.25 } }
      };

  const textDict = {
    EN: {
      addressLabel: "Address",
      addressVal: "A. Mabini Campus, Anonas St., Santa Mesa, Manila, 1016 Metro Manila, Philippines",
      zoneLabel: "Zone Sector",
      accessLabel: "Access Clearance",
      establishedLabel: "Established",
      funFactLabel: "Did You Know?",
      highlightsLabel: "Landmark Highlights",
      closeBtn: "Close panel",
      idLabel: "Campus ID",
      shareTip: "Merchandise & Info available at the site.",
    },
    PH: {
      addressLabel: "Tirahan",
      addressVal: "Kampus ng A. Mabini, Anonas St., Santa Mesa, Maynila, 1016 Metro Maynila, Pilipinas",
      zoneLabel: "Sektor ng Sona",
      accessLabel: "Permiso sa Pagpasok",
      establishedLabel: "Naitatag Noong",
      funFactLabel: "Alam Mo Ba?",
      highlightsLabel: "Mga Tampok na Impormasyon",
      closeBtn: "Isara ang panel",
      idLabel: "ID ng Kampus",
      shareTip: "May mga souvenir at impormasyon sa lokasyong ito.",
    }
  };

  const dict = textDict[language];

  return (
    <>
      {/* Mobile/Tablet Backdrop Overlay */}
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-neutral-900/50 backdrop-blur-xs z-40 md:hidden"
          onClick={onClose}
        />
      </AnimatePresence>

      {/* Slide-over details drawer container */}
      <motion.div
        ref={drawerRef}
        variants={drawerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className={`fixed bg-white shadow-2xl border-neutral-200 z-50 flex flex-col overflow-hidden
          ${
            isMobile
              ? "bottom-0 left-0 right-0 h-[85vh] rounded-t-3xl border-t"
              : "right-0 top-0 h-full w-[450px] border-l"
          }`}
        id={`drawer-${location.id}`}
      >
        {/* TOP COMPACT TITLE & CLOSE BUTTON BAR */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-100 bg-neutral-50/50 select-none">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 bg-pup-maroon text-pup-gold font-black text-xs rounded-full flex items-center justify-center">
              {location.num}
            </span>
            <span className="text-[10px] font-bold tracking-widest font-mono text-neutral-400 uppercase">
              {dict.idLabel}: PUP-MC-{location.num.toString().padStart(2, "0")}
            </span>
          </div>
          
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-neutral-200/60 text-neutral-500 hover:text-neutral-800 rounded-lg transition-colors cursor-pointer"
            aria-label={dict.closeBtn}
            title={dict.closeBtn}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* DRAWER SCROLLABLE BODY */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-thin pb-8">
          {/* Cover Hero Image */}
          <div className="relative h-56 w-full bg-neutral-900 overflow-hidden group">
            <img
              src={location.image}
              alt={location.name}
              className="w-full h-full object-cover transition-transform duration-700"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.style.display = "none";
              }}
            />
            {/* Visual backup if image fails to resolve or is missing */}
            <div className="absolute inset-0 bg-gradient-to-tr from-pup-maroon to-pup-maroon-dark flex flex-col items-center justify-center p-4 text-center select-none">
              <Landmark className="w-14 h-14 text-pup-gold/60 mb-2 animate-pulse" />
              <span className="text-white/60 text-xs font-mono tracking-wider uppercase">POLYTECHNIC UNIVERSITY</span>
              <span className="text-pup-gold text-sm font-semibold tracking-wide">OF THE PHILIPPINES</span>
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent pointer-events-none" />
            
            {/* Overlay Category Tag */}
            <div className="absolute bottom-4 left-5 bg-pup-maroon/90 backdrop-blur-md text-white text-xs font-semibold py-1 px-3 rounded-full flex items-center gap-1.5 border border-pup-gold/30 shadow-md">
              {getCategoryIcon(location.category)}
              <span>{location.category}</span>
            </div>
          </div>

          {/* Core Content */}
          <div className="p-6 space-y-6">
            {/* Landmark Title */}
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-pup-maroon/80">MABINI CAMPUS LANDMARK</span>
              <h2 className="text-xl md:text-2xl font-serif font-black text-pup-maroon leading-tight border-b-2 border-pup-gold pb-1">
                {location.name}
              </h2>
            </div>

            {/* Main Description */}
            <div className="space-y-2">
              <p className="text-neutral-700 text-sm leading-relaxed text-justify font-sans">
                {location.description}
              </p>
            </div>

            {/* Quick Metadata Info Grid */}
            <div className="grid grid-cols-2 gap-4 bg-neutral-50 p-4 rounded-xl border border-neutral-100">
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">{dict.zoneLabel}</span>
                <span className="text-xs font-semibold text-neutral-700 flex items-center gap-1">
                  <Compass className="w-3.5 h-3.5 text-pup-maroon/70" />
                  {extra.zone[language]}
                </span>
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">{dict.accessLabel}</span>
                <span className="text-xs font-semibold text-neutral-700 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  {extra.access[language]}
                </span>
              </div>
              <div className="space-y-0.5 col-span-2 pt-1 border-t border-neutral-100">
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">{dict.establishedLabel}</span>
                <span className="text-xs font-semibold text-neutral-700 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-pup-maroon/70" />
                  {extra.established}
                </span>
              </div>
            </div>

            {/* Highlights bullet list */}
            {extra.highlights && extra.highlights.length > 0 && (
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-pup-gold-dark" />
                  <span>{dict.highlightsLabel}</span>
                </h4>
                <ul className="space-y-2">
                  {extra.highlights.map((hl, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-neutral-600">
                      <span className="w-1.5 h-1.5 bg-pup-gold-dark rounded-full mt-1.5 flex-shrink-0" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Did You Know section */}
            <div className="bg-pup-gold-light/20 border border-pup-gold/20 p-4 rounded-xl space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-pup-maroon flex items-center gap-1.5">
                <Share2 className="w-3.5 h-3.5 text-pup-maroon" />
                <span>{dict.funFactLabel}</span>
              </span>
              <p className="text-xs text-neutral-600 leading-relaxed text-justify italic">
                "{extra.funFact[language]}"
              </p>
            </div>

            {/* Address Area */}
            <div className="pt-4 border-t border-neutral-100 space-y-1.5">
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">{dict.addressLabel}</span>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-pup-maroon flex-shrink-0 mt-0.5" />
                <p className="text-xs text-neutral-600 leading-relaxed">
                  {dict.addressVal}
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
}
