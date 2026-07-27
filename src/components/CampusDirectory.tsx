import { useState } from "react";
import { directoryEntries } from "../data";
import { DirectoryEntry, LocationItem } from "../types";
import { Search, Phone, Mail, Building2, Map, ArrowRight } from "lucide-react";
import { locations } from "../data";

interface CampusDirectoryProps {
  onLocate: (loc: LocationItem) => void;
}

export default function CampusDirectory({ onLocate }: CampusDirectoryProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredEntries = directoryEntries.filter((entry) => {
    const q = searchQuery.toLowerCase();
    return (
      entry.name.toLowerCase().includes(q) ||
      entry.building.toLowerCase().includes(q) ||
      entry.office.toLowerCase().includes(q) ||
      entry.email.toLowerCase().includes(q)
    );
  });

  const handleLocateClick = (locationNum: number) => {
    const mapLoc = locations.find((l) => l.num === locationNum);
    if (mapLoc) {
      onLocate(mapLoc);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-neutral-200/80 shadow-sm overflow-hidden p-6 space-y-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-serif font-bold text-pup-maroon-dark">Campus Directory</h2>
        <p className="text-neutral-500 text-sm">
          Quickly search and locate administrative offices, college deans, and registrar windows.
        </p>
      </div>

      {/* Search Input Box */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4.5 h-4.5 text-neutral-400" />
        <input
          type="text"
          placeholder="Search office, college, building, or contact..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-neutral-50 hover:bg-neutral-100/50 focus:bg-white border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-pup-maroon/20 focus:border-pup-maroon transition-all"
        />
      </div>

      {/* Directory Table / Cards */}
      <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
        {filteredEntries.length > 0 ? (
          filteredEntries.map((entry) => {
            const hasLocation = locations.some((l) => l.num === entry.locationNum);

            return (
              <div
                key={entry.id}
                className="group border border-neutral-100 hover:border-pup-maroon/20 hover:bg-pup-gold-light/20 p-4 rounded-xl transition-all duration-200 shadow-sm hover:shadow"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  {/* Left Column: Office Core Meta */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-pup-maroon px-2 py-0.5 bg-pup-maroon/10 rounded-full">
                        {entry.floor}
                      </span>
                      {hasLocation && (
                        <span className="text-[10px] uppercase font-bold tracking-wider text-pup-gold-dark px-2 py-0.5 bg-pup-gold-light rounded-full border border-pup-gold/20">
                          Map Code: {entry.locationNum}
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif font-bold text-neutral-800 text-base md:text-lg group-hover:text-pup-maroon transition-colors">
                      {entry.name}
                    </h3>
                    
                    {/* Building Location and Details */}
                    <div className="flex items-center gap-1.5 text-xs text-neutral-500">
                      <Building2 className="w-3.5 h-3.5 text-neutral-400" />
                      <span>{entry.building} &bull; {entry.office}</span>
                    </div>

                    {/* Contacts block */}
                    <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-1">
                      <a
                        href={`tel:${entry.phone}`}
                        className="flex items-center gap-1 text-xs text-neutral-500 hover:text-pup-maroon"
                      >
                        <Phone className="w-3 h-3 text-neutral-400" />
                        <span>{entry.phone}</span>
                      </a>
                      <a
                        href={`mailto:${entry.email}`}
                        className="flex items-center gap-1 text-xs text-neutral-500 hover:text-pup-maroon"
                      >
                        <Mail className="w-3 h-3 text-neutral-400" />
                        <span>{entry.email}</span>
                      </a>
                    </div>
                  </div>

                  {/* Right Column: Wayfinding Action Button */}
                  {hasLocation && (
                    <button
                      onClick={() => handleLocateClick(entry.locationNum)}
                      className="inline-flex items-center justify-center gap-1.5 self-start md:self-center px-4 py-2 text-xs font-semibold text-pup-maroon bg-pup-maroon/5 group-hover:bg-pup-maroon group-hover:text-white border border-pup-maroon/25 rounded-lg transition-all duration-200 shadow-sm cursor-pointer"
                    >
                      <Map className="w-3.5 h-3.5" />
                      <span>Pin on Map</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-8 text-neutral-400 space-y-2">
            <Building2 className="w-10 h-10 mx-auto opacity-30" />
            <p className="text-sm">No directory results found for "{searchQuery}"</p>
          </div>
        )}
      </div>
    </div>
  );
}
