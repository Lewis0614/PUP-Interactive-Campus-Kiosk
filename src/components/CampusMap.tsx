import { useEffect, useRef, useState } from "react";
import { LocationItem } from "../types";
import { locations } from "../data";
import { MapPin } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const ALLOWED_NUMBERS = [1, 2, 6, 7, 8, 13, 14, 15, 18, 20, 30, 33, 36, 37, 38, 40, 42];
const interactableLocations = locations.filter((loc) => ALLOWED_NUMBERS.includes(loc.num));

interface CampusMapProps {
  selectedLoc: LocationItem | null;
  onHoverLocation: (loc: LocationItem | null) => void;
  onSelectLocation: (loc: LocationItem) => void;
}

export default function CampusMap({
  selectedLoc,
  onHoverLocation,
  onSelectLocation,
}: CampusMapProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const [imgSize, setImgSize] = useState({ width: 1488, height: 811 });
  const [scale, setScale] = useState({ x: 1, y: 1 });
  const [hoveredLoc, setHoveredLoc] = useState<LocationItem | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Update scale factor on load and resize
  const updateScale = () => {
    const img = imageRef.current;
    if (img) {
      const renderedWidth = img.clientWidth;
      const renderedHeight = img.clientHeight;
      setImgSize({ width: renderedWidth, height: renderedHeight });
      
      // Based on original map width 1488 and height 811
      setScale({
        x: renderedWidth / 1488,
        y: renderedHeight / 811,
      });
    }
  };

  useEffect(() => {
    const img = imageRef.current;
    if (img) {
      if (img.complete) {
        updateScale();
      } else {
        img.onload = updateScale;
      }
    }

    window.addEventListener("resize", updateScale);
    return () => {
      window.removeEventListener("resize", updateScale);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Recalculate coordinates for <area> tags based on image scale
  const getScaledCoords = (loc: LocationItem) => {
    const [x, y, radius] = loc.areaCoords;
    const scaledX = Math.round(x * scale.x);
    const scaledY = Math.round(y * scale.y);
    const scaledRadius = Math.round(radius * ((scale.x + scale.y) / 2));
    return `${scaledX},${scaledY},${scaledRadius}`;
  };

  const handleMouseEnter = (loc: LocationItem) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setHoveredLoc(loc);
    onHoverLocation(loc);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setHoveredLoc(null);
      onHoverLocation(null);
    }, 250);
  };

  const handleModalMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const handleModalMouseLeave = () => {
    handleMouseLeave();
  };

  const getModalStyle = (loc: LocationItem) => {
    const isTop = loc.y < 45;
    const isLeft = loc.x < 35;
    const isRight = loc.x > 65;

    let transformTranslate = "";
    let topStyle = "";
    let leftStyle = "";

    if (isTop) {
      topStyle = `calc(${loc.y}% + 20px)`;
      if (isLeft) {
        leftStyle = `${loc.x}%`;
        transformTranslate = "translate(0%, 0%)";
      } else if (isRight) {
        leftStyle = `${loc.x}%`;
        transformTranslate = "translate(-100%, 0%)";
      } else {
        leftStyle = `${loc.x}%`;
        transformTranslate = "translate(-50%, 0%)";
      }
    } else {
      topStyle = `calc(${loc.y}% - 20px)`;
      if (isLeft) {
        leftStyle = `${loc.x}%`;
        transformTranslate = "translate(0%, -100%)";
      } else if (isRight) {
        leftStyle = `${loc.x}%`;
        transformTranslate = "translate(-100%, -100%)";
      } else {
        leftStyle = `${loc.x}%`;
        transformTranslate = "translate(-50%, -100%)";
      }
    }

    return {
      top: topStyle,
      left: leftStyle,
      transform: transformTranslate,
    };
  };

  return (
    <div className="relative w-full overflow-hidden bg-neutral-100 rounded-2xl border border-neutral-200 shadow-inner">
      {/* Scrollable container for the map */}
      <div className="relative w-full h-full overflow-auto p-2 scrollbar-thin">
        <div className="relative min-w-[640px] md:min-w-0 w-full" id="map-container">
          {/* Main Vicinity Map Image */}
          <img
            ref={imageRef}
            src="/pup_map.jpg"
            alt="PUP Vicinity Map"
            useMap="#pupmap"
            className="w-full h-auto block select-none pointer-events-auto rounded-lg transition-all duration-300"
            onLoad={updateScale}
          />

          {/* HTML Image Map Coordinates for mouseover shape interaction */}
          <map name="pupmap">
            {interactableLocations.map((loc) => (
              <area
                key={loc.id}
                shape="circle"
                coords={getScaledCoords(loc)}
                alt={loc.name}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectLocation(loc);
                }}
                onMouseOver={(e) => {
                  e.preventDefault();
                  handleMouseEnter(loc);
                }}
                onMouseOut={(e) => {
                  e.preventDefault();
                  handleMouseLeave();
                }}
                className="cursor-pointer"
                id={`area-${loc.id}`}
              />
            ))}
          </map>

          {/* Beautiful modern interactive overlay pins matching the map labels */}
          {interactableLocations.map((loc) => {
            const isHighlighted = hoveredLoc?.id === loc.id || selectedLoc?.id === loc.id;
            return (
              <button
                key={`pin-${loc.id}`}
                id={`pin-btn-${loc.id}`}
                onClick={() => onSelectLocation(loc)}
                onMouseEnter={() => handleMouseEnter(loc)}
                onMouseLeave={handleMouseLeave}
                style={{
                  left: `${loc.x}%`,
                  top: `${loc.y}%`,
                }}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group focus:outline-none z-10"
              >
                {/* Glowing hot ring effect */}
                <span className="absolute inline-flex h-8 w-8 rounded-full bg-pup-maroon/20 -left-1 -top-1 animate-ping" />
                
                {/* The marker bubble */}
                <div
                  className={`relative flex items-center justify-center w-6 h-6 rounded-full border-2 text-[10px] font-bold shadow-lg transition-all duration-300 
                    ${
                      isHighlighted
                        ? "bg-pup-gold text-pup-maroon border-pup-maroon scale-125 z-20 shadow-pup-maroon/30"
                        : "bg-pup-maroon text-white border-white hover:bg-pup-gold hover:text-pup-maroon hover:border-pup-maroon"
                    }`}
                >
                  {loc.num}
                  
                  {/* Tooltip on hover */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 hidden group-hover:flex flex-col items-center pointer-events-none z-30">
                    <div className="bg-pup-maroon text-white text-xs font-medium py-1 px-2.5 rounded-md shadow-md whitespace-nowrap border border-pup-gold/30">
                      {loc.name}
                    </div>
                    <div className="w-2 h-1.5 bg-pup-maroon rotate-45 transform -translate-y-[4px] border-r border-b border-pup-gold/10" />
                  </div>
                </div>
              </button>
            );
          })}

          {/* Interactive Hover Modal */}
          <AnimatePresence>
            {hoveredLoc && (
              <motion.div
                key="hover-modal"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                onMouseEnter={handleModalMouseEnter}
                onMouseLeave={handleModalMouseLeave}
                style={getModalStyle(hoveredLoc)}
                className="absolute w-72 bg-white/95 backdrop-blur-md border border-neutral-200/80 rounded-2xl shadow-xl z-50 overflow-hidden pointer-events-auto select-none"
              >
                {/* Landmark Image */}
                <div className="relative h-32 bg-neutral-100 overflow-hidden">
                  <motion.img
                    key={hoveredLoc.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    src={hoveredLoc.image}
                    alt={hoveredLoc.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                  
                  {/* Category/Number Badge */}
                  <div className="absolute top-2.5 left-2.5 bg-pup-gold text-pup-maroon font-black text-xs px-2.5 py-0.5 rounded-full border border-pup-maroon shadow-md flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-pup-maroon rounded-full" />
                    <span>No. {hoveredLoc.num}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-3.5 space-y-2">
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-pup-maroon/85">{hoveredLoc.category}</span>
                    <h4 className="font-serif font-bold text-sm text-neutral-800 leading-tight">
                      {hoveredLoc.name}
                    </h4>
                  </div>
                  <p className="text-[11px] text-neutral-600 leading-relaxed text-justify">
                    {hoveredLoc.description}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      
      {/* Help wayfinding banner inside the map area */}
      <div className="absolute bottom-4 left-4 right-4 md:right-auto bg-pup-maroon/95 backdrop-blur-md text-white text-xs py-2 px-3.5 rounded-full flex items-center gap-2 shadow-lg border border-pup-gold/20 select-none z-10 pointer-events-none">
        <MapPin className="w-3.5 h-3.5 text-pup-gold animate-bounce" />
        <span>Click markers or use the list to explore campus facilities</span>
      </div>
    </div>
  );
}
